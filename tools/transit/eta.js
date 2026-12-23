const rt = "https://rt.data.gov.hk";
export function endpoint({ op, stop, route, service }) {
  const s = encodeURIComponent(stop),
    r = encodeURIComponent(route);
  switch (op) {
    case "kmb":
      return (
        "https://data.etabus.gov.hk/v1/transport/kmb/eta/" +
        s +
        "/" +
        r +
        "/" +
        encodeURIComponent(service)
      );
    case "ctb":
      return rt + "/v2/transport/citybus/eta/CTB/" + s + "/" + r;
    case "gmb":
      return "https://data.etagmb.gov.hk/eta/stop/" + s;
    case "mtr":
      return rt + "/v1/transport/mtr/getSchedule.php?line=" + r + "&sta=" + s;
    case "lightRail":
      return rt + "/v1/transport/mtr/lrt/getSchedule?station_id=" + s.slice(2);
    default:
      throw new Error("Unknown operator");
  }
}
const hk = (time) => Date.parse(time.replace(" ", "T") + "+08:00");
export function arrivals(
  { op, route, stop, bound, gtfs, seq, dest, last, repeat },
  response,
) {
  const { data } = response;
  switch (op) {
    case "mtr": {
      const dir = bound.endsWith("UT") ? "UP" : "DOWN";
      return (data?.[route + "-" + stop]?.[dir] ?? [])
        .filter(
          (x) =>
            x.valid !== "N" &&
            (!["EAL", "TKL"].includes(route) || x.dest === last),
        )
        .map((x) => hk(x.time));
    }
    case "lightRail":
      return response.platform_list
        .flatMap((p) => p.route_list ?? [])
        .filter(
          (x) =>
            x.route_no === route.replace("*", "") &&
            (x.dest_ch === dest.zh || ["705", "706"].includes(route)),
        )
        .map(
          (x) =>
            hk(response.system_time) +
            60000 *
              Number(
                x.time_en.match(/\d+/)?.[0] ??
                  (/arriving|departing/i.test(x.time_en) ? 0 : NaN),
              ),
        );
    case "gmb":
      return data
        .filter(
          (x) =>
            String(x.route_id) === String(gtfs) &&
            x.route_seq === (bound === "O" ? 1 : 2) &&
            (!repeat || x.stop_seq === seq),
        )
        .flatMap((x) => x.eta.map((a) => Date.parse(a.timestamp)));
    default:
      return data
        .filter((x) => x.dir === bound && (!repeat || +x.seq === seq) && x.eta)
        .map((x) => Date.parse(x.eta));
  }
}
export function departure(times, walk, now) {
  const available = times.filter((x) => x >= now).sort((a, b) => a - b);
  const next = available.find((x) => x - now >= walk * 60000);
  return {
    available,
    minutes:
      next === undefined ? null : Math.floor((next - now) / 60000) - walk,
    next,
  };
}
