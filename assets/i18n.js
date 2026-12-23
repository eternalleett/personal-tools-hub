window.JL = (() => {
  const dictionary = {
    "JL Toolkit — Browser utilities": "JL Toolkit — 瀏覽器工具",
    "Pick a": "選擇",
    "tool!": "工具！",
    "QR & Barcode": "二維碼及條碼",
    "Create QR codes and barcodes.": "建立二維碼及條碼。",
    "PDF Toolkit": "PDF 工具",
    "Merge, split and reorder pages.": "合併、分割及重排頁面。",
    "Image Toolkit": "圖片工具",
    "Resize, compress and convert images.": "調整大小、壓縮及轉換圖片。",
    "File to Markdown": "檔案轉 Markdown",
    "Turn documents into Markdown.": "將文件轉為 Markdown。",
    "Label Designer": "標籤設計",
    "Design and print custom labels.": "設計及列印自訂標籤。",
    "CSV to vCard": "CSV 轉 vCard",
    "Turn spreadsheet rows into contacts.": "將試算表資料轉為聯絡人。",
    "Files stay on your device. Some tools need internet access to load.":
      "檔案留在你的裝置上，部分工具需要網絡。",
    "All tools": "所有工具",
    "Import & mapping": "匯入及欄位配對",
    "CSV template": "CSV 範本",
    "Example CSV": "CSV 範例",
    "Choose CSV file": "選擇 CSV 檔案",
    "First name": "名字",
    "Last name": "姓氏",
    "Full name": "全名",
    Phone: "電話",
    Email: "電郵",
    Company: "公司",
    "Job title": "職位",
    Notes: "備註",
    "Export contacts (.vcf)": "匯出聯絡人 (.vcf)",
    "Output is vCard 3.0 with UTF-8 names. Open the .vcf file on iPhone via Files, Mail, or another compatible app to import contacts.":
      "以 vCard 3.0 和 UTF-8 匯出。在 iPhone 上以「檔案」、郵件或相容程式開啟 .vcf 匯入。",
    Contacts: "聯絡人",
    "Click any contact field to edit it. Changes are included in the vCard export.":
      "按欄位編輯，變更將包含在匯出的 vCard。",
    "+ Add contact": "+ 新增聯絡人",
    "Download edited CSV": "下載已編輯的 CSV",
    "No CSV loaded.": "尚未載入 CSV。",
    "Preview page": "預覽頁面",
    "Rows per page": "每頁行數",
    "Import files": "匯入檔案",
    "Drop files here or browse": "拖放檔案或按此瀏覽",
    "Multiple files supported": "支援多個檔案",
    "PDF · DOCX · XLS/XLSX · CSV/TSV · HTML · TXT · PPTX · JSON/XML · PNG/JPG/WEBP and more":
      "PDF、DOCX、XLS/XLSX、CSV/TSV、HTML、TXT、PPTX、JSON/XML、PNG/JPG/WEBP 等",
    "Include source metadata": "包含來源資料",
    "Include PDF page headings": "包含 PDF 頁碼標題",
    "OCR scanned PDFs and images": "辨識掃描 PDF 及圖片文字",
    "Convert all": "全部轉換",
    "Download all (.zip)": "下載全部 (.zip)",
    "Combined .md": "合併 .md",
    Clear: "清除",
    "No files selected.": "尚未選擇檔案。",
    "Files stay on your device; conversion libraries load from public CDNs. Images use text recognition, not visual descriptions. Legacy .doc/.ppt and password-protected files are not supported.":
      "檔案留在本機，轉換程式從公開 CDN 載入。圖片只會辨識文字。舊版 .doc/.ppt 及加密檔案不受支援。",
    "Imported documents": "已匯入文件",
    "Each imported file appears immediately with its own progress bar, preview and download controls.":
      "每個檔案都有獨立進度、預覽及下載功能。",
    "Markdown preview": "Markdown 預覽",
    "Select a converted file to preview.": "選擇已轉換檔案以預覽。",
    "Download selected .md": "下載選取的 .md",
    "Copy Markdown": "複製 Markdown",
    "Import images": "匯入圖片",
    "Choose image files": "選擇圖片",
    "No files selected": "尚未選擇檔案",
    "Output format": "輸出格式",
    "AVIF (browser-dependent)": "AVIF（視乎瀏覽器）",
    "SVG (embedded raster)": "SVG（嵌入點陣圖）",
    "Max width (px)": "最大寬度 (px)",
    "Max height (px)": "最大高度 (px)",
    Quality: "品質",
    "Set a dimension to 0 to keep it unrestricted. Quality applies to JPEG, WebP and AVIF.":
      "設為 0 即不限尺寸。品質適用於 JPEG、WebP 和 AVIF。",
    "Convert and Preview": "轉換及預覽",
    "Download results": "下載結果",
    "Format notes": "格式說明",
    "Formats supported for import vary by browser. Unsupported HEIC/TIFF/SVG decoding reports an error. SVG export embeds the raster image and does not vectorize it. Animation is not preserved. GIF output is not available in this version.":
      "匯入支援視乎瀏覽器，無法解碼 HEIC/TIFF/SVG 時會顯示錯誤。SVG 只嵌入點陣圖，不會向量化。不保留動畫，亦不支援 GIF 輸出。",
    "Before & after": "轉換前後",
    "Import files and click Convert and Preview.":
      "匯入檔案後按「轉換及預覽」。",
    Editor: "編輯器",
    "Print sheets": "列印排版",
    "Label & elements": "標籤及元素",
    "Popular label sizes": "常用標籤尺寸",
    "Custom size": "自訂尺寸",
    "Layout name": "版面名稱",
    "Width (mm)": "寬度 (mm)",
    "Height (mm)": "高度 (mm)",
    "+ Text": "+ 文字",
    "+ QR": "+ 二維碼",
    "+ Barcode": "+ 條碼",
    Elements: "元素",
    "↶ Undo": "↶ 復原",
    "↷ Redo": "↷ 重做",
    "Bring forward": "上移一層",
    "Send backward": "下移一層",
    Delete: "刪除",
    "Import PDF": "匯入 PDF",
    "Import PDF as editable label": "匯入 PDF 為可編輯標籤",
    "PDF page": "PDF 頁面",
    "Page 1": "第 1 頁",
    "Keep PDF visual as an image layer": "保留 PDF 圖像圖層",
    "Convert PDF to label": "PDF 轉標籤",
    "Text becomes editable. The original page can be kept as an image layer for visual reference. Complex graphics are not reconstructed as editable shapes.":
      "文字可編輯，原頁面可保留作參考圖層。複雜圖像無法還原成可編輯形狀。",
    "Layout files & presets": "版面檔案及範本",
    "Export layout JSON": "匯出版面 JSON",
    "Import layout JSON": "匯入版面 JSON",
    "Load attached PDF sample": "載入 PDF 範例",
    "New blank label": "新增空白標籤",
    "JSON keeps dimensions, content, styles, position, and item ordering. Imported layouts remain editable.":
      "JSON 保留尺寸、內容、樣式、位置及排列次序。匯入後仍可編輯。",
    "Live label canvas": "即時標籤畫布",
    "↻ Refresh canvas": "↻ 更新畫布",
    Print: "列印",
    "Export SVG": "匯出 SVG",
    "Export PNG (300 dpi)": "匯出 PNG (300 dpi)",
    "Printer simulation": "打印機模擬",
    "Simulate thermal output": "模擬熱感列印",
    "Download simulation PNG": "下載模擬 PNG",
    "Batch print layout": "批量列印排版",
    "Preview a complete sheet before downloading a PDF.":
      "下載 PDF 前預覽整張紙。",
    "Paper size": "紙張大小",
    "US Letter": "美式信紙",
    Custom: "自訂",
    "Margins (mm)": "邊距 (mm)",
    Columns: "欄數",
    Rows: "行數",
    "Preview print sheets": "預覽列印排版",
    "Export PDF": "匯出 PDF",
    "Print uses the browser print dialog. Silent USB printing requires a separate local print service. Scan output barcodes before production use.":
      "透過瀏覽器列印。靜默 USB 列印需要本機服務。正式使用前請先掃描測試。",
    "Selected element": "已選元素",
    "Choose an element from the canvas or list.": "從畫布或清單選擇元素。",
    "Element type": "元素類型",
    "Text / encoded value": "文字或編碼值",
    "Foreground color": "前景色",
    "Copy text style": "複製文字樣式",
    "Paste text style": "貼上文字樣式",
    "Font size (mm)": "字體大小 (mm)",
    "Font type": "字體",
    "Sans serif": "無襯線",
    Serif: "襯線",
    Monospace: "等寬",
    Bold: "粗體",
    Italic: "斜體",
    "Text alignment": "文字對齊",
    Left: "靠左",
    Center: "置中",
    Right: "靠右",
    Rotation: "旋轉",
    "Tap and drag on the canvas. Arrow keys move the selected item 0.5 mm, or 2 mm with Shift.":
      "在畫布上拖動。方向鍵移動 0.5 mm，按住 Shift 移動 2 mm。",
    "Refresh current label preview": "更新標籤預覽",
    "Multi-step workspace": "多步工作區",
    "One-step converters": "單步轉換",
    "Edit pages": "編輯頁面",
    "PDF files": "PDF 檔案",
    "Open PDFs": "開啟 PDF",
    "Append PDFs": "追加 PDF",
    Undo: "復原",
    Redo: "重做",
    "No working document loaded.": "尚未載入文件。",
    "Page range (blank for all)": "頁面範圍（留空選全部）",
    Rotate: "旋轉",
    "90° clockwise": "順時針 90°",
    "270° clockwise": "順時針 270°",
    "Delete pages": "刪除頁面",
    "Keep pages": "保留頁面",
    Watermark: "浮水印",
    Text: "文字",
    Opacity: "不透明度",
    "Size (pt)": "大小 (pt)",
    "Apply watermark": "套用浮水印",
    "Download final PDF": "下載最終 PDF",
    "Page order": "頁面順序",
    "Drag pages or use the arrows to reorder them.":
      "拖動頁面或用箭嘴重新排序。",
    Preview: "預覽",
    "No document.": "沒有文件。",
    Configure: "設定",
    Operation: "操作",
    "Convert to PDF (Word/Excel/PPT/HTML/images)":
      "轉為 PDF（Word、Excel、PPT、HTML、圖片）",
    "PDF to Markdown (AI-readable text)": "PDF 轉 Markdown（AI 可讀文字）",
    "Merge PDFs": "合併 PDF",
    "Extract PDF pages": "擷取 PDF 頁面",
    "Reorder PDF pages": "重排 PDF 頁面",
    "Rotate PDF pages": "旋轉 PDF 頁面",
    "Split PDF into page files (ZIP)": "分割 PDF 為單頁檔案 (ZIP)",
    "Add text watermark": "加入文字浮水印",
    "Import file(s)": "匯入檔案",
    "Pages (extract/reorder; e.g. 1,3,5-7)": "頁面（擷取或重排，例如 1,3,5-7）",
    "Visual page organizer": "視覺頁面管理",
    "Select Merge or Reorder, then click Load pages. Drag thumbnails to arrange output pages.":
      "選擇合併或重排，再載入頁面並拖動縮圖排序。",
    "Load pages for dragging": "載入頁面以拖動",
    "Reset order": "重設順序",
    "Watermark settings": "浮水印設定",
    "Watermark text": "浮水印文字",
    "Font size (pt)": "字體大小 (pt)",
    "Rotation (degrees)": "旋轉角度",
    Color: "顏色",
    Placement: "位置",
    "Top center": "上方置中",
    "Bottom center": "下方置中",
    "Top left": "左上",
    "Bottom right": "右下",
    "Add page headings to Markdown": "在 Markdown 加入頁碼標題",
    "Supported Office inputs: DOCX, XLSX, PPTX (not legacy DOC/XLS/PPT). Office conversion is simplified: complex formatting, charts, notes, images, animations and slide positioning may be lost. Text-only PDF extraction does not perform OCR.":
      "支援 DOCX、XLSX、PPTX，不支援舊版 DOC、XLS、PPT。轉換可能遺失複雜格式、圖表、備註、圖片、動畫及投影片定位。PDF 文字擷取不含 OCR。",
    "Convert / Process": "轉換或處理",
    "Download output": "下載結果",
    "Output preview": "輸出預覽",
    "No output yet.": "尚無輸出。",
    "Select files and process to preview the output.": "選擇並處理檔案以預覽。",
    "PDF editor mode": "PDF 編輯模式",
    "Blank = all pages": "留空選全部頁面",
    "Single code": "單一條碼",
    "Bulk codes": "批量條碼",
    "Code type": "條碼類型",
    "QR Code": "二維碼",
    "QR content": "二維碼內容",
    "Text / URL": "文字或網址",
    "Wi-Fi join": "加入 Wi-Fi",
    "Wi-Fi network name (SSID)": "Wi-Fi 網絡名稱 (SSID)",
    "Wi-Fi password": "Wi-Fi 密碼",
    "Show password": "顯示密碼",
    Security: "保安類型",
    "WPA / WPA2 / WPA3 Personal": "WPA / WPA2 / WPA3 個人版",
    "Open (no password)": "開放（無密碼）",
    "Hidden network": "隱藏網絡",
    "Scanning devices can offer to join this network. Share the QR only with people allowed to access the Wi-Fi.":
      "掃描後可加入網絡。只與獲授權人士分享二維碼。",
    "Text or URL": "文字或網址",
    Label: "標籤",
    "One value per line": "每行一個值",
    "Bulk Wi-Fi CSV (ssid,password,security,hidden,label)":
      "批量 Wi-Fi CSV (ssid,password,security,hidden,label)",
    "Or import CSV (value,label,type)": "或匯入 CSV (value,label,type)",
    "CSV can specify qr or code128 per row. Import replaces the line list.":
      "每行可指定 qr 或 code128，匯入會取代清單。",
    "QR layout": "二維碼版面",
    Classic: "經典",
    "Top label": "頂部標籤",
    Banner: "橫幅",
    Ticket: "票券",
    "Label font": "標籤字體",
    Handwriting: "手寫",
    "Center image": "中央圖片",
    "Add photo": "加入相片",
    "Style & size": "樣式及尺寸",
    "Size (px)": "大小 (px)",
    "Barcode height (px)": "條碼高度 (px)",
    Foreground: "前景",
    Background: "背景",
    "Quiet zone": "留白",
    Normal: "一般",
    Compact: "緊密",
    Wide: "寬闊",
    "QR error correction": "二維碼容錯等級",
    Low: "低",
    Medium: "中",
    Quartile: "較高",
    High: "高",
    "Include label in output": "輸出包含標籤",
    "Generate code": "產生條碼",
    "+ New QR code": "+ 新增二維碼",
    Example: "範例",
    "Download PNG": "下載 PNG",
    "Download SVG": "下載 SVG",
    "No codes yet": "尚無條碼",
    "Download PNG ZIP": "下載 PNG 壓縮檔",
    "Download SVG ZIP": "下載 SVG 壓縮檔",
    "Save current": "儲存目前條碼",
    "Update selected": "更新所選項目",
    "Print layout": "列印排版",
    "Printed width (mm)": "列印寬度 (mm)",
    "Width includes the quiet zone. Leave blank to fit each cell. Print the PDF at actual size.":
      "寬度包括留白。留空自動配合格子，請按實際大小列印 PDF。",
    "My codes": "我的條碼",
    "My Wi-Fi": "我的 Wi-Fi",
    "Sample code": "範例條碼",
    "Remove center image": "移除中央圖片",
    "Auto-fit": "自動配合",
    "Saved codes": "已儲存條碼",
    "CSV to vCard | JL Toolkit": "CSV 轉 vCard | JL Toolkit",
    "File to Markdown | JL Toolkit": "檔案轉 Markdown | JL Toolkit",
    "image toolkit | JL Toolkit": "圖片工具 | JL Toolkit",
    "label designer | JL Toolkit": "標籤設計 | JL Toolkit",
    "4 × 3 inches (101.6 × 76.2 mm)": "4 × 3 英吋 (101.6 × 76.2 mm)",
    "4 × 2 inches (101.6 × 50.8 mm)": "4 × 2 英吋 (101.6 × 50.8 mm)",
    "4 × 6 inches (101.6 × 152.4 mm)": "4 × 6 英吋 (101.6 × 152.4 mm)",
    "2 × 1 inches (50.8 × 25.4 mm)": "2 × 1 英吋 (50.8 × 25.4 mm)",
    "3 × 2 inches (76.2 × 50.8 mm)": "3 × 2 英吋 (76.2 × 50.8 mm)",
    "4 × 6 inches": "4 × 6 英吋",
    "4 × 3 inches": "4 × 3 英吋",
    "4 × 2 inches": "4 × 2 英吋",
    "pdf toolkit | JL Toolkit": "PDF 工具 | JL Toolkit",
    "QR & Barcode | JL Toolkit": "二維碼及條碼 | JL Toolkit",
    "Open navigation": "開啟選單",
    "Search tools…": "搜尋工具…",
    "Search JL Toolkit": "搜尋 JL Toolkit",
    "Toggle dark mode": "切換深色模式",
    "Customize theme colors": "自訂主題顏色",
    "Tool navigation": "工具選單",
    "✕ Close": "✕ 關閉",
    Tools: "工具",
    "No matching tools": "找不到工具",
    "Choose palette…": "選擇配色…",
    "Original blue": "原始藍",
    "Reference palette · natural teal": "自然青綠",
    Midnight: "午夜",
    "Soft lavender": "淡紫",
    "Color palette": "配色",
    "Dark mode": "深色模式",
    "Top bar": "頂部",
    Menu: "選單",
    "Main page": "主頁",
    Cards: "卡片",
    "Main text": "主要文字",
    "Secondary text": "次要文字",
    Borders: "邊框",
    Buttons: "按鈕",
    Links: "連結",
    "Website font": "網站字體",
    "System (default)": "系統（預設）",
    "Find a function": "搜尋功能",
    "Find a function…": "搜尋功能…",
    "Find a function on this page": "在本頁搜尋功能",
    "No matching function": "找不到功能",
    "QR & Barcode Generator": "二維碼及條碼產生器",
    "Blank contact template ready. Click a cell to edit or import your own CSV.":
      "空白範本已就緒，按儲存格編輯或匯入 CSV。",
    "Blank contact added. Edit the first row.":
      "已新增空白聯絡人，請編輯第一行。",
    "CSV imported": "已匯入 CSV",
    "Import a CSV first": "請先匯入 CSV",
    "Import files to see them listed here.": "匯入檔案後會在此列出。",
    "Copied Markdown": "已複製 Markdown",
    "Ready to convert": "可以開始轉換",
    "Select one or more images": "請選擇一張或以上圖片",
    "ZIP library unavailable": "無法載入 ZIP 程式",
    "Text (multiple lines supported)": "文字（可輸入多行）",
    "Encoded value": "編碼值",
    "Move page earlier": "向前移一頁",
    "Move page later": "向後移一頁",
    "Preview limited to first 12 pages.": "只預覽首 12 頁。",
    "ZIP containing split PDF pages": "包含分割 PDF 的壓縮檔",
    "Preview displays the first 8 pages; thumbnails show all pages.":
      "預覽首 8 頁，縮圖顯示所有頁面。",
    "Change photo": "更換相片",
    Remove: "移除",
    Download: "下載",
    Convert: "轉換",
    Ready: "就緒",
    Waiting: "等待中",
    Done: "完成",
    Failed: "失敗",
    Actions: "操作",
    Ignore: "忽略",
    Before: "轉換前",
    After: "轉換後",
    Refresh: "更新",
    Save: "儲存",
    "Add item": "新增項目",
    People: "參與者",
    "Paid by": "付款人",
    Item: "項目",
    "Amount (HKD)": "金額（港元）",
    "Split between": "分攤成員",
    "Service charge (%)": "服務費 (%)",
    Rounding: "四捨五入",
    Settlement: "結算",
    "Copy for WhatsApp": "複製至 WhatsApp",
    Operator: "營辦商",
    "Route or station": "路線或車站",
    "Route and direction": "路線及方向",
    Stop: "車站",
    "Preset name": "預設名稱",
    "Walk (minutes)": "步行時間（分鐘）",
    "My trips": "我的行程",
    "Save trip": "儲存行程",
    "Check ETA": "查詢到站時間",
    "KMB / LWB": "九巴／龍運",
    Citybus: "城巴",
    "Green minibus": "專線小巴",
    MTR: "港鐵",
    "Light Rail": "輕鐵",
    "Local favorites. No red minibuses or trams.":
      "收藏儲存在本機。不包括紅色小巴及電車。",
    Year: "年份",
    "Holiday type": "假期類別",
    "General holidays": "公眾假期",
    "Statutory holidays": "法定假期",
    "Leave budget (days)": "可請假日數",
    "Working days": "工作日",
    Start: "開始",
    End: "結束",
    "Workdays from today": "由今日起計工作日",
    "Longest breaks": "最長連假",
    "Export holidays (.ics)": "匯出假期 (.ics)",
    "Hong Kong time · Monday to Friday · Both dates included":
      "香港時間 · 星期一至五 · 包括首尾兩日",
    "Statutory mode assumes Sunday rest and Christmas Day instead of winter solstice. Check substitute days with your employer.":
      "法定假期以星期日休息及聖誕節取代冬節計算，請向僱主確認補假。",
    "Names separated by commas · up to 14": "以逗號分隔姓名，最多 14 人",
    "Verify the recipient and amount in your banking app before paying.":
      "付款前請在銀行應用程式核對收款人及金額。",
    "Route data from HK Bus Crawling. Live times from operators.":
      "路線資料來自 HK Bus Crawling，到站時間來自營辦商。",
    "Files stay on your device. Transit queries use online services.":
      "檔案留在你的裝置上。交通查詢使用網絡服務。",
    "Transit ETA": "交通到站時間",
    "Save trips and see when to leave.": "收藏行程，掌握出門時間。",
    "HK Holidays": "香港假期",
    "Plan leave and count workdays.": "規劃請假及計算工作日。",
    "Split Bill": "AA 夾錢",
    "Share expenses and settle up.": "分攤開支，計算轉帳。",
  };
  Object.assign(dictionary, {
    "Empty content": "內容為空",
    "Code 128 only supports printable ASCII":
      "Code 128 只支援可列印的 ASCII 字元",
    "PNG conversion failed": "PNG 轉換失敗",
    "CSV needs a header and at least one contact":
      "CSV 必須有標題及至少一位聯絡人",
    "Cannot decode image on this device": "裝置無法解碼圖片",
    "Cannot delete every page": "不可刪除所有頁面",
    "Enable OCR for images": "請啟用圖片文字辨識",
    "Enter watermark text": "請輸入浮水印文字",
    "File read failed": "讀取檔案失敗",
    "Invalid layout dimensions or elements": "版面尺寸或元素無效",
    "No nonempty contacts": "沒有有效聯絡人",
    "Select PDF files first": "請先選擇 PDF",
    "Select exactly one PDF": "請選擇一份 PDF",
    "Select files": "請選擇檔案",
    "Start a workspace first": "請先建立工作區",
    "Unsupported file type": "不支援此檔案類型",
    "Choose PDF files first.": "請先選擇 PDF 檔案。",
    "Only PDF files are supported in this workspace.": "工作區只支援 PDF。",
    "Hospital label example loaded. QR and barcode values are placeholders.":
      "已載入醫院標籤範例，二維碼和條碼只供示範。",
    "Select a text element and copy a text style first.":
      "請先選擇文字元素並複製樣式。",
    "Text style copied. Select another text element and paste style.":
      "已複製文字樣式。請選擇其他文字元素再貼上。",
    "Text style pasted.": "已貼上文字樣式。",
    "Choose a valid PNG, JPEG or WebP image.":
      "請選擇有效的 PNG、JPEG 或 WebP 圖片。",
    "Enter text or a URL to create your code.": "請輸入文字或網址。",
    "High error correction enabled. Test scanning before printing.":
      "已啟用高容錯。列印前請測試掃描。",
  });
  Object.assign(dictionary, {
    "— Not mapped —": "— 未配對 —",
    "First Name": "名字",
    "Last Name": "姓氏",
    "Full Name": "全名",
    "Job Title": "職位",
    Mobile: "手提電話",
    Action: "操作",
    "My labels": "我的標籤",
    "+ New label": "+ 新增標籤",
    "Saved labels": "已儲存標籤",
    "Choose Save current to add your first code.":
      "按「儲存目前條碼」加入首個條碼。",
    "Select a code to edit it.": "選擇要編輯的條碼。",
    "Editing selected item; click Update selected to save.":
      "正在編輯，請按「更新所選項目」儲存。",
    "Generate a valid code before saving": "請先產生有效條碼",
    "Invalid code": "無效條碼",
    "Delete code": "刪除條碼",
    "Select a saved item first": "請先選擇已儲存項目",
    "Add a code or label first": "請先加入條碼或標籤",
    "Enter a Wi-Fi name (SSID)": "請輸入 Wi-Fi 名稱 (SSID)",
    "Enter the Wi-Fi password": "請輸入 Wi-Fi 密碼",
    "Invalid print dimensions": "列印尺寸無效",
    "Label deleted": "已刪除標籤",
    "Margin is larger than paper": "邊距大於紙張",
    "Preparing PDF…": "正在準備 PDF…",
    "Preparing print preview…": "正在準備列印預覽…",
    "Saved changes": "已儲存變更",
    "Select a saved label first": "請先選擇已儲存標籤",
    "Nunito — rounded": "Nunito — 圓體",
    "Quicksand — soft rounded": "Quicksand — 柔和圓體",
    "Rubik — modern rounded": "Rubik — 現代圓體",
    "Atkinson — readable": "Atkinson — 易讀",
    "Loading routes…": "正在載入路線…",
    "Complete website color palette": "網站整體配色",
  });
  Object.assign(dictionary, {
    "From today only": "只計今日起的日期",
    "Holiday calendar": "假期日曆",
    "Plan your leave": "請假攻略",
    "Choose a trip": "選擇行程",
    "Routes unavailable. Tap Refresh to retry.": "未能載入路線，請按更新重試。",
  });
  const language = document.createElement("select");
  language.setAttribute("aria-label", "Language / 語言");
  language.add(new Option("EN", "en"));
  language.add(new Option("繁中", "zh"));
  try {
    if (localStorage.getItem("jl-language") === "zh") language.value = "zh";
  } catch {}
  const t = (en, zh) => (language.value === "zh" ? zh : en);
  function translate(s) {
    if (language.value === "en") return s;
    const key = s.replace(/\s+/g, " ");
    if (Object.hasOwn(dictionary, key)) return dictionary[key];
    if (s.endsWith(" | JL Toolkit"))
      return translate(s.slice(0, -13)) + " | JL Toolkit";
    return s
      .replace(
        /^(\d+) saved label\(s\) in this session$/,
        "本次已儲存 $1 個標籤",
      )
      .replace(/^UNSAVED LABEL — /, "未儲存標籤 — ")
      .replace(/^ACTIVE LABEL /, "使用中標籤 ")
      .replace(/^Loaded (.+) \((\d+) elements\)$/, "已載入 $1（$2 個元素）")
      .replace(/^Processed (\d+) \/ (\d+)$/, "已處理 $1 / $2")
      .replace(
        /^Exported (\d+) contacts in one .vcf file; skipped (\d+) empty rows\.$/,
        "已匯出 $1 位聯絡人，略過 $2 個空白行。",
      )
      .replace(/^Page (\d+)$/, "第 $1 頁")
      .replace(
        /^(\d+) contacts · previewing (\d+–\d+)/,
        "$1 位聯絡人 · 預覽 $2",
      )
      .replace(
        /^(\d+) file\(s\) · (\d+) converted · (\d+) failed/,
        "$1 個檔案 · $2 個已轉換 · $3 個失敗",
      )
      .replace(/^(\d+) converted; (\d+) failed/, "$1 個已轉換，$2 個失敗")
      .replace(/^Error: /, "錯誤：");
  }
  // Retain source labels across language changes without replacing controls or editing user data.
  const originals = new WeakMap();
  function localize(node) {
    if (node.nodeType !== 1 && node.nodeType !== 3) return;
    const el = node.nodeType === 3 ? node.parentElement : node;
    if (
      !el ||
      el.closest(
        "script,style,svg,textarea,[contenteditable],.name,[data-user],#fileInfo,.jl-gallery-name,#savedList",
      )
    )
      return;
    if (node.nodeType === 3) {
      const raw = node.data.trim();
      if (!raw) return;
      const old = originals.get(node);
      const source = old?.display === raw ? old.source : raw;
      const display = translate(source);
      if (display !== raw) {
        if (el.tagName === "OPTION" && !el.hasAttribute("value"))
          el.value = source;
        originals.set(node, { source, display });
        node.data = node.data.replace(raw, () => display);
      }
      return;
    }
    for (const attr of ["title", "placeholder", "aria-label"]) {
      const a = el.getAttributeNode(attr);
      if (!a) continue;
      if (!originals.has(a)) originals.set(a, a.value);
      a.value = translate(originals.get(a));
    }
    for (const child of el.childNodes) localize(child);
  }
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") localize(record.target);
      else for (const n of record.addedNodes) if (n.isConnected) localize(n);
    }
  });
  function apply() {
    document.documentElement.lang = t("en", "zh-Hant");
    localize(document.documentElement);
    window.dispatchEvent(new Event("jl-language"));
  }
  language.onchange = () => {
    try {
      localStorage.setItem("jl-language", language.value);
    } catch {}
    apply();
  };
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  apply();
  return { language, t, translate };
})();
