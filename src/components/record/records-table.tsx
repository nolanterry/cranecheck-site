import { CHECKED_ON, RECORD_ROWS, SOURCES } from "@/lib/cfr";

export function RecordsTable() {
  return (
    <div>
      <table className="w-full border-collapse text-[0.98rem] max-lg:block">
        <caption className="sr-only">Inspection records under 29 CFR 1926.1412 and 1910.179</caption>
        <thead className="max-lg:hidden">
          <tr className="bg-ink text-white text-left">
            <th scope="col" className="px-3 py-2 font-semibold w-[11rem]">Inspection</th>
            <th scope="col" className="px-3 py-2 font-semibold w-[30%]">How often, in the rule&apos;s words</th>
            <th scope="col" className="px-3 py-2 font-semibold">Who inspects</th>
            <th scope="col" className="px-3 py-2 font-semibold">Written record</th>
            <th scope="col" className="px-3 py-2 font-semibold w-[11rem]">Keep it</th>
          </tr>
        </thead>
        <tbody className="max-lg:block">
          {RECORD_ROWS.map((r, i) => (
            <tr
              key={r.kind}
              className={`border-b border-rule align-top max-lg:block max-lg:py-3 ${i % 2 === 1 ? "bg-tint" : ""} ${
                i === RECORD_ROWS.length - 1 ? "border-t-[1.5px] border-t-ink" : ""
              }`}
            >
              <th scope="row" className="text-left px-3 py-2.5 font-semibold max-lg:block max-lg:py-0 max-lg:pb-1">
                {r.kind}
                <span className="block font-normal text-[0.86rem] text-ink-muted tnum">{r.rule}</span>
              </th>
              <td className="px-3 py-2.5 leading-snug max-lg:grid max-lg:grid-cols-[6.5rem_1fr] max-lg:gap-x-3 max-lg:py-1">
                <span className="lg:hidden text-[0.82rem] text-ink-muted pt-0.5">How often</span>
                <span className="grid gap-1.5">
                  {r.when.map((w) => (
                    <span key={w.para} className="block border-l-[3px] border-ink pl-2 text-[0.94rem]">
                      &ldquo;{w.quote}&rdquo; <span className="tnum text-ink-muted whitespace-nowrap">{w.para}</span>
                    </span>
                  ))}
                </span>
              </td>
              {[
                { l: "Who inspects", v: r.who },
                { l: "Written record", v: r.record },
                { l: "Keep it", v: r.keep },
              ].map((c) => (
                <td key={c.l} className="px-3 py-2.5 leading-snug max-lg:grid max-lg:grid-cols-[6.5rem_1fr] max-lg:gap-x-3 max-lg:py-1">
                  <span className="lg:hidden text-[0.82rem] text-ink-muted pt-0.5">{c.l}</span>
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
