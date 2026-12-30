import { CHECKED_ON, RECORD_ROWS, SOURCES } from "@/lib/cfr";

export function RecordsTable() {
  return (
    <div>
      <table className="w-full border-collapse text-[0.98rem] max-md:block">
        <caption className="sr-only">Inspection records under 29 CFR 1926.1412 and 1910.179</caption>
        <thead className="max-md:hidden">
          <tr className="bg-ink text-white text-left">
            <th scope="col" className="px-3 py-2 font-semibold">Inspection</th>
            <th scope="col" className="px-3 py-2 font-semibold">Who inspects</th>
            <th scope="col" className="px-3 py-2 font-semibold">Written record</th>
            <th scope="col" className="px-3 py-2 font-semibold">Keep it</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {RECORD_ROWS.map((r, i) => (
            <tr
              key={r.kind}
              className={`border-b border-rule align-top max-md:block max-md:py-3 ${i % 2 === 1 ? "bg-tint" : ""} ${
                i === RECORD_ROWS.length - 1 ? "border-t-[1.5px] border-t-ink" : ""
              }`}
            >
              <th scope="row" className="text-left px-3 py-2.5 font-semibold max-md:block max-md:py-0">
                {r.kind}
                <span className="block font-normal text-[0.86rem] text-ink-muted tnum">{r.rule}</span>
              </th>
              {[
                { l: "Who inspects", v: r.who },
                { l: "Written record", v: r.record },
                { l: "Keep it", v: r.keep },
              ].map((c) => (
                <td key={c.l} className="px-3 py-2.5 leading-snug max-md:grid max-md:grid-cols-[6.5rem_1fr] max-md:gap-x-3 max-md:py-1">
                  <span className="md:hidden text-[0.82rem] text-ink-muted pt-0.5">{c.l}</span>
                  <span>{c.v}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[0.92rem] text-ink-muted">
        Checked {CHECKED_ON} against eCFR:{" "}
        <a href={SOURCES.s1412} className="link">
          29 CFR 1926.1412
        </a>{" "}
        and{" "}
        <a href={SOURCES.s179} className="link">
          29 CFR 1910.179
        </a>
        .
      </p>
    </div>
  );
}
