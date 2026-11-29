# Guía para publicar AIAtlas

## 1. Datos legales en Vercel
1. vercel.com > equipo `aiatlas` > proyecto `aiatlas` > Settings > Environment Variables.
2. Add New. Name: `AIATLAS_LEGAL_PUBLIC_JSON`. Value: el JSON completo en una línea (estructura en `docs/CIERRE-PRODUCCION.md`). Marca solo **Production** y **Preview**.
3. No marques «Sensitive»: el valor sale en el HTML público del aviso legal y de privacidad.
4. Save y vuelve a desplegar: la edición es estática y lee la variable al compilar.
Datos imprescindibles: `operator.name`, `operator.nif`, `operator.address`, `operator.email`, `contact.basis`, `contact.recipients`, `contact.retention`, `contact.transfers`.

## 2. GitHub
1. En una terminal: `gh auth login` > GitHub.com > HTTPS > Login with a web browser.
2. Autoriza la cuenta con permiso de escritura sobre `chiuxgamer/aiatlas` (si la cuenta de Git local es otra, pide acceso de colaborador a `chiuxgamer`).
3. Comprueba con `gh auth status` y `gh repo view chiuxgamer/aiatlas`.
4. Publica sin sobrescribir: sube la rama `desarrollo/aiatlas-2` (`git push -u origin desarrollo/aiatlas-2`) y abre un pull request hacia `main`. No se usa force push.

## 3. Orden de lanzamiento
Commit > push de la rama > Preview protegido con las variables > verificar 142 rutas, ads.txt y legal > promover a Production > comprobar www, sitemap y robots > Search Console.
Recuperación: Instant Rollback a `dpl_BdckvLfmf6Sbf9nYVj4dsnMfcXTw` (commit `ddd9e53`).
