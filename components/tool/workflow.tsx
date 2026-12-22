import type { Workflow } from "@/data/workflows";
import { formatEditorialDate } from "@/data/editorial";

export function WorkflowSection({ workflow }: { workflow: Workflow }) {
  return (
    <section aria-labelledby="flujo" className="mt-12 border-t-2 border-ink pt-4">
      <p className="kicker">Flujo de trabajo propuesto</p>
      <h2 id="flujo" className="mt-1 text-2xl font-semibold">{workflow.title}</h2>
      <p className="mt-2 max-w-3xl text-secondary">{workflow.goal} Escrito a partir de la documentación oficial el <time dateTime={workflow.checked}>{formatEditorialDate(workflow.checked)}</time>; <strong className="text-ink">no lo hemos ejecutado</strong>.</p>
      <p className="mt-3 max-w-3xl"><strong>Necesitas:</strong> {workflow.needs}</p>
      <h3 className="mt-5 font-semibold">Entrada de ejemplo</h3>
      <pre className="mt-2 max-w-3xl whitespace-pre-wrap break-words rounded-lg border border-rule bg-surface p-4 font-sans text-sm leading-6">{workflow.input}</pre>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div><h3 className="font-semibold">Pasos</h3><ol className="mt-2 list-decimal space-y-1.5 pl-5 text-secondary">{workflow.steps.map((step) => <li key={step}>{step}</li>)}</ol></div>
        <div><h3 className="font-semibold">Resultado que debes comprobar</h3><ul className="mt-2 list-disc space-y-1.5 pl-5 text-secondary">{workflow.expected.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      {workflow.compare && (
        <>
          <h3 className="mt-6 font-semibold">Frente a las alternativas</h3>
          <table role="table" className="ledger mt-2">
            <caption className="sr-only">{workflow.title}: comparación de criterios</caption>
            <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Criterio</th>{workflow.compare.columns.map((column) => <th role="columnheader" scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {workflow.compare.rows.map((row) => (
                <tr role="row" key={row.criterion}>
                  <th role="rowheader" scope="row">{row.criterion}</th>
                  {row.values.map((value, index) => <td role="cell" data-label={workflow.compare!.columns[index]} key={workflow.compare!.columns[index]}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <h3 className="mt-6 font-semibold">Si algo falla</h3>
      <dl className="mt-2 max-w-3xl">
        {workflow.problems.map((problem) => (
          <div key={problem.symptom} className="border-t border-rule py-3">
            <dt className="font-semibold">{problem.symptom}</dt>
            <dd className="mt-1 text-secondary">{problem.fix} <a className="text-link" href={problem.source.href} rel="noopener">{problem.source.title}</a></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
