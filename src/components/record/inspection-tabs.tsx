"use client";

import { useRef, useState } from "react";
import { INSPECTIONS, firstSentence } from "@/lib/cfr";
import { ResultBoxes } from "@/components/record/result-boxes";

/** Sample items shown on narrow screens, to keep the home page short on a phone. */
const PHONE_ITEMS = 3;

export function InspectionTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % INSPECTIONS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + INSPECTIONS.length) % INSPECTIONS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = INSPECTIONS.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const k = INSPECTIONS[active];

  return (
    <div>
      <div role="tablist" aria-label="Inspection" className="flex border-b-[1.5px] border-ink">
        {INSPECTIONS.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={selected}
              aria-controls={`panel-${t.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-[48px] px-4 md:px-6 -mb-[1.5px] border-[1.5px] font-semibold text-[1rem] md:text-[1.05rem] ${
                selected ? "bg-white border-ink border-b-white" : "bg-transparent border-transparent text-ink-muted hover:text-ink underline-offset-4 hover:underline"
              }`}
              style={{ fontStretch: "88%" }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${k.key}`}
        aria-labelledby={`tab-${k.key}`}
        tabIndex={0}
        className="border-[1.5px] border-t-0 border-ink bg-white"
      >
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <dl className="lg:border-r-[1.5px] border-ink">
            {[
              { term: "Who inspects", body: k.who, para: k.whoPara },
              { term: "What the rule asks you to write down", body: k.written, para: k.writtenPara },
              { term: "How long to keep it", body: k.keep, para: k.keepPara },
            ].map((row, i) => (
              <div key={row.term} className={`px-4 md:px-6 py-4 border-b border-rule ${i === 1 ? "bg-tint" : ""}`}>
                <dt className="font-semibold">{row.term}</dt>
                <dd className="mt-1 leading-snug text-[1.02rem]">{row.body}</dd>
                <dd className="mt-1 text-[0.88rem] text-ink-muted tnum">{row.para}</dd>
              </div>
            ))}
            <div className="px-4 md:px-6 py-4">
              <dt className="font-semibold">The rule, in its own words</dt>
              <dd className="mt-1 leading-snug border-l-[3px] border-ink pl-3 text-[0.98rem]">
                &ldquo;{k.when}&rdquo;
              </dd>
              <dd className="mt-1 text-[0.88rem] text-ink-muted tnum">{k.whenPara}</dd>
            </div>
          </dl>

          <div className="max-lg:border-t-[1.5px] border-ink">
            <p className="px-4 md:px-6 pt-4 pb-2 font-semibold">
              A few of the items <span className="font-normal text-ink-muted">(paragraph numbers from {k.section})</span>
            </p>
            <ul>
              {k.sampleItems.map((item, i) => (
                <li
                  key={item.para}
                  className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-4 md:px-6 py-2.5 border-t border-rule ${i % 2 === 0 ? "bg-tint" : ""} ${i >= PHONE_ITEMS ? "max-sm:hidden" : ""}`}
                >
                  <span className="leading-snug">{firstSentence(item.text)}</span>
                  <span className="row-span-2 self-start pt-0.5">
                    <ResultBoxes />
                  </span>
                  <span className="text-[0.85rem] text-ink-muted tnum">{item.para}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
