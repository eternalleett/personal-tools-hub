/* Search actions within the active toolkit, independent of the global tool finder. */
(() => {
  "use strict";
  const main =
    document.querySelector("main") || document.querySelector(".layout");
  if (!main) return;
  const toolbar = document.createElement("div");
  toolbar.className = "jl-function-finder";
  const label = document.createElement("label");
  label.textContent = "Find a function";
  const input = document.createElement("input");
  input.placeholder = "Find a function…";
  input.setAttribute("aria-label", "Find a function on this page");
  const result = document.createElement("div");
  result.className = "jl-function-matches";
  toolbar.append(label, input, result);
  const host =
    document.querySelector(".page") || document.querySelector(".wrap") || main;
  const heading = host.querySelector("h1");
  if (heading) heading.after(toolbar);
  else host.prepend(toolbar);
  function controls() {
    return [
      ...document.querySelectorAll(
        "button,select,input:not([type=hidden]),textarea",
      ),
    ]
      .filter(
        (e) =>
          !e.closest(
            ".jl-bar,.jl-menu,.jl-theme-popover,.jl-function-finder",
          ) && e.id,
      )
      .map((e) => {
        let lab =
          document.querySelector('label[for="' + e.id + '"]') ||
          e.closest("label");
        let caption =
          (lab?.firstChild?.textContent || "").trim().slice(0, 75) ||
          e.textContent?.trim() ||
          e.getAttribute("aria-label") ||
          e.id;
        return { e, caption };
      });
  }
  input.oninput = () => {
    result.replaceChildren();
    const matches = controls();
    for (const h of matches) {
      h.localized = JL.translate(h.caption);
    }
    let q = input.value.toLowerCase().trim();
    if (!q) {
      result.hidden = true;
      return;
    }
    let hits = matches
      .filter((x) =>
        (x.localized + " " + x.caption + " " + x.e.id)
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 12);
    for (const h of hits) {
      let btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = h.localized;
      btn.onclick = () => {
        let tab = h.e.closest(".jl-sheet-tab") ? "sheets" : "editor";
        document
          .querySelector('.jl-view-tabs [data-view="' + tab + '"]')
          ?.click();
        for (
          let d = h.e.closest("details");
          d;
          d = d.parentElement.closest("details")
        )
          d.open = true;
        h.e.scrollIntoView({ behavior: "smooth", block: "center" });
        h.e.focus({ preventScroll: true });
        result.hidden = true;
      };
      result.append(btn);
    }
    if (!hits.length) result.textContent = "No matching function";
    result.hidden = false;
  };
  result.hidden = true;
  window.addEventListener("jl-language", () => {
    result.hidden = true;
    input.value = "";
  });
})();
