import { compare as copy } from "@/content/copy";
import { questionMessage, waUrl } from "@/lib/whatsapp";

/** Lease or buy: qualitative rows only, each backed by a published source (docs/PLAN.md 5.5). */
export function Compare() {
  return (
    <section id="compare" className="section compare" data-theme="day" data-nav="how" aria-labelledby="compare-title">
      <div className="container">
        <header className="compare-head">
          <h2 id="compare-title" className="t-display-l">
            {copy.title}
          </h2>
          <p className="t-body-l text-2 measure">{copy.intro}</p>
        </header>

        <table className="compare-table">
          <thead>
            <tr>
              <td />
              <th scope="col">{copy.buy}</th>
              <th scope="col" className="is-lease">
                {copy.lease}
              </th>
            </tr>
          </thead>
          <tbody>
            {copy.rows.map((row) => (
              <tr key={row.topic}>
                <th scope="row" className="t-title">
                  {row.topic}
                </th>
                <td data-label={copy.buy}>{row.buy}</td>
                <td data-label={copy.lease} className="is-lease">
                  {row.lease}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="compare-foot">
          <a className="btn btn-ghost" href={waUrl(questionMessage("How does leasing compare with buying for the car I want?"))}>
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
