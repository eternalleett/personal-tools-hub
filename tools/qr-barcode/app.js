/* JL Toolkit / qr-barcode — interactive tool logic.
 * Keep state management and browser-only processing in this module.
 * Shared theme and navigation are maintained in /assets/jl-shell.js.
 */

"use strict";
// Encode network names and other Unicode content as UTF-8 bytes.
if (window.qrcode)
  qrcode.stringToBytes = (value) => Array.from(new TextEncoder().encode(value));
const $ = (x) => document.getElementById(x);
let mode = "single",
  imported = null,
  items = [],
  singleSvg = "";
function opts() {
  return {
    type: $("type").value,
    layout: document.querySelector("#layouts :checked").value,
    font: $("font").value,
    logo: window.JL_QR_LOGO || null,
    size: Math.max(120, Math.min(1200, Number($("size").value) || 320)),
    height: Math.max(35, Math.min(500, Number($("height").value) || 100)),
    fg: $("fg").value,
    bg: $("bg").value,
    margin: Number($("margin").value),
    ecc: $("ecc").value,
    label: $("showLabel").checked,
  };
}
function esc(s) {
  return String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
}
function makeSvg(value, label, type, o) {
  if (!value) throw Error("Empty content");
  let inner = "";
  if (type === "qr") {
    if (value.startsWith("WIFI:") && window.JLWiFi)
      o = {
        ...o,
        ecc: "H",
        margin: Math.max(4, o.margin),
        logo: o.logo || window.JLWiFi.logo,
      };
    const q = qrcode(0, o.logo ? "H" : o.ecc);
    q.addData(value);
    q.make();
    let n = q.getModuleCount(),
      quiet = o.margin,
      total = n + 2 * quiet,
      scale = o.size / total;
    inner =
      '<rect width="' +
      o.size +
      '" height="' +
      o.size +
      '" fill="' +
      o.bg +
      '"/><g fill="' +
      o.fg +
      '">';
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++)
        if (q.isDark(y, x))
          inner +=
            '<rect x="' +
            (x + quiet) * scale +
            '" y="' +
            (y + quiet) * scale +
            '" width="' +
            (scale + 0.01) +
            '" height="' +
            (scale + 0.01) +
            '"/>';
    inner += "</g>";
    if (o.logo) {
      let side = o.size * 0.16,
        pos = (o.size - side) / 2;
      inner +=
        '<rect x="' +
        (pos - o.size * 0.01) +
        '" y="' +
        (pos - o.size * 0.01) +
        '" width="' +
        (side + o.size * 0.02) +
        '" height="' +
        (side + o.size * 0.02) +
        '" rx="7" fill="#fff"/><image x="' +
        pos +
        '" y="' +
        pos +
        '" width="' +
        side +
        '" height="' +
        side +
        '" preserveAspectRatio="xMidYMid meet" href="' +
        o.logo +
        '"/>';
    }
  } else if (type === "code128") {
    if (!/^[\x20-\x7e]+$/.test(value))
      throw Error("Code 128 only supports printable ASCII");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    JsBarcode(svg, value, {
      format: "CODE128",
      width: 2,
      height: o.height,
      margin: o.margin * 3,
      lineColor: o.fg,
      background: o.bg,
      displayValue: false,
    });
    const w = Number(svg.getAttribute("width")) || o.size,
      h = Number(svg.getAttribute("height")) || o.height;
    inner =
      '<svg x="0" y="0" width="' +
      o.size +
      '" height="' +
      o.height +
      '" viewBox="0 0 ' +
      w +
      " " +
      h +
      '" preserveAspectRatio="xMidYMid meet">' +
      svg.innerHTML +
      "</svg>";
  } else throw Error("Unsupported type");
  const width = o.size;
  const layout = type === "qr" ? o.layout : "classic";
  const codeHeight = type === "qr" ? width : o.height;
  const text = o.label
    ? (label || (value.startsWith("WIFI:") ? "Wi-Fi" : value)).slice(0, 90)
    : "";
  const strip = text ? Math.round(width * 0.16) : 0;
  const height = codeHeight + strip;
  const top = layout === "top";
  const banner = layout === "banner";
  const ticket = layout === "ticket";
  const y = top ? 0 : codeHeight;
  const accent = banner ? o.fg : ticket ? "#ffda62" : o.bg;
  const ink = banner ? o.bg : ticket ? "#282321" : o.fg;
  const measure = document.createElement("canvas").getContext("2d");
  measure.font = "bold 100px " + o.font;
  const fontSize = Math.min(
    width * 0.075,
    (width * 88) / Math.max(1, measure.measureText(text).width),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="${o.bg}"/>
    <g transform="translate(0 ${top ? strip : 0})">${inner}</g>
    ${
      text
        ? `<rect y="${y}" width="${width}" height="${strip}" fill="${accent}"/>
    ${ticket ? `<path d="M0 ${y}H${width}" stroke="#282321" stroke-width="${width * 0.006}" stroke-dasharray="${width * 0.028} ${width * 0.018}"/>` : ""}
    <text x="50%" y="${y + strip / 2 + fontSize * 0.34}" font-family="${esc(o.font)}" font-weight="bold" font-size="${fontSize}" text-anchor="middle" fill="${ink}">${esc(text)}</text>`
        : ""
    }
  </svg>`;
}
function status(s) {
  $("status").textContent = s;
}
function csvRows(t) {
  const rows = [];
  let row = [],
    field = "",
    quoted = false;
  t = t.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    let c = t[i];
    if (quoted) {
      if (c === '"' && t[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  row.push(field);
  if (row.some((x) => x.trim())) rows.push(row);
  if (
    rows.length &&
    ["value", "content", "text", "url"].includes(
      rows[0][0].trim().toLowerCase(),
    )
  )
    rows.shift();
  return rows.map((r) => ({
    value: r[0] || "",
    label: r[1] || "",
    type: (r[2] || "").toLowerCase().trim(),
  }));
}
function bulkRows() {
  return (
    imported ||
    $("lines")
      .value.split(/\r?\n/)
      .filter((s) => s.trim())
      .map((value) => ({ value: value.trim(), label: "", type: "" }))
  );
}
function render() {
  status("");
  let o = opts();
  $("caption").placeholder = window.JL_WIFI_MODE === "wifi" ? "Wi-Fi" : "Sample code";
  const barcode = o.type === "code128" && window.JL_WIFI_MODE !== "wifi";
  $("layouts").hidden = $("photo").hidden = barcode;
  $("choosePhoto").textContent = o.logo ? "Change photo" : "Add photo";
  $("removePhoto").hidden = !o.logo;
  $("sample").hidden = true;
  singleSvg = "";
  if ($("printOptions").open)
    document.dispatchEvent(new Event("jl:sheet-open"));
  if (mode === "single" && window.JL_WIFI_MODE === "wifi" && window.JLWiFi) {
    o.type = "qr";
    o.ecc = "H";
    o.logo ||= window.JLWiFi.logo;
  }
  if (mode === "single") {
    try {
      if (window.JL_WIFI_MODE === "wifi" && window.JLWiFi)
        $("payload").value = window.JLWiFi.payload();
      if (!$("payload").value) {
        $("preview").innerHTML = makeSvg(
          $("payload").placeholder,
          $("caption").value || $("caption").placeholder,
          o.type,
          o,
        );
        $("sample").hidden = false;
        return;
      }
      singleSvg = makeSvg($("payload").value, $("caption").value, o.type, o);
      $("preview").innerHTML = singleSvg;
    } catch (e) {
      singleSvg = "";
      $("preview").textContent = e.message;
      status(e.message);
    } finally {
      $("png").disabled = $("svg").disabled = !singleSvg;
    }
  } else {
    items = [];
    $("bulkPreview").innerHTML = "";
    let invalid = [];
    for (const [i, r] of bulkRows().entries()) {
      try {
        let type = r.type || (r.wifi ? "qr" : o.type),
          svg = makeSvg(r.value, r.label, type, {
            ...o,
            logo: o.logo || (r.wifi ? window.JLWiFi?.logo : null),
          });
        items.push({ ...r, type, svg, index: i + 1 });
        if (items.length <= 30) {
          let div = document.createElement("div");
          div.innerHTML =
            svg +
            "<small>" +
            esc(type.toUpperCase()) +
            "  |  " +
            esc(r.label || r.value) +
            "</small>";
          $("bulkPreview").appendChild(div);
        }
      } catch (e) {
        invalid.push("Row " + (i + 1) + ": " + e.message);
      }
    }
    $("stats").textContent =
      items.length + " codes ready · " + invalid.length + " invalid";
    status(invalid.slice(0, 5).join("\n"));
  }
}
function save(blob, name) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function svgBlob(s) {
  return new Blob([s], { type: "image/svg+xml;charset=utf-8" });
}
async function pngBlob(s) {
  return new Promise((resolve, reject) => {
    const u = URL.createObjectURL(svgBlob(s)),
      im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      c.getContext("2d").drawImage(im, 0, 0);
      URL.revokeObjectURL(u);
      c.toBlob(
        (b) => (b ? resolve(b) : reject(Error("PNG conversion failed"))),
        "image/png",
      );
    };
    im.onerror = () => {
      URL.revokeObjectURL(u);
      reject(Error("Could not render PNG"));
    };
    im.src = u;
  });
}
function csvEscape(s) {
  s = String(s);
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
async function exportZip(ext) {
  if (!items.length) return;
  let zip = new JSZip(),
    manifest = ["index,value,label,type,file"];
  try {
    for (let i = 0; i < items.length; i++) {
      let r = items[i],
        name = "code-" + String(r.index).padStart(4, "0") + "." + ext;
      zip.file(name, ext === "svg" ? svgBlob(r.svg) : await pngBlob(r.svg));
      manifest.push(
        [r.index, r.value, r.label, r.type, name].map(csvEscape).join(","),
      );
      if (i % 10 === 0) {
        status("Generating " + (i + 1) + " / " + items.length);
        await new Promise((done) => setTimeout(done, 0));
      }
    }
    zip.file("manifest.csv", "\uFEFF" + manifest.join("\r\n"));
    save(
      await zip.generateAsync({ type: "blob", compression: "DEFLATE" }),
      "code-studio-bulk-" + ext + ".zip",
    );
    status("Export completed: " + items.length + " images");
  } catch (e) {
    status("Export failed: " + e.message);
  }
}
function tab(to) {
  mode = to;
  $("singleInputs").classList.toggle("hide", to === "bulk");
  $("singleResult").classList.toggle("hide", to === "bulk");
  $("bulkInputs").classList.toggle("hide", to !== "bulk");
  $("bulkResult").classList.toggle("hide", to !== "bulk");
  $("singleTab").classList.toggle("alt", to === "bulk");
  $("bulkTab").classList.toggle("alt", to !== "bulk");
  render();
}
$("singleTab").onclick = () => tab("single");
$("bulkTab").onclick = () => tab("bulk");
$("generate").onclick = () => {
  render();
  if (!$("sample").hidden) {
    $("payload").focus();
    status("Enter text or a URL to create your code.");
  }
};
for (const input of document.querySelectorAll("#layouts input")) {
  const thumb = document.createElement("div");
  thumb.setAttribute("aria-hidden", "true");
  thumb.innerHTML = makeSvg("JL", "Sample", "qr", {
    ...opts(),
    size: 120,
    layout: input.value,
  });
  input.after(thumb);
  input.onchange = render;
}
$("font").onchange = render;
$("payload").oninput = $("caption").oninput = render;
[
  "type",
  "size",
  "height",
  "fg",
  "bg",
  "margin",
  "ecc",
  "showLabel",
  "payload",
  "caption",
  "lines",
].forEach((id) =>
  $(id).addEventListener("change", () => {
    if (id === "lines") imported = null;
    render();
  }),
);
$("csv").onchange = async (e) => {
  let file = e.target.files[0];
  if (!file) return;
  imported = csvRows(await file.text());
  $("lines").value = "";
  render();
};
$("svg").onclick = () => {
  if (singleSvg) save(svgBlob(singleSvg), "code-studio.svg");
};
$("png").onclick = async () => {
  if (singleSvg)
    try {
      save(await pngBlob(singleSvg), "code-studio.png");
    } catch (e) {
      status(e.message);
    }
};
$("zipPng").onclick = () => exportZip("png");
$("zipSvg").onclick = () => exportZip("svg");
if (window.qrcode && window.JsBarcode && window.JSZip) render();
else
  status(
    "Required code libraries could not load. Check internet connectivity.",
  );

// Downsample photos before embedding them into each SVG and print sheet.
$("choosePhoto").onclick = () => $("logoFile").click();
function setPhoto(data) {
  $("logoFile").value = "";
  window.JL_QR_LOGO = data;
}
$("removePhoto").onclick = () => {
  setPhoto(null);
  render();
};
$("logoFile").onchange = async () => {
  const file = $("logoFile").files[0];
  if (!file) return;
  try {
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type))
      throw Error();
    const image = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    const side = Math.min(image.width, image.height);
    canvas.width = canvas.height = Math.min(side, 320);
    canvas
      .getContext("2d")
      .drawImage(
        image,
        (image.width - side) / 2,
        (image.height - side) / 2,
        side,
        side,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    image.close();
    if ($("logoFile").files[0] !== file) return;
    setPhoto(canvas.toDataURL());
    render();
    status("High error correction enabled. Test scanning before printing.");
  } catch {
    status("Choose a valid PNG, JPEG or WebP image.");
  }
};
