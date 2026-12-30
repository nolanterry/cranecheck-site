import { SHIFT_ITEMS, firstSentence } from "@/lib/cfr";

const COVER_FIELDS = ["Equipment", "Unit no.", "Serial no.", "Location", "Date"];

/**
 * A small, non-interactive picture of the top of the printed monthly sheet.
 * The fixed height crops it part way through the third item.
 */
export function ChecklistThumb() {
  return (
    <div aria-hidden="true" inert className="pointer-events-none select-none">
      <div className="h-[200px] overflow-hidden border-[1.5px] border-b-0 border-ink bg-white text-ink text-[0.72rem] leading-snug">
        <div className="h-[6px] bg-safety" />
        <div className="flex items-baseline justify-between gap-3 px-3 pt-2 pb-1.5 border-b-[1.5px] border-ink">
          <p className="type-form text-[0.95rem] leading-tight">Monthly crane inspection record</p>
          <p className="tnum font-semibold whitespace-nowrap">29 CFR 1926.1412(e)</p>
        </div>
        <div className="grid grid-cols-5 border-b-[1.5px] border-ink">
          {COVER_FIELDS.map((f, i) => (
            <div key={f} className={`px-2 pt-1 pb-1 border-rule ${i < COVER_FIELDS.length - 1 ? "border-r" : ""}`}>
              <span className="block text-[0.62rem] text-ink-muted truncate">{f}</span>
              <span className="block h-3 border-b border-rule-strong" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1.4rem_1fr_3.5rem] gap-x-2 px-3 py-1 bg-ink text-white font-semibold">
          <span>No.</span>
          <span>Item, in the regulation&apos;s words</span>
          <span>Result</span>
        </div>
        {SHIFT_ITEMS.slice(0, 3).map((item, i) => (
          <div
            key={item.para}
            className={`grid grid-cols-[1.4rem_1fr_3.5rem] gap-x-2 px-3 py-1.5 border-b border-rule ${i % 2 === 1 ? "bg-tint" : ""}`}
          >
            <span className="tnum font-semibold">{i + 1}.</span>
            <span>{firstSentence(item.text)}</span>
            <span className="flex gap-1.5 pt-0.5">
              {[0, 1, 2].map((k) => (
                <span key={k} className="block w-3 h-3 border border-ink" />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t-2 border-dashed border-ink-muted" />
    </div>
  );
}
