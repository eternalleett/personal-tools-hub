import { endpoint, arrivals, departure } from "./eta.js";
const $ = (id) => document.getElementById(id),
  { t } = JL,
  local = (x) => t(x.en, x.zh);
const key = "jl-trips-v1";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Hong_Kong",
  hour: "2-digit",
  minute: "2-digit",
});
const lines = {
  TML: "屯馬綫",
  TWL: "荃灣綫",
  TKL: "將軍澳綫",
  EAL: "東鐵綫",
  KTL: "觀塘綫",
  ISL: "港島綫",
  SIL: "南港島綫",
  DRL: "迪士尼綫",
  AEL: "機場快綫",
  TCL: "東涌綫",
};
let favorites = [],
  preview,
  catalog,
  options = [],
  loading = false;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved)) favorites = saved;
} catch {}
function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    favorites = next;
    return true;
  } catch {
    $("status").textContent = t(
      "Cannot save to this browser.",
      "無法在此瀏覽器儲存。",
    );
    return false;
  }
}
async function json(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error("Unavailable");
  return res.json();
}
function stations(preferred) {
  const op = $("op").value,
    r = options[$("route").value];
  $("stop").replaceChildren();
  if (!r) return;
  const ids = r.stops[op];
  ids
    .slice(0, -1)
    .forEach((s, i) =>
      $("stop").add(
        new Option(i + 1 + ". " + local(catalog.stopList[s].name), i),
      ),
    );
  if (preferred !== undefined) $("stop").value = preferred;
}
function routes(keep = false) {
  if (!catalog) return;
  const op = $("op").value,
    q = $("query").value.trim().toUpperCase();
  const previous = options[$("route").value],
    oldStop = $("stop").value;
  const matches = (s) => [s.en, s.zh].some((n) => n.toUpperCase().includes(q));
  options = Object.values(catalog.routeList).filter(
    (r) =>
      r.stops[op]?.length > 1 &&
      (r.route.startsWith(q) ||
        lines[r.route]?.includes(q) ||
        r.stops[op].some((s) => matches(catalog.stopList[s].name))),
  );
  options.sort((a, b) => Number(b.route === q) - Number(a.route === q));
  $("route").replaceChildren(
    ...options.map(
      (r, i) =>
        new Option(
          r.route +
            " · " +
            local(r.orig) +
            " → " +
            local(r.dest) +
            (r.serviceType > 1 ? " #" + r.serviceType : ""),
          i,
        ),
    ),
  );
  const enabled = options.length > 0;
  $("generate").disabled = $("check").disabled = !enabled;
  $("status").textContent = enabled
    ? ""
    : t("No matching route.", "找不到路線。");
  if (keep && options.includes(previous))
    $("route").value = options.indexOf(previous);
  stations(keep ? oldStop : undefined);
  if (!keep && q && enabled) {
    const i = options[0].stops[op]
      .slice(0, -1)
      .findIndex((s) => matches(catalog.stopList[s].name));
    if (i >= 0) $("stop").value = i;
  }
}
async function load() {
  if (loading || catalog) return;
  loading = true;
  $("generate").disabled = $("check").disabled = true;
  $("status").textContent = t("Loading routes…", "正在載入路線…");
  try {
    catalog = await json("https://data.hkbus.app/routeFareList.min.json");
    routes();
  } catch {
    catalog = null;
    $("status").textContent = t(
      "Routes unavailable. Tap Refresh to retry.",
      "未能載入路線，請按更新重試。",
    );
  } finally {
    loading = false;
  }
}
function select(persist) {
  if (!$("walk").reportValidity()) return;
  const op = $("op").value,
    r = options[$("route").value],
    i = +$("stop").value,
    ids = r.stops[op],
    stop = ids[i];
  const trip = {
    op,
    route: r.route,
    service: r.serviceType,
    bound: r.bound[op],
    gtfs: r.gtfsId,
    seq: i + 1,
    stop,
    repeat: ids.indexOf(stop) !== ids.lastIndexOf(stop),
    station: catalog.stopList[stop].name,
    dest: r.dest,
    last: ids.at(-1),
    name: $("preset").value.trim(),
    walk: +$("walk").value,
  };
  if (persist) {
    if (!save([trip, ...favorites])) return;
    preview = null;
  } else preview = trip;
  refresh();
  if (matchMedia("(max-width:830px)").matches)
    $("trips").scrollIntoView({ block: "center" });
}
function describe(trip, times) {
  const { available, minutes, next } = departure(times, trip.walk, Date.now());
  if (!available.length)
    return t("No upcoming ETA reported.", "暫無到站時間。");
  const message =
    minutes === null
      ? t(
          "No reported trip allows enough walking time.",
          "步行時間不足，請等候更多班次。",
        )
      : (minutes === 0
          ? t("Leave now", "現在出門")
          : t(
              "Leave in " + minutes + " min",
              "仲有 " + minutes + " 分鐘要出門",
            )) +
        " → " +
        clock.format(next);
  return (
    message +
    "\nETA (HKT) · " +
    available
      .slice(0, 5)
      .map((x) => clock.format(x))
      .join(" / ")
  );
}
function refresh() {
  const host = $("trips");
  host.replaceChildren();
  host
    .closest(".jl-canvas")
    .classList.toggle("has-trips", !!(preview || favorites.length));
  const trips = preview ? [preview, ...favorites] : favorites;
  if (!trips.length)
    host.textContent = t(
      "Save your first trip, for example Home → Work.",
      "儲存首個行程，例如屋企去公司。",
    );
  for (const trip of trips) {
    const card = document.createElement("article"),
      title = document.createElement("strong"),
      details = document.createElement("p"),
      times = document.createElement("p"),
      remove = document.createElement("button");
    title.dataset.user = "";
    title.textContent =
      (trip.name ? trip.name + " · " : "") +
      trip.route +
      " → " +
      local(trip.dest);
    const operator = Array.from($("op").options).find(
      (x) => x.value === trip.op,
    );
    details.textContent =
      operator.text +
      " · " +
      local(trip.station) +
      " · " +
      t("Walk ", "步行 ") +
      trip.walk +
      t(" min", " 分鐘");
    times.textContent = t("Checking…", "查詢中…");
    remove.textContent = t("Remove", "移除");
    remove.onclick = () => {
      if (trip === preview) preview = null;
      else if (!save(favorites.filter((x) => x !== trip))) return;
      refresh();
    };
    card.append(title, details, times, remove);
    host.append(card);
    json(endpoint(trip))
      .then((data) => {
        times.textContent = describe(trip, arrivals(trip, data));
      })
      .catch(
        () =>
          (times.textContent = t(
            "Live service unavailable. Retry shortly.",
            "即時服務暫停，請稍後再試。",
          )),
      );
  }
}
$("query").oninput = $("op").onchange = () => routes();
$("route").onchange = () => stations();
$("check").onclick = () => select(false);
$("generate").onclick = () => select(true);
$("refresh").onclick = () => {
  load();
  refresh();
};
addEventListener("jl-language", () => {
  if (loading) $("status").textContent = t("Loading routes…", "正在載入路線…");
  routes(true);
  refresh();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refresh();
});
setInterval(() => {
  if (!document.hidden) refresh();
}, 60000);
load();
refresh();
