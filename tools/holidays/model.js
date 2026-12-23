import calendar from "./calendar.js";
export const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
export const day = 86400000;
export const years = [
  ...new Set(Object.keys(calendar).map((date) => date.slice(0, 4))),
];
export function holidays(stat) {
  // Observed substitutes under a Sunday rest day and Christmas Day election.
  return Object.fromEntries(
    Object.entries(calendar).filter(
      ([date, [name]]) =>
        !stat ||
        (!name.includes("Good Friday") &&
          !(date < "2026" && name.includes("Easter Monday"))),
    ),
  );
}
export function workday(ms, dates) {
  return ![0, 6].includes(new Date(ms).getUTCDay()) && !dates[iso(ms)];
}
export function count(start, end, dates) {
  let total = 0;
  for (let i = start; i <= end; i += day) if (workday(i, dates)) total++;
  return total;
}
export function advance(start, n, dates) {
  while (n > 0) {
    start += day;
    if (!years.includes(iso(start).slice(0, 4))) return null;
    if (workday(start, dates)) n--;
  }
  return iso(start);
}
export function plans(year, budget, dates, earliest = 0) {
  const end = Date.UTC(+year + 1, 0, 1),
    options = [];
  for (let i = Math.max(earliest, Date.UTC(+year, 0, 1)); i < end; i += day) {
    const leave = [];
    let j = i;
    while (j < end) {
      if (workday(j, dates)) {
        if (leave.length === budget) break;
        leave.push(iso(j));
      }
      j += day;
    }
    if (j > i)
      options.push({
        start: iso(i),
        end: iso(j - day),
        length: (j - i) / day,
        leave,
      });
  }
  return options
    .sort((a, b) => b.length - a.length || a.leave.length - b.leave.length)
    .filter((p, i, a) => p.length === a[0].length)
    .slice(0, 5);
}
export function ics(events) {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d+Z/, "Z");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JL Toolkit//Hong Kong//EN",
  ];
  for (const [date, name] of events) {
    const start = date.replaceAll("-", "");
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + start + "@jl-toolkit",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + start,
      "DTEND;VALUE=DATE:" + iso(Date.parse(date) + day).replaceAll("-", ""),
      "SUMMARY:" + name,
      "END:VEVENT",
    );
  }
  return [...lines, "END:VCALENDAR", ""].join("\r\n");
}
