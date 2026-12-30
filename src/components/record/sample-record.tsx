import { SHIFT_ITEMS, firstSentence } from "@/lib/cfr";
import { ResultBoxes, ResultHeads, type Result } from "@/components/record/result-boxes";


const SAMPLE_RESULTS: Result[] = ["ok", "ok", "def", "ok", "ok"];

/** Rows shown: items 1 to 5, which include the sample deficiency on item 3. */
const SHOWN_ROWS = 5;

const COVER = [
  { label: "Equipment", value: "Sample crane" },
  { label: "Unit no.", value: "SAMPLE-12" },
  { label: "Serial no.", value: "SAMPLE-0012" },
  { label: "Month", value: "December 2026" },
];

export function SampleRecord() {
  return (
    <figure className="border-[1.5px] border-ink bg-white text-ink" aria-labelledby="sample-record-title">
      <div className="h-[10px] bg-safety" aria-hidden="true" />
      <div className="flex max-sm:flex-col-reverse items-start justify-between gap-3 px-4 md:px-5 pt-4 pb-3 border-b-[1.5px] border-ink">
        <div>
          <p id="sample-record-title" className="type-form text-[1.25rem] md:text-[1.4rem] leading-tight">
            Monthly crane inspection record
          </p>
          <p className="text-[0.85rem] text-ink-muted mt-0.5">
            Items from <span className="whitespace-nowrap">29 CFR 1926.1412(d)(1)</span>, inspected monthly under{" "}
            <span className="whitespace-nowrap">29 CFR 1926.1412(e)</span>
          </p>
        </div>
        <span className="shrink-0 bg-ink text-white px-2.5 py-1 text-[0.85rem] font-bold uppercase tracking-wide" style={{ fontStretch: "85%" }}>
          Sample record
        </span>
      </div>
      <p className="px-4 md:px-5 py-2 border-b-[1.5px] border-ink bg-tint text-[0.88rem] leading-snug font-medium">
        A made-up example. The crane, unit, serial number and results are invented, not taken from a real company&apos;s
        records.
      </p>

      <dl className="grid grid-cols-2 border-b-[1.5px] border-ink text-[0.9rem]">
        {COVER.map((f, i) => (
          <div
            key={f.label}
            className={`px-4 md:px-5 py-2 border-rule ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}
          >
            <dt className="text-[0.78rem] text-ink-muted">{f.label}</dt>
            <dd className="font-semibold tnum border-b border-dotted border-rule-strong pb-0.5">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="hidden sm:grid grid-cols-[2rem_1fr_6.5rem_auto] items-end gap-x-3 px-4 md:px-5 py-1.5 bg-ink text-white text-[0.78rem] font-semibold">
        <span>No.</span>
        <span>Item checked</span>
        <span>Paragraph</span>
        <span className="[&_span]:text-white">
          <ResultHeads />
        </span>
      </div>

      <ol className="text-[0.9rem]">
        {SHIFT_ITEMS.slice(0, SHOWN_ROWS).map((item, i) => {
          const result = SAMPLE_RESULTS[i];
          return (
            <li
              key={item.para}
              className={`grid grid-cols-[2rem_1fr] sm:grid-cols-[2rem_1fr_6.5rem_auto] gap-x-3 gap-y-1 px-4 md:px-5 py-2 border-b border-rule ${
                i % 2 === 1 ? "bg-tint" : "bg-white"
              }`}
            >
              <span className="tnum font-semibold">{i + 1}.</span>
              <span className={`leading-snug ${result === "def" ? "font-semibold" : ""}`}>{firstSentence(item.text)}</span>
              <span className="col-start-2 sm:col-start-auto tnum text-ink-muted text-[0.82rem] sm:pt-0.5">{item.para}</span>
              <span className="col-start-2 sm:col-start-auto">
                <ResultBoxes value={result} showLabels={false} />
              </span>
              {result === "def" && (
                <span className="col-start-2 sm:col-span-3 text-[0.85rem] border-l-[3px] border-safety pl-2 mt-1">
                  Sample note: seepage at a hose fitting. Reported for repair; the competent person makes the
                  determination under (d)(2).
                </span>
              )}
            </li>
          );
        })}
        <li className="px-4 md:px-5 py-2.5 border-b border-rule text-ink-muted">
          Items {SHOWN_ROWS + 1} to {SHIFT_ITEMS.length} continue on the full form.
        </li>
      </ol>

      <div className="grid grid-cols-[1.6fr_1fr] sm:grid-cols-[1.3fr_1.3fr_0.8fr] gap-x-4 gap-y-3 px-4 md:px-5 py-4 text-[0.82rem]">
        {["Name of person who conducted the inspection", "Signature", "Date"].map((l, i) => (
          <div key={l} className={i === 0 ? "max-sm:col-span-2" : ""}>
            <div className="h-7 border-b-[1.5px] border-ink" />
            <p className="mt-1 text-ink-muted">{l}</p>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">
        A made-up sample monthly crane inspection record for a sample crane, unit SAMPLE-12. One item is marked with a
        deficiency.
      </figcaption>
    </figure>
  );
}
