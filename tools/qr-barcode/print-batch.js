/* QR/barcode collection with save, edit, create and delete. */
(() => {
  "use strict";
  const gallery = document.getElementById("jlCodeGallery"),
    info = document.getElementById("jlCodeMessage");
  let saved = [],
    active = -1;
  function capture() {
    render();
    if (!singleSvg) throw Error("Generate a valid code before saving");
    const o = opts();
    return {
      value: document.getElementById("payload").value,
      label: document.getElementById("caption").value,
      type: window.JL_WIFI_MODE === "wifi" ? "qr" : o.type,
      options: { ...o, ecc: window.JL_WIFI_MODE === "wifi" ? "H" : o.ecc },
    };
  }
  function svgFor(record) {
    return makeSvg(record.value, record.label, record.type, record.options);
  }
  function draw() {
    $("previewIndex").textContent = (active < 0 ? saved.length : active) + 1;
    $("savedCount").textContent = saved.length;
    $("jlUpdateCode").disabled = active < 0;
    gallery.replaceChildren();
    if ($("printOptions").open)
      document.dispatchEvent(new Event("jl:sheet-open"));
    saved.forEach((r, i) => {
      const card = document.createElement("div");
      card.className = "jl-gallery-card" + (i === active ? " active" : "");
      const open = document.createElement("button");
      open.type = "button";
      open.className = "jl-gallery-open";
      const preview = document.createElement("div");
      preview.className = "jl-gallery-preview";
      try {
        preview.innerHTML = svgFor(r);
      } catch (e) {
        preview.textContent = "Invalid code";
      }
      const label = document.createElement("span");
      label.className = "jl-gallery-name";
      label.textContent = (
        r.type.toUpperCase() +
        "  |  " +
        (r.label || (r.value.startsWith("WIFI:") ? "Wi-Fi" : r.value))
      ).slice(0, 55);
      const index = document.createElement("span");
      index.className = "code-index";
      index.textContent = String(i + 1);
      open.append(index, preview, label);
      open.onclick = () => {
        active = i;
        document.getElementById("singleTab").click();
        document.getElementById("payload").value = r.value;
        document.getElementById("caption").value = r.label;
        document.getElementById("type").value = r.type;
        setPhoto(r.options.logo);
        document.querySelector(
          '#layouts input[value="' + r.options.layout + '"]',
        ).checked = true;
        for (const key of [
          "size",
          "height",
          "fg",
          "bg",
          "margin",
          "ecc",
          "font",
        ])
          document.getElementById(key).value = r.options[key];
        document.getElementById("showLabel").checked = r.options.label;
        if (!window.JLWiFi?.restore(r.value)) {
          window.JL_WIFI_MODE = "text";
          document.getElementById("qrMode").value = "text";
          document.getElementById("wifiFields").hidden = true;
          document.getElementById("normalPayload").hidden = false;
          render();
        }
        draw();
        info.textContent =
          "Editing selected item; click Update selected to save.";
      };
      const del = document.createElement("button");
      del.type = "button";
      del.className = "jl-gallery-delete";
      del.textContent = "×";
      del.title = "Delete code";
      del.setAttribute("aria-label", "Delete " + (r.label || (r.value.startsWith("WIFI:") ? "Wi-Fi" : r.value)));
      del.onclick = () => {
        saved.splice(i, 1);
        if (active === i) active = -1;
        else if (active > i) active--;
        draw();
      };
      card.append(open, del);
      gallery.append(card);
    });
    info.textContent = saved.length ? "Select a code to edit it." : "Choose Save current to add your first code.";
  }
  document.getElementById("jlSaveCode").onclick = () => {
    try {
      saved.push(capture());
    } catch (e) {
      info.textContent = e.message;
      return;
    }
    active = saved.length - 1;
    draw();
    gallery.lastElementChild?.scrollIntoView({
      block: "nearest",
      inline: "end",
      behavior: "smooth",
    });
  };
  document.getElementById("jlNewCode").onclick = () => {
    active = -1;
    document.getElementById("singleTab").click();
    document.getElementById("payload").value = "";
    document.getElementById("caption").value = "";
    $("type").value = "qr";
    $("payload").focus();
    setPhoto(null);
    window.JL_WIFI_MODE = "text";
    document.getElementById("qrMode").value = "text";
    document.getElementById("wifiFields").hidden = true;
    document.getElementById("normalPayload").hidden = false;
    render();
    draw();
  };
  document.getElementById("jlUpdateCode").onclick = () => {
    if (active < 0) return (info.textContent = "Select a saved item first");
    try {
      saved[active] = capture();
    } catch (e) {
      info.textContent = e.message;
      return;
    }
    draw();
  };
  JLPrintSheet.init(() => {
    const arr = saved.map((r) => ({ svg: svgFor(r) }));
    if (mode === "bulk" && items.length)
      arr.push(...items.map((i) => ({ svg: i.svg })));
    if (!arr.length && singleSvg) arr.push({ svg: singleSvg });
    return arr;
  });
  draw();
})();
