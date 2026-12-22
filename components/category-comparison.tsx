import Link from "next/link";
import type { CategoryCompare } from "@/data/category-compare";
import { formatEditorialDate } from "@/data/editorial";
import { toolProfiles } from "@/data/tool-profiles";
import { trainingLabels, trainingUse } from "@/data/training-use";
import { getToolBySlug } from "@/lib/tools";

export function CategoryComparison({ compare }: { compare: CategoryCompare }) {
  return (
    <section aria-labelledby="comparar-categoria" className="mt-10">
      <h2 id="comparar-categoria" className="text-2xl font-semibold">{compare.title}</h2>
      <p className="mt-2 max-w-3xl text-secondary">{compare.intro}</p>
      <table role="table" className="ledger mt-4">
        <caption className="sr-only">{compare.title}</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Herramienta y tipo</th><th role="columnheader" scope="col">Cómo se cobra</th><th role="columnheader" scope="col">Plan gratuito</th><th role="columnheader" scope="col">Entrenamiento con tu código</th></tr></thead>
        <tbody role="rowgroup">
          {compare.rows.map((row) => {
            const profile = toolProfiles[row.slug];
            const date = profile?.corrected?.date ?? profile?.checked;
            const training = trainingUse[row.slug];
            return (
              <tr role="row" key={row.slug}>
                <th role="rowheader" scope="row"><Link className="text-link" href={`/herramienta/${row.slug}`}>{getToolBySlug(row.slug)?.name ?? row.slug}</Link><span className="ledger-meta">{row.type}</span></th>
                <td role="cell" data-label="Cobro">{row.billing}</td>
                <td role="cell" data-label="Plan gratuito">{profile?.free[0] ?? "No consta"}{profile && date && <span className="ledger-meta">Ficha del <time dateTime={date}>{formatEditorialDate(date)}</time>, <a className="text-link" href={profile.sources[0].href} rel="noopener">fuente oficial</a></span>}</td>
                <td role="cell" data-label="Entrenamiento">{training ? trainingLabels[training.status] : "No consta"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3 className="mt-8 text-xl font-semibold">Cuál te toca</h3>
      <dl className="mt-2 max-w-3xl">{compare.choose.map((item) => <div key={item.need} className="border-t border-rule py-3"><dt className="font-semibold">{item.need}</dt><dd className="mt-1 text-secondary">{item.answer}</dd></div>)}</dl>
      <h3 className="mt-8 text-xl font-semibold">Dos pruebas con resultado conocido</h3>
      <p className="mt-2 max-w-3xl text-secondary">Propuestas a partir de criterios propios; <strong className="text-ink">no las hemos ejecutado en estas herramientas</strong>. Revisadas el <time dateTime={compare.updated}>{formatEditorialDate(compare.updated)}</time>.</p>
      <div className="mt-3 grid gap-6 md:grid-cols-2">
        {compare.tests.map((test) => (
          <div key={test.title} className="border-t-2 border-ink pt-3">
            <h4 className="font-semibold">{test.title}</h4>
            <p className="mt-2 text-secondary">{test.input}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{test.expected.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
