import test from "node:test";
import assert from "node:assert/strict";
import { balances, settle } from "../tools/split/model.js";
import {
  advance,
  holidays,
  count,
  ics,
  plans,
} from "../tools/holidays/model.js";
import { arrivals, departure } from "../tools/transit/eta.js";
test("observed holidays, inclusive range, offsets and year boundary", () => {
  const dates = holidays(false),
    stat = holidays(true);
  assert.equal(Object.keys(stat).length, 14 + 15 + 15);
  assert(!stat["2025-04-21"]);
  assert(stat["2026-04-07"]);
  assert(!stat["2026-04-03"]);
  assert.equal(
    count(Date.parse("2026-04-02"), Date.parse("2026-04-08"), dates),
    2,
  );
  assert.equal(advance(Date.parse("2026-12-31"), 1, dates), "2027-01-04");
  assert.equal(advance(Date.parse("2027-12-31"), 1, dates), null);
  assert.equal(advance(Date.parse("2026-12-25"), 0, dates), "2026-12-25");
});
test("holiday optimizer and exclusive ICS end", () => {
  const p = plans(2026, 2, holidays(false))[0];
  assert.equal(p.length, 9);
  assert.deepEqual(p.leave, ["2026-02-16", "2026-02-20"]);
  assert.match(
    ics([["2026-12-31", "年假"]]),
    /DTEND;VALUE=DATE:20270101\r\nSUMMARY:年假/,
  );
});
test("rounding and uneven allocation conserve cents", () => {
  const items = [
    { amount: 10000, payer: 0, people: [0, 1, 2] },
    { amount: 111, payer: 2, people: [0, 1] },
  ];
  for (const unit of [1, 10, 100]) {
    const { net, total } = balances(3, items, 1000, unit);
    assert.equal(
      net.reduce((a, b) => a + b),
      0,
    );
    assert.equal(total, 11000 + Math.round(122.1 / unit) * unit);
    assert(net.every((n) => n % unit === 0));
  }
});
function minimum(net) {
  const [head, ...rest] = net.filter(Boolean);
  if (!head) return 0;
  return (
    1 +
    Math.min(
      ...rest.flatMap((x, i) =>
        x * head < 0
          ? [minimum(rest.map((v, j) => (i === j ? v + head : v)))]
          : [],
      ),
    )
  );
}
test("transfers match exhaustive search and clear balances", () => {
  for (let n = 0; n < 625; n++) {
    const net = Array.from(
      { length: 4 },
      (_, i) => (Math.floor(n / 5 ** i) % 5) - 2,
    );
    net.push(-net.reduce((a, b) => a + b));
    const transfers = settle(net);
    assert.equal(transfers.length, minimum(net));
    for (const { from, to, amount } of transfers) {
      net[from] += amount;
      net[to] -= amount;
    }
    assert(net.every((x) => x === 0));
  }
});
test("skip unreachable services and round departure down", () => {
  assert.equal(departure([100, 11 * 60000 + 123], 5, 0).minutes, 6);
  assert.equal(departure([300000], 5, 0).minutes, 0);
  assert.equal(departure([299999], 5, 0).minutes, null);
});
test("direction, minibus sequence, MTR branch and light rail destination", () => {
  const eta = "2026-12-23T13:10:00+08:00",
    time = Date.parse(eta);
  for (const op of ["kmb", "ctb"])
    assert.deepEqual(
      arrivals(
        { op, bound: "O" },
        {
          data: [
            { dir: "I", eta },
            { dir: "O", eta },
          ],
        },
      ),
      [time],
    );
  assert.deepEqual(
    arrivals(
      { op: "gmb", bound: "I", gtfs: "20" },
      {
        data: [1, 2].map((route_seq) => ({
          route_id: 20,
          route_seq,
          eta: [{ timestamp: eta }],
        })),
      },
    ),
    [time],
  );
  assert.deepEqual(
    arrivals(
      { op: "mtr", route: "EAL", stop: "ADM", bound: "UT", last: "LOW" },
      {
        data: {
          "EAL-ADM": {
            UP: ["LOW", "LMC"].map((dest) => ({
              dest,
              time: "2026-12-23 13:10:00",
            })),
          },
        },
      },
    ),
    [time],
  );
  assert.deepEqual(
    arrivals(
      { op: "lightRail", route: "505", dest: { zh: "兆康" } },
      {
        system_time: "2026-12-23 13:04:00",
        platform_list: [
          {
            route_list: ["兆康", "三聖"].map((dest_ch) => ({
              dest_ch,
              route_no: "505",
              time_en: "6 mins",
            })),
          },
        ],
      },
    ),
    [time],
  );
});
