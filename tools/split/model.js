// Allocate whole rounding units and rotate who receives leftover units.
export function balances(n, items, fee, unit) {
  const net = Array(n).fill(0);
  let total = 0,
    cursor = 0;
  for (const { amount, payer, people } of items) {
    if (!people.length) throw new RangeError();
    const cost = Math.round((amount * (10000 + fee)) / (10000 * unit));
    net[payer] += cost;
    total += cost;
    const rest = cost % people.length;
    for (let i = 0; i < people.length; i++) {
      net[people[(cursor + i) % people.length]] -=
        Math.floor(cost / people.length) + (i < rest ? 1 : 0);
    }
    cursor += rest;
  }
  return { net: net.map((x) => x * unit), total: total * unit };
}
// Each connected settlement group must sum to zero and needs at least
// size - 1 transfers. Maximize zero-sum prefixes over all permutations.
export function settle(net) {
  const size = 1 << net.length;
  const sums = new Float64Array(size),
    groups = new Uint8Array(size),
    last = new Uint8Array(size);
  for (let mask = 1; mask < size; mask++) {
    const bit = mask & -mask;
    sums[mask] = sums[mask ^ bit] + net[31 - Math.clz32(bit)];
    for (let i = 0; i < net.length; i++) {
      if (!(mask & (1 << i))) continue;
      const score = groups[mask ^ (1 << i)] + (sums[mask] === 0 ? 1 : 0);
      if (score >= groups[mask]) {
        groups[mask] = score;
        last[mask] = i;
      }
    }
  }
  const transfers = [],
    remaining = net.slice(),
    pay = [],
    receive = [];
  for (let mask = size - 1; mask;) {
    const i = last[mask];
    mask ^= 1 << i;
    if (remaining[i]) (remaining[i] < 0 ? pay : receive).push(i);
    if (sums[mask] !== 0) continue;
    while (pay.length) {
      const from = pay.at(-1),
        to = receive.at(-1);
      const amount = Math.min(-remaining[from], remaining[to]);
      transfers.push({ from, to, amount });
      remaining[from] += amount;
      remaining[to] -= amount;
      if (!remaining[from]) pay.pop();
      if (!remaining[to]) receive.pop();
    }
  }
  return transfers;
}
