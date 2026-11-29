"""Comprueba la compilación de AIAtlas servida en localhost, sin paquetes externos."""

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, build_opener, urlopen
from xml.etree import ElementTree as XML

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://127.0.0.1:3175"
SITE = "https://www.aiatlas.es"
ROOT = Path(__file__).resolve().parents[1]


class Page(HTMLParser):
    def __init__(self, raw):
        super().__init__()
        self.meta = {}
        self.links = set()
        self.images = set()
        self.ids = set()
        self.ld = []
        self.main = self.h1 = 0
        self.read_title = self.read_schema = False
        self.title = ""
        self.feed(raw.decode())

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            self.ids.add(attr["id"])
        if tag == "meta":
            self.meta[attr.get("property") or attr.get("name")] = attr.get("content")
        if tag == "link" and attr.get("rel") == "canonical":
            assert "canonical" not in self.meta
            self.meta["canonical"] = attr["href"]
        if tag == "a" and attr.get("href"):
            self.links.add(attr["href"])
        if tag == "img":
            assert "alt" in attr and attr.get("width") and attr.get("height")
            self.images.add(attr["src"])
        if tag == "script":
            assert not attr.get("src", "").startswith(("https://www.googletagmanager.com", "https://pagead2.googlesyndication.com"))
            self.read_schema = attr.get("type") == "application/ld+json"
        if tag == "title":
            self.read_title = True
        self.main += tag == "main"
        self.h1 += tag == "h1"

    def handle_endtag(self, tag):
        if tag == "script":
            self.read_schema = False
        if tag == "title":
            self.read_title = False

    def handle_data(self, data):
        if self.read_title:
            self.title += data
        if self.read_schema:
            self.ld.append(json.loads(data))


def get(path):
    with urlopen(BASE + path, timeout=20) as response:
        return response.read(), response.headers, response.geturl()


def check_page(path):
    raw, _, address = get(path)
    page = Page(raw)
    canonical = SITE + path.rstrip("/")
    assert address == BASE + path, (path, address)
    assert page.main == page.h1 == 1 and page.title, path
    assert page.meta["canonical"] == page.meta["og:url"] == canonical, path
    assert page.title == page.meta["og:title"] == page.meta["twitter:title"], path
    assert page.meta["description"] == page.meta["og:description"] == page.meta["twitter:description"], path
    assert page.meta.get("og:image", "").startswith(SITE + "/"), path
    assert "noindex" not in page.meta.get("robots", "") and "max-image-preview:large" in page.meta["robots"], path
    for schema in page.ld:
        assert schema["@context"] == "https://schema.org", path
    return page


def expect_404(path):
    try:
        get(path)
    except HTTPError as error:
        assert error.code == 404, (path, error.code)
    else:
        raise AssertionError((path, "se esperaba HTTP 404"))


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *_args, **_kwargs):
        return None


def main():
    sitemap = XML.fromstring(get("/sitemap.xml")[0])
    urls = [node.text for node in sitemap.findall(".//{*}url/{*}loc")]
    assert all(url.startswith(SITE + "/") for url in urls)
    assert len(urls) == len(set(urls))
    paths = [urlsplit(url).path for url in urls]
    if len(sys.argv) > 2:
        previous = XML.parse(sys.argv[2])
        assert {urlsplit(node.text).path or "/" for node in previous.findall(".//{*}url/{*}loc")} <= set(paths)

    with ThreadPoolExecutor(max_workers=8) as pool:
        pages = dict(zip(paths, pool.map(check_page, paths)))
        assert len({page.title for page in pages.values()}) == len(paths)
        assert len({page.meta["description"] for page in pages.values()}) == len(paths)
        images = set()
        reached = set()
        extra_paths = set()
        for path, page in pages.items():
            images.update(page.images)
            images.add(urlsplit(page.meta["og:image"]).path)
            for href in page.links:
                target = urlsplit(urljoin(BASE + path, href))
                if target.netloc != urlsplit(BASE).netloc:
                    continue
                if target.path in pages:
                    reached.add(target.path)
                    if target.fragment:
                        assert target.fragment in pages[target.path].ids, (path, href)
                else:
                    extra_paths.add(target.path)
        assert set(paths) <= reached, set(paths) - reached
        for path, response in zip(sorted(extra_paths), pool.map(get, sorted(extra_paths))):
            _, _, address = response
            assert address == BASE + path, (path, address)
        sorted_images = sorted(images)
        for name, (_, headers, _) in zip(sorted_images, pool.map(get, sorted_images)):
            assert headers["Content-Type"].startswith("image/"), name

    article_images = {}
    for entry in sitemap.findall(".//{*}url"):
        loc = entry.find("{*}loc").text
        for img in entry.findall("{*}image/{*}loc"):
            article_images[urlsplit(loc).path] = img.text
    assert len(article_images) == len(set(article_images.values()))
    news_articles = 0
    for path, image in article_images.items():
        page = pages[path]
        schema = next(item for item in page.ld if item["@type"] in ("Article", "NewsArticle"))
        assert schema["mainEntityOfPage"] == SITE + path and schema["image"] == [image]
        assert schema["dateModified"]
        if not path.startswith("/herramienta/"):
            assert schema["datePublished"] <= schema["dateModified"]
        assert schema["citation"] and schema["author"]["name"]
        assert "/autores/redaccion" in page.links and "/politica-editorial#metodologia" in page.links, path
        assert page.meta["og:image"] == image and int(page.meta["og:image:width"]) >= 1200
        assert any(item["@type"] == "BreadcrumbList" for item in page.ld)
        news_articles += schema["@type"] == "NewsArticle"

    for path, page in pages.items():
        if path.startswith(("/herramienta/", "/comparativas/")):
            assert "/autores/redaccion" in page.links and "/politica-editorial#metodologia" in page.links, path

    feed = XML.fromstring(get("/noticias/rss.xml")[0])
    assert len(feed.findall("channel/item")) == min(news_articles, 25)
    assert get("/ads.txt")[0] == (ROOT / "public/ads.txt").read_bytes()
    assert ("Sitemap: " + SITE + "/sitemap.xml").encode() in get("/robots.txt")[0]
    assert get("/favicon.ico")[1]["Content-Type"].startswith("image/")
    for target in ("/buscar?q=Claude", "/noticias/temas/robotica"):
        assert "noindex" in Page(get(target)[0]).meta.get("robots", "")
    reversed_pair = Page(get("/comparativas/claude-vs-chatgpt")[0])
    assert reversed_pair.meta["canonical"] == SITE + "/comparativas/chatgpt-vs-claude"
    try:
        build_opener(NoRedirect).open(BASE + "/mejor-ia-para-estudiar")
    except HTTPError as error:
        assert error.code == 308 and error.headers["location"] == "/app/mejor-ia-para-estudiar"
    else:
        raise AssertionError("Falta la redirección histórica")
    for path in ("/no-existe", "/comparativas/ninguna-vs-claude", "/rankings/no-existe", "/categorias/no-existe", "/herramienta/no-existe", "/blog/no-existe", "/noticias/no-existe", "/noticias/temas/no-existe", "/noticias/pagina/999"):
        expect_404(path)

    print(f"{len(pages)} canónicas con 200, {len(extra_paths)} destinos adicionales, {len(images)} recursos de imagen, {len(article_images)} artículos con foto distinta, RSS, 308 y 9 rutas con 404")


if __name__ == "__main__":
    main()
