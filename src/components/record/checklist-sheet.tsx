import { Fragment } from "react";
import {
  ANNUAL_ITEMS,
  CHECKED_ON,
  FUNCTIONAL_TEST,
  GUIDE_NOTE,
  SHIFT_ITEMS,
  type InspectionKey,
  type RuleItem,
} from "@/lib/cfr";
import { ResultBoxes } from "@/components/record/result-boxes";

const SHEETS: Record<
  InspectionKey,
  { title: string; rule: string; who: string; record: string; note?: string }
> = {
  "each-shift": {
    title: "Each-shift crane inspection checklist",
    rule: "29 CFR 1926.1412(d)",
    who: "Inspected by a competent person, (d)(1). The inspection begins before each shift the equipment will be used.",
    record: "",
    note: "Note: the rule doesn't require this one to be documented. Paragraph (d) has no documentation, signature or retention requirement for the each-shift inspection. Use this sheet if your company, your state or the manufacturer asks for one.",
  },
  monthly: {
    title: "Monthly crane inspection record",
    rule: "29 CFR 1926.1412(e)",
    who: "Inspected by a competent person: each month the equipment is in service, in accordance with paragraph (d), (e)(1).",
    record:
      "Record: the items checked and the results; the name and signature of the person who conducted the inspection and the date, (e)(3)(i). Keep at least 3 months, (e)(3)(ii).",
  },
  annual: {
    title: "Annual crane inspection record",
    rule: "29 CFR 1926.1412(f)",
    who: "Inspected by a qualified person at least every 12 months: the each-shift items, (f)(1); the categories in (f)(2); and functional testing, (f)(3).",
    record:
      "Record: the items checked and the results; the name and signature of the person who conducted the inspection and the date. Keep at least 12 months, (f)(7).",
  },
};

const COVER_FIELDS = ["Equipment", "Unit no.", "Serial no.", "Location", "Date"];

function Row({ n, item, tint, sub = false, boxes = true }: { n: string; item: RuleItem | { para: string; text: string }; tint: boolean; sub?: boolean; boxes?: boolean }) {
  return (
    <tr className={`${tint ? "bg-tint" : "bg-white"} border-b border-rule max-sm:grid max-sm:grid-cols-[2.25rem_1fr] max-sm:py-2`}>
      <td className="tnum align-top font-semibold py-1.5 pl-3 pr-1 max-sm:p-0 max-sm:pl-3">{n}</td>
      <td className={`align-top py-1.5 pr-3 leading-snug max-sm:p-0 max-sm:pr-3 ${sub ? "pl-5 max-sm:pl-3" : ""}`}>{item.text}</td>
      <td className="tnum align-top py-1.5 pr-3 text-ink-muted whitespace-nowrap text-[0.85em] max-sm:col-start-2 max-sm:p-0 max-sm:pt-1">
        {item.para}
      </td>
      <td className="align-top py-1.5 pr-3 max-sm:col-start-2 max-sm:p-0 max-sm:pt-1.5">
        {boxes ? <ResultBoxes /> : <span className="sr-only">See the lettered items below</span>}
      </td>
    </tr>
  );
}

function SectionHead({ children }: { children: React.ReactNode }) {
  return (
    <tr className="max-sm:block">
      <th colSpan={4} scope="colgroup" className="text-left bg-ink text-white px-3 py-1.5 font-semibold max-sm:block" style={{ fontStretch: "88%" }}>
        {children}
      </th>
    </tr>
  );
}

export function ChecklistSheet({ kind, preview = false, id }: { kind: InspectionKey; preview?: boolean; id?: string }) {
  const s = SHEETS[kind];
  const shiftRows = preview ? SHIFT_ITEMS.slice(0, 5) : SHIFT_ITEMS;

  let n = 0;
  return (
    <article id={id} className="print-sheet border-[1.5px] border-ink bg-white text-ink text-[0.92rem]" aria-label={s.title}>
      <div className="h-[10px] bg-safety" aria-hidden="true" />
      <header className="px-4 md:px-5 pt-4 pb-3 border-b-[1.5px] border-ink">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="type-form text-[1.3rem] md:text-[1.5rem] leading-tight">{s.title}</h2>
          <p className="tnum font-semibold">{s.rule}</p>
        </div>
        <p className="mt-1.5 leading-snug">{s.who}</p>
        {s.record && <p className="mt-1 leading-snug">{s.record}</p>}
        {s.note && <p className="mt-2 leading-snug border-l-[3px] border-ink pl-2 font-medium">{s.note}</p>}
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-5 border-b-[1.5px] border-ink">
        {COVER_FIELDS.map((f, i) => (
          <div key={f} className={`px-3 pt-2 pb-1.5 border-rule ${i < COVER_FIELDS.length - 1 ? "sm:border-r" : ""} max-sm:border-b ${i % 2 === 0 ? "max-sm:border-r" : ""}`}>
            <span className="block text-[0.78rem] text-ink-muted">{f}</span>
            <span className="block h-6 border-b border-rule-strong" />
          </div>
        ))}
      </div>

      <table className="w-full border-collapse max-sm:block">
        <caption className="sr-only">
          {s.title}. Items from {s.rule}. Mark one box per item: OK, Def. (deficiency) or N/A (not applicable).
        </caption>
        <thead className="max-sm:hidden">
          <tr className="bg-white border-b-[1.5px] border-ink text-[0.8rem]">
            <th scope="col" className="text-left font-semibold py-1.5 pl-3 w-[2.5rem]">No.</th>
            <th scope="col" className="text-left font-semibold py-1.5">Item, in the regulation&apos;s words</th>
            <th scope="col" className="text-left font-semibold py-1.5 pr-3 w-[7.5rem]">Paragraph</th>
            <th scope="col" className="text-left font-semibold py-1.5 pr-3 w-[6rem]">
              <span className="inline-flex gap-1.5">
                <span className="w-[22px] text-center">OK</span>
                <span className="w-[22px] text-center">Def.</span>
                <span className="w-[22px] text-center">N/A</span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {kind === "annual" && <SectionHead>Part A. Each-shift items, (f)(1) and (d)(1)</SectionHead>}
          {shiftRows.map((item, i) => {
            n += 1;
            return <Row key={item.para} n={`${n}.`} item={item} tint={i % 2 === 1} />;
          })}
          {kind === "annual" && !preview && (
            <>
              <SectionHead>Part B. Additional items, (f)(2)</SectionHead>
              {ANNUAL_ITEMS.map((item, i) => {
                n += 1;
                const parent = n;
                return (
                  <Fragment key={item.para}>
                    <Row n={`${parent}.`} item={item} tint={i % 2 === 1} boxes={!item.sub} />
                    {item.sub?.map((sub, j) => (
                      <Row key={sub.para} n={`${parent}${String.fromCharCode(97 + j)}.`} item={sub} tint={i % 2 === 1} sub />
                    ))}
                  </Fragment>
                );
              })}
              <SectionHead>Part C. Functional test, (f)(3)</SectionHead>
              <Row n={`${n + 1}.`} item={FUNCTIONAL_TEST} tint={false} />
            </>
          )}
        </tbody>
      </table>

      {preview ? (
        <p className="px-4 md:px-5 py-3 text-ink-muted border-t border-rule">
          Preview: the first {shiftRows.length} of {SHIFT_ITEMS.length} items.
        </p>
      ) : (
        <>
          <div className="def-block px-4 md:px-5 pt-4">
            <p className="font-semibold">Deficiencies found, and what was done</p>
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className="def-line h-8 border-b border-rule-strong" />
            ))}
          </div>
          <div className="sign-block grid sm:grid-cols-[1.4fr_1.4fr_0.8fr] gap-x-5 gap-y-3 px-4 md:px-5 pt-5 pb-4">
            {["Name of person who conducted the inspection", "Signature", "Date"].map((l) => (
              <div key={l}>
                <div className="sign-line h-9 border-b-[1.5px] border-ink" />
                <p className="mt-1 text-[0.82rem] text-ink-muted">{l}</p>
              </div>
            ))}
          </div>
          <footer className="sheet-foot px-4 md:px-5 py-3 border-t-[1.5px] border-ink text-[0.8rem] leading-snug text-ink-muted">
            <p className="text-ink">{GUIDE_NOTE}</p>
            <p className="mt-1 tnum">
              Item text from 29 CFR 1926.1412, eCFR, checked {CHECKED_ON}. Blank form from cranecheck.co/checklist.
            </p>
          </footer>
        </>
      )}
    </article>
  );
}
