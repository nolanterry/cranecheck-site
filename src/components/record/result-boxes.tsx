export type Result = "ok" | "def" | "na" | null;

const COLS: { key: Exclude<Result, null>; label: string; long: string }[] = [
  { key: "ok", label: "OK", long: "OK" },
  { key: "def", label: "Def.", long: "Deficiency" },
  { key: "na", label: "N/A", long: "Not applicable" },
];

/**
 * Three small square result boxes, as on a printed inspection form.
 * `value` marks one box for the sample record; null leaves all three blank.
 */
export function ResultBoxes({ value = null, showLabels = false }: { value?: Result; showLabels?: boolean }) {
  return (
    <span className="inline-flex gap-1.5" role="group" aria-label={value ? `Result: ${COLS.find((c) => c.key === value)?.long}` : "Result: blank"}>
      {COLS.map((c) => {
        const marked = value === c.key;
        const fail = marked && c.key === "def";
        return (
          <span key={c.key} className="inline-flex flex-col items-center" aria-hidden="true">
            <span
              className={`rbox w-[22px] h-[22px] border-[1.5px] flex items-center justify-center text-[15px] leading-none font-bold ${
                fail ? "bg-safety border-ink-deep text-ink-deep" : "border-ink bg-white text-ink"
              }`}
            >
              {marked ? (c.key === "def" ? "✗" : "✓") : ""}
            </span>
            {showLabels && <span className="text-[0.72rem] mt-0.5 text-ink-muted font-semibold">{c.label}</span>}
          </span>
        );
      })}
    </span>
  );
}

export function ResultHeads() {
  return (
    <span className="inline-flex gap-1.5" aria-hidden="true">
      {COLS.map((c) => (
        <span key={c.key} className="rbox-head w-[22px] text-center text-[0.72rem] font-semibold">
          {c.label}
        </span>
      ))}
    </span>
  );
}
