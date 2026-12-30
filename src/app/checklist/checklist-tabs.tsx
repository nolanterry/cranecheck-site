"use client";

import { useEffect, useRef, useState } from "react";
import { INSPECTIONS, type InspectionKey } from "@/lib/cfr";
import { ChecklistSheet } from "@/components/record/checklist-sheet";

type Mode = InspectionKey | "all";

const KEYS = INSPECTIONS.map((i) => i.key);

function modeFromHash(): Mode | null {
  const h = window.location.hash.replace("#", "");
  if (h === "all") return "all";
  return (KEYS as string[]).includes(h) ? (h as InspectionKey) : null;
}

export function ChecklistTabs() {
  const [mode, setMode] = useState<Mode>("each-shift");
  const [printAll, setPrintAll] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const apply = () => {
      const m = modeFromHash();
      if (m) setMode(m);
    };
    apply();
    window.addEventListener("hashchange", apply);
    const after = () => setPrintAll(false);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  useEffect(() => {
    if (!printAll) return;
    const t = window.setTimeout(() => window.print(), 50);
    return () => window.clearTimeout(t);
  }, [printAll]);

  const select = (k: InspectionKey) => {
    setMode(k);
    history.replaceState(null, "", `#${k}`);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % KEYS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + KEYS.length) % KEYS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = KEYS.length - 1;
    else return;
    e.preventDefault();
    select(KEYS[next]);
    tabs.current[next]?.focus();
  };

  const showAll = mode === "all" || printAll;
  const activeKey: InspectionKey = mode === "all" ? "each-shift" : mode;

  return (
    <div>
      <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-ink">
        <div role="tablist" aria-label="Checklist sheet" className="flex">
          {INSPECTIONS.map((t, i) => {
            const selected = !showAll && t.key === activeKey;
            return (
              <button
                key={t.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`sheet-tab-${t.key}`}
                aria-selected={selected}
                aria-controls={`sheet-${t.key}`}
                tabIndex={t.key === activeKey ? 0 : -1}
                onClick={() => select(t.key)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-[48px] px-4 md:px-6 -mb-[1.5px] border-[1.5px] font-semibold ${
                  selected ? "bg-white border-ink border-b-white" : "border-transparent text-ink-muted hover:text-ink hover:underline underline-offset-4"
                }`}
                style={{ fontStretch: "88%" }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2 pb-2">
          <button type="button" onClick={() => window.print()} className="btn-main !min-h-[44px]">
            Print this sheet
          </button>
          <button type="button" onClick={() => setPrintAll(true)} className="btn-quiet !min-h-[44px]">
            Print all three
          </button>
        </div>
      </div>

      <div className="sheet-stack pt-6 grid gap-8">
        {INSPECTIONS.map((t) => {
          const visible = showAll || t.key === activeKey;
          return (
            <div
              key={t.key}
              id={`sheet-${t.key}`}
              role={showAll ? undefined : "tabpanel"}
              aria-labelledby={showAll ? undefined : `sheet-tab-${t.key}`}
              hidden={!visible}
            >
              <ChecklistSheet kind={t.key} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
