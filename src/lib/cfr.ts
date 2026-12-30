/**
 * Regulation text used on the site. Every quote here is copied word for word
 * from the current eCFR text of 29 CFR 1926.1412, 1926.1401 and 1910.179.
 * Nothing else on the site should state what a rule requires.
 */

export const CHECKED_ON = "Dec 29, 2026";
export const CHECKED_ON_ISO = "2026-12-29";

export const SOURCES = {
  s1412: "https://www.ecfr.gov/current/title-29/section-1926.1412",
  s1401: "https://www.ecfr.gov/current/title-29/section-1926.1401",
  s179: "https://www.ecfr.gov/current/title-29/section-1910.179",
};

export const GUIDE_NOTE =
  "For information only. This is not legal, safety or engineering advice. Check the current rule text, your state's rules and the manufacturer's manual, and rely on your own competent or qualified person.";

export const DEFINITIONS = {
  competent:
    "Competent person means one who is capable of identifying existing and predictable hazards in the surroundings or working conditions which are unsanitary, hazardous, or dangerous to employees, and who has authorization to take prompt corrective measures to eliminate them.",
  qualified:
    "Qualified person means a person who, by possession of a recognized degree, certificate, or professional standing, or who by extensive knowledge, training and experience, successfully demonstrated the ability to solve/resolve problems relating to the subject matter, the work, or the project.",
};

export interface RuleItem {
  /** Paragraph label, e.g. "(d)(1)(v)" */
  para: string;
  text: string;
  sub?: { para: string; text: string }[];
}

/** 29 CFR 1926.1412(d)(1)(i)–(xiv), word for word. */
export const SHIFT_ITEMS: RuleItem[] = [
  { para: "(d)(1)(i)", text: "Control mechanisms for maladjustments interfering with proper operation." },
  {
    para: "(d)(1)(ii)",
    text: "Control and drive mechanisms for apparent excessive wear of components and contamination by lubricants, water or other foreign matter.",
  },
  {
    para: "(d)(1)(iii)",
    text: "Air, hydraulic, and other pressurized lines for deterioration or leakage, particularly those which flex in normal operation.",
  },
  { para: "(d)(1)(iv)", text: "Hydraulic system for proper fluid level." },
  {
    para: "(d)(1)(v)",
    text: "Hooks and latches for deformation, cracks, excessive wear, or damage such as from chemicals or heat.",
  },
  { para: "(d)(1)(vi)", text: "Wire rope reeving for compliance with the manufacturer's specifications." },
  { para: "(d)(1)(vii)", text: "Wire rope, in accordance with § 1926.1413(a)." },
  {
    para: "(d)(1)(viii)",
    text: "Electrical apparatus for malfunctioning, signs of apparent excessive deterioration, dirt or moisture accumulation.",
  },
  { para: "(d)(1)(ix)", text: "Tires (when in use) for proper inflation and condition." },
  {
    para: "(d)(1)(x)",
    text: "Ground conditions around the equipment for proper support, including ground settling under and around outriggers/stabilizers and supporting foundations, ground water accumulation, or similar conditions. This paragraph does not apply to the inspection of ground conditions for railroad tracks and their underlying support when the railroad tracks are part of the general railroad system of transportation that is regulated pursuant to the Federal Railroad Administration under 49 CFR part 213.",
  },
  {
    para: "(d)(1)(xi)",
    text: "The equipment for level position within the tolerances specified by the equipment manufacturer's recommendations, both before each shift and after each move and setup.",
  },
  {
    para: "(d)(1)(xii)",
    text: "Operator cab windows for significant cracks, breaks, or other deficiencies that would hamper the operator's view.",
  },
  {
    para: "(d)(1)(xiii)",
    text: "Rails, rail stops, rail clamps and supporting surfaces when the equipment has rail traveling. This paragraph does not apply to the inspection of rails, rail stops, rail clamps and supporting surfaces when the railroad tracks are part of the general railroad system of transportation that is regulated pursuant to the Federal Railroad Administration under 49 CFR part 213.",
  },
  { para: "(d)(1)(xiv)", text: "Safety devices and operational aids for proper operation." },
];

/** 29 CFR 1926.1412(f)(2)(i)–(xxi), word for word. */
export const ANNUAL_ITEMS: RuleItem[] = [
  {
    para: "(f)(2)(i)",
    text: "Equipment structure (including the boom and, if equipped, the jib):",
    sub: [
      { para: "(f)(2)(i)(A)", text: "Structural members: Deformed, cracked, or significantly corroded." },
      { para: "(f)(2)(i)(B)", text: "Bolts, rivets and other fasteners: loose, failed or significantly corroded." },
      { para: "(f)(2)(i)(C)", text: "Welds for cracks." },
    ],
  },
  { para: "(f)(2)(ii)", text: "Sheaves and drums for cracks or significant wear." },
  {
    para: "(f)(2)(iii)",
    text: "Parts such as pins, bearings, shafts, gears, rollers and locking devices for distortion, cracks or significant wear.",
  },
  { para: "(f)(2)(iv)", text: "Brake and clutch system parts, linings, pawls and ratchets for excessive wear." },
  {
    para: "(f)(2)(v)",
    text: "Safety devices and operational aids for proper operation (including significant inaccuracies).",
  },
  {
    para: "(f)(2)(vi)",
    text: "Gasoline, diesel, electric, or other power plants for safety-related problems (such as leaking exhaust and emergency shut-down feature) and conditions, and proper operation.",
  },
  {
    para: "(f)(2)(vii)",
    text: "Chains and chain drive sprockets for excessive wear of sprockets and excessive chain stretch.",
  },
  { para: "(f)(2)(viii)", text: "Travel steering, brakes, and locking devices, for proper operation." },
  { para: "(f)(2)(ix)", text: "Tires for damage or excessive wear." },
  {
    para: "(f)(2)(x)",
    text: "Hydraulic, pneumatic and other pressurized hoses, fittings and tubing, as follows:",
    sub: [
      { para: "(f)(2)(x)(A)", text: "Flexible hose or its junction with the fittings for indications of leaks." },
      { para: "(f)(2)(x)(B)", text: "Threaded or clamped joints for leaks." },
      {
        para: "(f)(2)(x)(C)",
        text: "Outer covering of the hose for blistering, abnormal deformation or other signs of failure/impending failure.",
      },
      {
        para: "(f)(2)(x)(D)",
        text: "Outer surface of a hose, rigid tube, or fitting for indications of excessive abrasion or scrubbing.",
      },
    ],
  },
  {
    para: "(f)(2)(xi)",
    text: "Hydraulic and pneumatic pumps and motors, as follows:",
    sub: [
      {
        para: "(f)(2)(xi)(A)",
        text: "Performance indicators: Unusual noises or vibration, low operating speed, excessive heating of the fluid, low pressure.",
      },
      { para: "(f)(2)(xi)(B)", text: "Loose bolts or fasteners." },
      { para: "(f)(2)(xi)(C)", text: "Shaft seals and joints between pump sections for leaks." },
    ],
  },
  {
    para: "(f)(2)(xii)",
    text: "Hydraulic and pneumatic valves, as follows:",
    sub: [
      { para: "(f)(2)(xii)(A)", text: "Spools: Sticking, improper return to neutral, and leaks." },
      { para: "(f)(2)(xii)(B)", text: "Leaks." },
      { para: "(f)(2)(xii)(C)", text: "Valve housing cracks." },
      {
        para: "(f)(2)(xii)(D)",
        text: "Relief valves: Failure to reach correct pressure (if there is a manufacturer procedure for checking pressure, it must be followed).",
      },
    ],
  },
  {
    para: "(f)(2)(xiii)",
    text: "Hydraulic and pneumatic cylinders, as follows:",
    sub: [
      { para: "(f)(2)(xiii)(A)", text: "Drifting caused by fluid leaking across the piston." },
      { para: "(f)(2)(xiii)(B)", text: "Rod seals and welded joints for leaks." },
      { para: "(f)(2)(xiii)(C)", text: "Cylinder rods for scores, nicks, or dents." },
      { para: "(f)(2)(xiii)(D)", text: "Case (barrel) for significant dents." },
      { para: "(f)(2)(xiii)(E)", text: "Rod eyes and connecting joints: Loose or deformed." },
    ],
  },
  { para: "(f)(2)(xiv)", text: "Outrigger or stabilizer pads/floats for excessive wear or cracks." },
  { para: "(f)(2)(xv)", text: "Slider pads for excessive wear or cracks." },
  {
    para: "(f)(2)(xvi)",
    text: "Electrical components and wiring for cracked or split insulation and loose or corroded terminations.",
  },
  {
    para: "(f)(2)(xvii)",
    text: "Warning labels and decals originally supplied with the equipment by the manufacturer or otherwise required under this standard: Missing or unreadable.",
  },
  { para: "(f)(2)(xviii)", text: "Originally equipped operator seat (or equivalent): Missing." },
  { para: "(f)(2)(xix)", text: "Operator seat: Unserviceable." },
  { para: "(f)(2)(xx)", text: "Originally equipped steps, ladders, handrails, guards: Missing." },
  { para: "(f)(2)(xxi)", text: "Steps, ladders, handrails, guards: In unusable/unsafe condition." },
];

export const FUNCTIONAL_TEST: RuleItem = {
  para: "(f)(3)",
  text: "This inspection must include functional testing to determine that the equipment as configured in the inspection is functioning properly.",
};

/** Record-keeping text for monthly (e)(3)(i) and annual (f)(7). */
export const RECORD_FIELDS = [
  "The items checked and the results of the inspection.",
  "The name and signature of the person who conducted the inspection and the date.",
];

export type InspectionKey = "each-shift" | "monthly" | "annual";

export interface InspectionKind {
  key: InspectionKey;
  label: string;
  section: string;
  who: string;
  whoPara: string;
  written: string;
  writtenPara: string;
  keep: string;
  keepPara: string;
  /** Quote that sets the frequency */
  when: string;
  whenPara: string;
  sampleItems: RuleItem[];
}

const pick = (list: RuleItem[], paras: string[]) =>
  paras.map((p) => {
    const found = list.find((i) => i.para === p);
    if (!found) throw new Error(`Unknown paragraph ${p}`);
    return found;
  });

export const INSPECTIONS: InspectionKind[] = [
  {
    key: "each-shift",
    label: "Each shift",
    section: "1926.1412(d)",
    who: "A competent person.",
    whoPara: "1926.1412(d)(1)",
    written:
      "Nothing. Paragraph (d) does not ask for the each-shift inspection to be written down. Your state, the manufacturer or your own company may.",
    writtenPara: "1926.1412(d)",
    keep: "No period is set in paragraph (d).",
    keepPara: "1926.1412(d)",
    when: "A competent person must begin a visual inspection prior to each shift the equipment will be used, which must be completed before or during that shift.",
    whenPara: "1926.1412(d)(1)",
    sampleItems: pick(SHIFT_ITEMS, ["(d)(1)(i)", "(d)(1)(v)", "(d)(1)(vii)", "(d)(1)(x)", "(d)(1)(xiv)"]),
  },
  {
    key: "monthly",
    label: "Monthly",
    section: "1926.1412(e)",
    who: "A competent person. The monthly inspection follows paragraph (d), the each-shift inspection.",
    whoPara: "1926.1412(e)(1)",
    written:
      "The items checked and the results; the name and signature of the person who conducted the inspection; and the date.",
    writtenPara: "1926.1412(e)(3)(i)",
    keep: "At least 3 months.",
    keepPara: "1926.1412(e)(3)(ii)",
    when: "Each month the equipment is in service it must be inspected in accordance with paragraph (d) of this section (each shift).",
    whenPara: "1926.1412(e)(1)",
    sampleItems: pick(SHIFT_ITEMS, ["(d)(1)(iii)", "(d)(1)(iv)", "(d)(1)(vi)", "(d)(1)(ix)", "(d)(1)(xi)"]),
  },
  {
    key: "annual",
    label: "Annual",
    section: "1926.1412(f)",
    who: "A qualified person. The annual inspection covers the each-shift items, 21 more categories in (f)(2), and a functional test.",
    whoPara: "1926.1412(f)(1)–(3)",
    written:
      "The items checked and the results; the name and signature of the person who conducted the inspection; and the date.",
    writtenPara: "1926.1412(f)(7)",
    keep: "At least 12 months.",
    keepPara: "1926.1412(f)(7)",
    when: "At least every 12 months the equipment must be inspected by a qualified person in accordance with paragraph (d) of this section (each shift)…",
    whenPara: "1926.1412(f)(1)",
    sampleItems: [
      ...pick(ANNUAL_ITEMS, ["(f)(2)(ii)", "(f)(2)(iv)", "(f)(2)(xiv)", "(f)(2)(xvii)"]),
      FUNCTIONAL_TEST,
    ],
  },
];

/** Rows for the record-keeping table. */
export const RECORD_ROWS = [
  {
    kind: "Each shift",
    rule: "1926.1412(d)",
    who: "Competent person",
    record: "Not required by paragraph (d)",
    keep: "Not set",
  },
  {
    kind: "Monthly",
    rule: "1926.1412(e)",
    who: "Competent person",
    record: "Items checked and results; name and signature of the person who conducted it; date",
    keep: "At least 3 months",
  },
  {
    kind: "Annual",
    rule: "1926.1412(f)",
    who: "Qualified person",
    record: "Items checked and results; name and signature of the person who conducted it; date",
    keep: "At least 12 months",
  },
  {
    kind: "Overhead and gantry cranes",
    rule: "1910.179(j)(2), (m)(1)",
    who: "The rule says “the person who performed the inspection”",
    record:
      "Monthly certification records for hooks, hoist chains and running ropes: date, signature and an identifier",
    keep: "Running ropes: on file where readily available to appointed personnel, (m)(1)",
  },
];

/** 1926.1412(j): manufacturer procedures. */
export const MANUFACTURER_QUOTE =
  "Any part of a manufacturer's procedures regarding inspections that relate to safe operation ... that is more comprehensive or has a more frequent schedule of inspection than the requirements of this section must be followed.";

/** Long items keep the regulation's first sentence; the rest is marked with an ellipsis. */
export function firstSentence(text: string) {
  const i = text.indexOf(". ");
  return i > 0 ? `${text.slice(0, i + 1)} …` : text;
}
