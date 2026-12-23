import { balances, settle } from "./model.js";
const $ = (id) => document.getElementById(id),
  { t } = JL;
const money = (c) => "HK$" + (c / 100).toFixed(2);
const items = [];
let names = [];
function add() {
  const row = document.createElement("fieldset");
  row.innerHTML =
    '<label>Item<input maxlength="80"></label><label>Amount (HKD)<input type="number" min="0.01" max="1000000" step="0.01" required></label><label>Paid by<select data-user></select></label><strong>Split between</strong><div data-user></div><button>Remove</button>';
  const [item, amount] = row.querySelectorAll("input");
  const entry = {
    row,
    item,
    amount,
    payer: row.querySelector("select"),
    checks: row.querySelector("div"),
  };
  row.querySelector("button").onclick = () => {
    items.splice(items.indexOf(entry), 1);
    row.remove();
    calculate();
  };
  items.push(entry);
  $("items").append(row);
  members(entry, []);
  calculate();
}
function members({ payer, checks }, previous) {
  const selected = payer.selectedIndex;
  const flags = [...checks.querySelectorAll("input")].map((x) => x.checked);
  const index = (i) =>
    previous.includes(names[i]) ? previous.indexOf(names[i]) : i;
  payer.replaceChildren();
  checks.replaceChildren();
  names.forEach((name, i) => {
    payer.add(new Option(name, i));
    if (index(i) === selected) payer.selectedIndex = i;
    const label = document.createElement("label"),
      input = document.createElement("input");
    input.type = "checkbox";
    input.checked = flags[index(i)] ?? true;
    label.className = "member";
    label.append(input, name);
    checks.append(label);
  });
}
function updateNames() {
  const previous = names;
  names = $("names")
    .value.split(/[,，]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 15);
  items.forEach((entry) => members(entry, previous));
}
function calculate() {
  $("status").textContent = "";
  $("copy").disabled = true;
  const result = $("result");
  result.dataset.user = "";
  if (
    names.length < 2 ||
    names.length > 14 ||
    new Set(names).size !== names.length
  ) {
    result.textContent = t(
      "Enter 2–14 different names.",
      "請輸入 2 至 14 個不同姓名。",
    );
    return;
  }
  const entries = items.map(({ amount, payer, checks }) => ({
    amount: Math.round(+amount.value * 100),
    payer: payer.selectedIndex,
    people: [...checks.querySelectorAll("input")].flatMap((x, i) =>
      x.checked ? [i] : [],
    ),
  }));
  if (
    !items.length ||
    !$("fee").validity.valid ||
    items.some(
      ({ amount }, i) => !amount.validity.valid || !entries[i].people.length,
    )
  ) {
    result.textContent = t(
      "Check the fee, enter each amount and choose who shares each item.",
      "請核對服務費，填寫每項金額並選擇分攤成員。",
    );
    return;
  }
  const { net, total } = balances(
    names.length,
    entries,
    Math.round(100 * +$("fee").value),
    +$("unit").value,
  );
  const transfers = settle(net);
  result.textContent = [
    t("Total", "總額") +
      " " +
      money(total) +
      " · " +
      $("fee").value +
      "% " +
      t("service, rounded per item to ", "服務費，每項四捨五入至 ") +
      money(+$("unit").value),
    "",
    ...items.map(
      ({ item }, i) =>
        (item.value || "#" + (i + 1)) +
        " · " +
        money(entries[i].amount) +
        " · " +
        names[entries[i].payer] +
        t(" paid for ", " 代付，分攤：") +
        entries[i].people.map((x) => names[x]).join(", "),
    ),
    "",
    t("Minimum transfers", "最少轉帳次數") + " · " + transfers.length,
    ...transfers.map(
      (x) => names[x.from] + " → " + names[x.to] + "  " + money(x.amount),
    ),
  ].join("\n");
  $("copy").disabled = false;
}
$("addRow").onclick = add;
document.querySelector(".jl-controls").oninput = (e) => {
  if (e.target === $("names")) updateNames();
  calculate();
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("status").textContent = t("Copied", "已複製");
  } catch {
    const r = document.createRange();
    r.selectNodeContents($("result"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $("status").textContent = t("Copy the selected text.", "請複製已選文字。");
  }
};
addEventListener("jl-language", calculate);
updateNames();
add();
