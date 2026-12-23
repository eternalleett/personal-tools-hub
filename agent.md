# JL Toolkit agent handoff

Start with [README.md](README.md) for product behavior. Check the current branch and working tree before editing. The site is static and lives under a GitHub Pages project path. Keep links relative and preserve existing tool URLs. There is no package install, server component or secret configuration.

## Where to work

- Homepage cards live in `index.html`. Register matching paths, names and bilingual keywords in `assets/jl-shell.js`. The shared shell injects navigation, search, appearance and the language picker.
- `assets/theme-init.js` runs in the head. Shared styles are in `jl-shell.css`, `cartoon.css`, `home.css` and `tool-page.css`. The Hong Kong pages also load `daily.css`. Reuse the illustrated groups in `friends.svg`, a page tint and the existing controls/canvas split.
- Load `assets/i18n.js` before the shell. Add static text to its English-to-Traditional-Chinese dictionary. Use explicit option values and stable control IDs. Mark user content with `data-user`. For generated text use `JL.t(en, zh)` and rerender on `jl-language` without resetting inputs. Test switching both ways. The function finder uses label text and control IDs.
- Each tool owns its markup and app.js. QR and labels share `assets/print-sheet.js` and have separate print-batch scripts. QR Wi-Fi encoding lives in wifi.js. Label PDF imports and presets have dedicated files. Preserve saved layout compatibility. PDF, image, Markdown and CSV conversion logic lives under each tool. Vendor dependencies are under `assets/vendor/` or loaded from CDNs.
- Browser keys include `jl-theme`, `jl-language` and `jl-trips-v1`. Avoid logging file contents, Wi-Fi credentials or trip names. Insert remote and user text with textContent.

## Data and calculation maintenance

- Transit loads `https://data.hkbus.app/routeFareList.min.json`. Its routeList and stopList supply operator-specific stop IDs, bounds and service types. Keep saved trip records self-contained so an unavailable catalogue does not block saved queries. Update endpoint construction and feed parsing in `tools/transit/eta.js`. Check inbound and outbound services, repeated stops, branches and offline states.
- To refresh holidays, pair vevent entries by dtstart[0] from [English](https://www.1823.gov.hk/common/ical/en.json) and [Chinese](https://www.1823.gov.hk/common/ical/tc.json). Strip the BOM. Store ordered ISO dates and both summaries in `tools/holidays/calendar.js`. Verify observed dates against the Labour Department before extending statutory rules in model.js, particularly when new statutory holidays take effect. Update year coverage, fixtures and README together. Keep date arithmetic in UTC after selecting the Hong Kong civil date.
- Split Bill uses integer cents and basis points. The subset algorithm in `tools/split/model.js` maximizes disjoint zero-sum groups for exact minimum transfers. Runtime grows exponentially. Reassess performance and bit masks before raising the 14-person cap. FPS QR remains deferred.

## Before opening a PR

Run `node --test tests/*.cjs tests/*.mjs` and `git diff --check`. Serve with `python3 -m http.server 8000`. Test desktop and narrow mobile widths, both themes, the menu, tool search and language persistence. Check a saved trip after reload, an unreachable ETA, a cross-year offset, ICS import, and a split with multiple payers and uneven shares. For legacy tools, check an export and verify that translating a page leaves entered values intact. Record any live feeds or devices you could not verify.
