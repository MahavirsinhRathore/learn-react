import { format } from "date-fns";

export type Segment =
  | { kind: "year"; len: number }      // YYYY | YYY | YY
  | { kind: "month"; len: number }     // M | MM | MMM
  | { kind: "day"; len: number }       // D | DD
  | { kind: "hour"; len: number }      // H | HH
  | { kind: "minute"; len: number }    // M | MM  (time part)
  | { kind: "second"; len: number }    // S | SS
  | { kind: "meridiem" }               // A
  | { kind: "zone" }                   // z
  | { kind: "literal"; value: string };

export interface ParsedPattern {
  segments: Segment[];
  hasTime: boolean;
  hasMinutes: boolean;
  hasSeconds: boolean;
  hasZone: boolean;
  is12Hour: boolean; // true when A is present
}

// Longest tokens first. Case-insensitive via the "i" flag.
const TOKEN_REGEX = /Y{1,4}|M{1,3}|D{1,2}|H{1,2}|S{1,2}|A|Z/gi;

function tokenize(part: string, isTimePart: boolean): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;

  for (const match of part.matchAll(TOKEN_REGEX)) {
    const token = match[0];
    const start = match.index!;

    if (start > lastIndex) {
      segments.push({ kind: "literal", value: part.slice(lastIndex, start) });
    }

    const t = token.toUpperCase();
    const len = token.length;

    if (t[0] === "Y") segments.push({ kind: "year", len });
    else if (t[0] === "D") segments.push({ kind: "day", len });
    else if (t[0] === "M") {
      // The key rule: position decides month vs minute
      segments.push(isTimePart ? { kind: "minute", len } : { kind: "month", len });
    } else if (t[0] === "H") segments.push({ kind: "hour", len });
    else if (t[0] === "S") segments.push({ kind: "second", len });
    else if (t === "A") segments.push({ kind: "meridiem" });
    else if (t === "Z") segments.push({ kind: "zone" });

    lastIndex = start + token.length;
  }

  if (lastIndex < part.length) {
    segments.push({ kind: "literal", value: part.slice(lastIndex) });
  }
  return segments;
}

export function parsePattern(pattern: string): ParsedPattern {
  const trimmed = pattern.trim();
  const spaceIdx = trimmed.indexOf(" ");

  const datePart = spaceIdx === -1 ? trimmed : trimmed.slice(0, spaceIdx);
  const timePart = spaceIdx === -1 ? "" : trimmed.slice(spaceIdx); // keep leading space

  const segments: Segment[] = [
    ...tokenize(datePart, false),
    ...tokenize(timePart, true),
  ];

  return {
    segments,
    hasTime: segments.some((s) => s.kind === "hour"),
    hasMinutes: segments.some((s) => s.kind === "minute"),
    hasSeconds: segments.some((s) => s.kind === "second"),
    hasZone: segments.some((s) => s.kind === "zone"),
    is12Hour: segments.some((s) => s.kind === "meridiem"),
  };
}

export function getTimeZoneLabel(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZoneName: "longOffset",
  }).formatToParts(date);
  const raw = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  return raw.replace(/([+-])0?(\d)/, "$1$2"); // GMT+05:30 -> GMT+5:30
}

function formatSegment(seg: Segment, date: Date, is12Hour: boolean): string {
  switch (seg.kind) {
    case "year":
      // YYYY -> 2026, YYY -> 2026 (treated as full year), YY -> 26
      return seg.len === 2 ? format(date, "yy") : format(date, "yyyy");
    case "month":
      if (seg.len === 3) return format(date, "MMM");
      return format(date, seg.len === 2 ? "MM" : "M");
    case "day":
      return format(date, seg.len === 2 ? "dd" : "d");
    case "hour": {
      const token = is12Hour ? (seg.len === 2 ? "hh" : "h") : seg.len === 2 ? "HH" : "H";
      return format(date, token);
    }
    case "minute":
      return format(date, seg.len === 2 ? "mm" : "m");
    case "second":
      return format(date, seg.len === 2 ? "ss" : "s");
    case "meridiem":
      return format(date, "a").toUpperCase();
    case "zone":
      return getTimeZoneLabel(date);
    case "literal":
      return seg.value;
  }
}

export function formatWithPattern(
  date: Date | null | undefined,
  pattern: string
): string {
  if (!date || isNaN(date.getTime())) return "";
  const parsed = parsePattern(pattern);
  return parsed.segments
    .map((seg) => formatSegment(seg, date, parsed.is12Hour))
    .join("");
}