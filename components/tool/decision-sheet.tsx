import Link from "next/link";
import { sheetQuestions, sheetStatusLabels, type DecisionSheet, type SheetQuestion } from "@/data/decision-sheets";
import { formatEditorialDate } from "@/data/editorial";

export function DecisionSheetSection({ sheet, name }: { sheet: DecisionSheet; name: string }) {
  return (
    <section aria-labelledby="hoja-decision" className="mt-10">
      <h2 id="hoja-decision" className="text-2xl font-semibold">{name}: privacidad, derechos y coste antes de usarlo</h2>
      <p className="mt-2 max-w-3xl text-secondary">Cinco preguntas con la misma estructura para todas las hojas. Leído en páginas oficiales el <time dateTime={sheet.checked}>{formatEditorialDate(sheet.checked)}</time>, sin pruebas de uso propias. No es asesoramiento jurídico.</p>
      <table role="table" className="ledger mt-4">
        <caption className="sr-only">Privacidad, derechos y coste de {name}</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col" className="md:w-56">Pregunta</th><th role="columnheader" scope="col">Respuesta y fuente</th></tr></thead>
        <tbody role="rowgroup">
          {(Object.keys(sheetQuestions) as SheetQuestion[]).map((question) => {
            const item = sheet.items[question];
            return (
              <tr role="row" key={question}>
                <th role="rowheader" scope="row">{sheetQuestions[question]}<span className="ledger-meta">{sheetStatusLabels[item.status]}</span></th>
                <td role="cell" data-label="Respuesta">{item.answer}
                  <span className="ledger-meta">{item.sources.map((source, index) => <span key={source.href}>{index > 0 && " · "}<a className="text-link" href={source.href} rel="noopener">{source.title}</a>{` [${source.kind}; ${source.updated ? `versión del ${source.updated}` : "sin fecha en la página"}]`}</span>)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3 className="mt-5 font-semibold">Qué no sabemos</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{sheet.unknown.map((item) => <li key={item}>{item}.</li>)}</ul>
      <p className="mt-3 text-sm"><Link className="text-link" href="/recursos/derechos-y-privacidad-ia">Comparar con otras herramientas en la tabla de privacidad y derechos</Link></p>
    </section>
  );
}
