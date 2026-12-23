import {
  iso,
  day,
  years,
  holidays,
  count,
  advance,
  plans,
  ics,
} from "./model.js";
const $ = (id) => document.getElementById(id),
  { t } = JL;
const today = iso(Date.now() + 8 * 3600000),
  now = Date.parse(today);
for (const y of years) $("year").add(new Option(y, y));
$("year").value = years.includes(today.slice(0, 4))
  ? today.slice(0, 4)
  : years.at(-1);
for (const id of ["start", "end"]) {
  $(id).min = years[0] + "-01-01";
  $(id).max = years.at(-1) + "-12-31";
  $(id).value = today;
}
function download(events) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([ics(events)], { type: "text/calendar;charset=utf-8" }),
  );
  a.download = "hk-" + $("year").value + ".ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function render() {
  const year = $("year").value,
    stat = $("type").value === "stat",
    dates = holidays(stat);
  $("stat").hidden = !stat;
  const next = Object.keys(dates).find((d) => d >= today);
  const limit =
    t("Calendar coverage", "日曆範圍") + " " + years[0] + "–" + years.at(-1);
  $("next").textContent = next
    ? t("Next holiday · ", "下一個假期 · ") +
      next +
      " · " +
      t(...dates[next]) +
      " · " +
      (Date.parse(next) - now) / day +
      t(" days", " 日")
    : limit;
  const start = $("start"),
    end = $("end");
  $("count").textContent =
    start.value &&
    end.value &&
    start.validity.valid &&
    end.validity.valid &&
    start.value <= end.value
      ? count(start.valueAsNumber, end.valueAsNumber, dates) +
        t(" working days", " 個工作日")
      : t("Check date order. ", "請檢查日期順序。") + limit;
  $("future").textContent = $("offset").validity.valid
    ? (advance(now, +$("offset").value, dates) ?? limit)
    : t("Enter a whole number from 0 to 1000.", "請輸入 0 至 1000 的整數。");
  const events = Object.entries(dates)
    .filter(([d]) => d.startsWith(year))
    .map(([d, n]) => [d, t(...n)]);
  $("export").onclick = () => download(events);
  $("list").replaceChildren();
  for (const [d, n] of events) {
    const row = document.createElement("p");
    row.textContent = d + " · " + n;
    $("list").append(row);
  }
  $("plans").replaceChildren();
  if (!$("budget").validity.valid) {
    $("plans").textContent = t(
      "Enter 0–30 whole days.",
      "請輸入 0 至 30 天整數。",
    );
    return;
  }
  $("upcoming").hidden = year !== today.slice(0, 4);
  const earliest = !$("upcoming").hidden && $("remaining").checked ? now : 0;
  const results = plans(year, +$("budget").value, dates, earliest);
  if (!results.length)
    $("plans").textContent = t(
      "No break fits the remaining dates.",
      "餘下日子沒有合適的假期。",
    );
  for (const p of results) {
    const box = document.createElement("article"),
      head = document.createElement("strong"),
      info = document.createElement("p"),
      btn = document.createElement("button");
    head.textContent =
      p.length + t(" days", " 日") + " · " + p.start + " → " + p.end;
    info.textContent =
      t("Request leave", "請假") +
      " (" +
      p.leave.length +
      ") " +
      p.leave.map((d) => d.slice(5)).join(", ");
    btn.textContent = t("Export leave (.ics)", "匯出請假日 (.ics)");
    btn.onclick = () =>
      download(p.leave.map((d) => [d, t("Annual leave", "年假")]));
    box.append(head, info);
    if (p.leave.length) box.append(btn);
    $("plans").append(box);
  }
}
document.querySelector("main").addEventListener("input", render);
addEventListener("jl-language", render);
render();
