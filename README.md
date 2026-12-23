# JL Toolkit

[Open the toolkit](https://eternalleett.github.io/personal-tools-hub/) · [Agent handoff](agent.md) · [Architecture](ARCHITECTURE.md)

Nine browser utilities for everyday tasks. Choose **EN** or **繁中** in the header. English is the default. The language, colors and theme persist in the current browser.

## Hong Kong tools

### [Transit ETA](tools/transit/)

Choose KMB / Long Win, Citybus, green minibus, MTR or Light Rail. Search by route number, line code or station, then select a direction and boarding stop. Enter your walking time and save a name like **Home → Work**. Save the reverse journey separately.

The tool skips departures you cannot reach on foot. With an arrival 11 minutes away and a five-minute walk it shows **Leave in 6 min**. Times are estimates in Hong Kong time. Add a buffer for crossings or platform access. Saved trips refresh once a minute while the page is visible. Red minibuses and trams are outside coverage.

Route and stop search uses the [HK Bus Crawling](https://github.com/hkbus/hk-bus-crawling) catalogue. Live queries send route or stop identifiers to [KMB](https://data.etabus.gov.hk/), [the Transport Department’s GMB service](https://data.etagmb.gov.hk/) or [DATA.GOV.HK](https://rt.data.gov.hk/) for Citybus and rail. Internet access and operator availability affect results. Trip names and walking times stay in local storage.

### [HK Holidays](tools/holidays/)

Choose a year and leave budget to see up to five equally long breaks within that year. Uncheck **From today only** to compare the entire current year. Export the year's holidays or a plan's requested leave as all-day ICS events. The next holiday and workday offset always use today's Hong Kong date.

Workdays are Monday–Friday excluding selected holidays. Date ranges include both endpoints. An offset of zero returns today and positive offsets start counting tomorrow. The bundled [1823 calendar](https://www.1823.gov.hk/en/public-holidays) covers **2025–2027**. Statutory mode estimates observed days assuming Sunday rest and Christmas Day in lieu of winter solstice. Check substitute days with your employer and the [Labour Department](https://www.labour.gov.hk/eng/news/latest_holidays2026.htm).

### [Split Bill](tools/split/)

Enter 2–14 unique names separated by commas. For each item enter the pre-service HKD amount, payer and people sharing it. Set the service percentage to zero if already included. Each item is rounded after service to the nearest cent, ten cents or dollar. Leftover units rotate among participants so the total balances exactly.

Copy the minimum-transfer settlement for WhatsApp. This tool does not initiate payments. Verify the recipient and amount in your banking app. Bill details are cleared on reload.

## File and design tools

| Tool | Use |
| --- | --- |
| [QR & Barcode](tools/qr-barcode/) | Create QR, Wi-Fi and Code 128 symbols and print sheets |
| [PDF Toolkit](tools/pdf-toolkit/) | Merge, reorder, split, watermark or convert documents |
| [Image Toolkit](tools/image-toolkit/) | Resize, compress and change formats |
| [File to Markdown](tools/file-to-markdown/) | Extract Markdown from documents and images |
| [Label Designer](tools/label-designer/) | Design labels, import layouts and print batches |
| [CSV to vCard](tools/csv-vcard/) | Map and edit contacts, then export VCF or CSV |

Files are processed in the browser. Some libraries and OCR assets load from external services. Browser dialogs, imported content and some runtime diagnostics may retain their original language.

## Run locally

From the repository root, run the following commands with Python 3 and Node.js 22.13+ or 24.

```sh
node --test tests/*.cjs tests/*.mjs
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/). GitHub Pages serves the repository root without a build step. Use HTTP locally so ES modules load. Clipboard access requires localhost or HTTPS.
