/* ==========================================================================
   SnapTable Pro - Offline Web Edition
   100% Client-Side, Zero-Network, Zero-Dependency Table Extraction Engine
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_RECIPES_KEY = 'snaptable_pro_recipes_v1';
  const STORAGE_SEEDED_KEY = 'snaptable_pro_seeded_v1';
  const MAX_UNDO_STACK = 25;
  const INITIAL_RENDER_ROW_LIMIT = 500;

  /* ------------------------------------------------------------------------
     Built-in Offline Sample Datasets (RFC-2606 example.com URLs only)
     ------------------------------------------------------------------------ */
  const SAMPLES = {
    cardsPage1: `
      <section class="catalog-grid">
        <article class="product-card">
          <img src="https://cdn.example.com/images/ergo-chair-pro.jpg" alt="ErgoChair Pro" />
          <h3 class="product-title">  ErgoChair Pro Mesh   </h3>
          <span class="product-category">Office Seating</span>
          <div class="product-price">  $349.00 USD  </div>
          <span class="product-rating">4.9 \u2605 (214)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/ergochair-pro">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/standing-desk-xl.jpg" alt="Standing Desk XL" />
          <h3 class="product-title">Dual-Motor   Standing Desk XL</h3>
          <span class="product-category">Desks</span>
          <div class="product-price">USD $589.50</div>
          <span class="product-rating">4.8 \u2605 (163)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/standing-desk-xl">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/monitor-arm.jpg" alt="Monitor Arm" />
          <h3 class="product-title">Gas-Spring Dual Monitor Arm</h3>
          <span class="product-category">Accessories</span>
          <div class="product-price">$119.20</div>
          <span class="product-rating">4.7 \u2605 (98)</span>
          <span class="product-availability">Low Stock (4 left)</span>
          <a class="product-link" href="https://shop.example.com/products/dual-monitor-arm">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/led-task-bar.jpg" alt="LED Task Bar" />
          <h3 class="product-title">Anti-Glare Monitor Light Bar</h3>
          <span class="product-category">Lighting</span>
          <div class="product-price">  $64.40 USD</div>
          <span class="product-rating">4.8 \u2605 (312)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/monitor-light-bar">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/mech-keypad.jpg" alt="Tactile Keyboard" />
          <h3 class="product-title">Low-Profile Tactile Keyboard</h3>
          <span class="product-category">Peripherals</span>
          <div class="product-price">$142.80</div>
          <span class="product-rating">4.6 \u2605 (87)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/tactile-keyboard">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/wool-deskmat.jpg" alt="Wool Desk Mat" />
          <h3 class="product-title">Merino Felt Desk Mat (Large)</h3>
          <span class="product-category">Accessories</span>
          <div class="product-price">$48.30</div>
          <span class="product-rating">4.9 \u2605 (145)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/merino-desk-mat">View Product</a>
        </article>
      </section>
    `,

    cardsPage2: `
      <section class="catalog-grid">
        <article class="product-card">
          <img src="https://cdn.example.com/images/ergo-chair-pro.jpg" alt="ErgoChair Pro" />
          <h3 class="product-title">ErgoChair Pro Mesh</h3>
          <span class="product-category">Office Seating</span>
          <div class="product-price">$349.00 USD</div>
          <span class="product-rating">4.9 \u2605 (214)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/ergochair-pro">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/wool-deskmat.jpg" alt="Wool Desk Mat" />
          <h3 class="product-title">  Merino Felt Desk Mat (Large) </h3>
          <span class="product-category">Accessories</span>
          <div class="product-price">$48.30</div>
          <span class="product-rating">4.9 \u2605 (145)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/merino-desk-mat">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/usb-c-dock.jpg" alt="USB-C Dock" />
          <h3 class="product-title">Thunderbolt 4 Pro Dock (14-Port)</h3>
          <span class="product-category">Peripherals</span>
          <div class="product-price">USD $269.40</div>
          <span class="product-rating">4.8 \u2605 (129)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/thunderbolt-4-dock">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/cable-tray.jpg" alt="Cable Tray" />
          <h3 class="product-title">Under-Desk Steel Cable Tray</h3>
          <span class="product-category">Accessories</span>
          <div class="product-price">$39.50</div>
          <span class="product-rating">4.7 \u2605 (204)</span>
          <span class="product-availability">In Stock</span>
          <a class="product-link" href="https://shop.example.com/products/steel-cable-tray">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/footrest.jpg" alt="Footrest" />
          <h3 class="product-title">Ergonomic Tilting Footrest</h3>
          <span class="product-category">Office Seating</span>
          <div class="product-price">$54.10</div>
          <span class="product-rating">4.5 \u2605 (61)</span>
          <span class="product-availability">Low Stock (2 left)</span>
          <a class="product-link" href="https://shop.example.com/products/ergonomic-footrest">View Product</a>
        </article>
        <article class="product-card">
          <img src="https://cdn.example.com/images/acoustic-panel.jpg" alt="Acoustic Panel" />
          <h3 class="product-title">Walnut Slat Acoustic Panel (4-Pack)</h3>
          <span class="product-category">Studio</span>
          <div class="product-price">  $194.25 USD </div>
          <span class="product-rating">4.9 \u2605 (74)</span>
          <span class="product-availability">Pre-Order</span>
          <a class="product-link" href="https://shop.example.com/products/walnut-acoustic-panel">View Product</a>
        </article>
      </section>
    `,

    complexTable: `
      <div class="vendor-report">
        <h2>Q4 Approved Hardware Suppliers</h2>
        <table class="vendor-table">
          <thead>
            <tr>
              <th rowspan="2">Category</th>
              <th rowspan="2">Vendor &amp; Catalog</th>
              <th colspan="2">Unit Pricing</th>
              <th rowspan="2">Account Rep</th>
              <th rowspan="2">Lead Time</th>
            </tr>
            <tr>
              <th>List Price</th>
              <th>Bulk Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan="2">Workstations</td>
              <td><a href="https://nordicdesk.example.com/catalog/pro-line">NordicDesk Co.</a></td>
              <td>USD $1,240.50</td>
              <td>USD $980.00</td>
              <td>Elena Vance &lt;elena@nordicdesk.example.com&gt;</td>
              <td>5 business days</td>
            </tr>
            <tr>
              <td><a href="https://apexoffice.example.com/b2b/desks">Apex Office Systems</a></td>
              <td>$1,180.00</td>
              <td>$945.25</td>
              <td>Marcus Lin (sales@apexoffice.example.com)</td>
              <td>7 business days</td>
            </tr>
            <tr>
              <td rowspan="2">Ergonomic Seating</td>
              <td><a href="https://lumbarcraft.example.com/wholesale">LumbarCraft Studio</a></td>
              <td>$495.00</td>
              <td>$389.40</td>
              <td>Priya Nair &lt;priya@lumbarcraft.example.com&gt;</td>
              <td>4 business days</td>
            </tr>
            <tr>
              <td><a href="https://vervechair.example.com/fleet">Verve Seating Group</a></td>
              <td>$540.75</td>
              <td>$420.10</td>
              <td>Contact: orders@vervechair.example.com (Ext. 4)</td>
              <td>6 business days</td>
            </tr>
            <tr>
              <td>Lighting</td>
              <td><a href="https://solalux.example.com/commercial">SolaLux Industrial</a></td>
              <td>\u20AC89,50</td>
              <td>\u20AC64,20</td>
              <td>Henrik Holm &lt;henrik@solalux.example.com&gt;</td>
              <td>3 business days</td>
            </tr>
            <tr>
              <td>Acoustics</td>
              <td><a href="https://quietform.example.com/panels">QuietForm Materials</a></td>
              <td>$215.30</td>
              <td>$172.00</td>
              <td>Desk: hello@quietform.example.com</td>
              <td>8 business days</td>
            </tr>
          </tbody>
        </table>

        <h3>Regional Freight Rates</h3>
        <table class="freight-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Carrier</th>
              <th>Standard Rate</th>
              <th>Express Rate</th>
              <th>Tracking Portal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>North America</td>
              <td>Atlas Freight</td>
              <td>$85.00</td>
              <td>$165.00</td>
              <td><a href="https://track.atlasfreight.example.com/na">Atlas Portal</a></td>
            </tr>
            <tr>
              <td>Europe</td>
              <td>EuroLine Logistics</td>
              <td>\u20AC72,00</td>
              <td>\u20AC138,50</td>
              <td><a href="https://portal.euroline.example.com/eu">EuroLine Portal</a></td>
            </tr>
            <tr>
              <td>Asia-Pacific</td>
              <td>PacificCargo</td>
              <td>$94.50</td>
              <td>$188.00</td>
              <td><a href="https://cargo.pacific.example.com/apac">Pacific Portal</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,

    messyCsv: [
      'SKU,Product Name,Supplier Contact,Wholesale Price,Catalog URL,Notes',
      '"  1042 ","  Stainless   Pour-Over Kettle\n(1.0L Matte Black) ","Hannah Kim <hannah@brewhaus.example.com>","$ 42.30 / unit","Visit https://brewhaus.example.com/items/1042 for specs","  Ships in\nmaster carton of 12  "',
      '"1043","Ceramic   Dripper V60\nSize 02","Orders: orders@clayworks.example.com","USD $18.40","https://www.clayworks.example.com/v60-ceramic","Fragile - double box"',
      '"  1042 ","  Stainless   Pour-Over Kettle\n(1.0L Matte Black) ","Hannah Kim <hannah@brewhaus.example.com>","$ 42.30 / unit","Visit https://brewhaus.example.com/items/1042 for specs","  Ships in\nmaster carton of 12  "',
      '"1044","Precision   Coffee Scale\nUSB-C Rechargeable","David Ortiz (david@grampro.example.com)","$59.15 ea","Specs: https://grampro.example.com/scale-usb","0.1g accuracy\nAuto timer"',
      '"1045","Double-Wall   Espresso Glasses (Set of 2)","sales@clearcraft.example.com","EUR 14,50","https://clearcraft.example.com/espresso-set","  Dishwasher safe "',
      '"1046","Burr Hand   Grinder\nCNC Steel","Kenji Sato <kenji@millforge.example.com>","$ 84.20 USD","Product page https://millforge.example.com/burr-cnc","Includes travel pouch"',
      '"1045","Double-Wall   Espresso Glasses (Set of 2)","sales@clearcraft.example.com","EUR 14,50","https://clearcraft.example.com/espresso-set","  Dishwasher safe "',
      '"1047","Gooseneck   Electric Kettle\nVariable Temp","Support: b2b@brewhaus.example.com","$112.40 / unit","https://brewhaus.example.com/items/1047","120V / 220V\nCE & UL Listed"'
    ].join('\n')
  };

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    importMode: 'replace', // 'replace' | 'append'
    sourceType: '',
    detectedBlocks: [],
    activeBlockId: null,
    columns: [], // [{ id, originalName, name, visible }]
    rows: [], // string[][]
    selectedColId: null,
    duplicatesSkipped: 0,
    searchQuery: '',
    showAllRows: false,
    undoStack: [],
    pipelineLog: [], // [{ action, colName, originalColName, params, summary }]
    recipes: []
  };

  let uidCounter = 1;
  function nextId(prefix) {
    uidCounter += 1;
    return `${prefix}_${Date.now().toString(36)}_${uidCounter}`;
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const dom = {
    btnOpenRecipes: document.getElementById('btn-open-recipes'),
    recipesCountBadge: document.getElementById('recipes-count-badge'),

    modeReplace: document.getElementById('mode-replace'),
    modeAppend: document.getElementById('mode-append'),
    btnToggleInputHub: document.getElementById('btn-toggle-input-hub'),
    inputHubBody: document.getElementById('input-hub-body'),

    pasteZone: document.getElementById('paste-zone'),
    btnToggleRaw: document.getElementById('btn-toggle-raw'),
    rawPastePanel: document.getElementById('raw-paste-panel'),
    rawPasteInput: document.getElementById('raw-paste-input'),
    btnParseRaw: document.getElementById('btn-parse-raw'),
    btnClearRaw: document.getElementById('btn-clear-raw'),

    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    btnBrowseFiles: document.getElementById('btn-browse-files'),

    btnSampleCardsP1: document.getElementById('btn-sample-cards-p1'),
    btnSampleCardsP2: document.getElementById('btn-sample-cards-p2'),
    btnSampleComplexTable: document.getElementById('btn-sample-complex-table'),
    btnSampleMessyCsv: document.getElementById('btn-sample-messy-csv'),

    detectedBlocksBar: document.getElementById('detected-blocks-bar'),
    sourceTypeBadge: document.getElementById('source-type-badge'),
    detectedBlocksList: document.getElementById('detected-blocks-list'),

    colCountBadge: document.getElementById('col-count-badge'),
    btnShowAllCols: document.getElementById('btn-show-all-cols'),
    btnResetColNames: document.getElementById('btn-reset-col-names'),
    columnsList: document.getElementById('columns-list'),

    cleanerTargetSelect: document.getElementById('cleaner-target-select'),
    btnUndo: document.getElementById('btn-undo'),
    undoCount: document.getElementById('undo-count'),
    cleanerButtons: Array.from(document.querySelectorAll('.cleaner-btn[data-cleaner]')),
    inputPrefix: document.getElementById('input-prefix'),
    inputSuffix: document.getElementById('input-suffix'),
    btnApplyAffix: document.getElementById('btn-apply-affix'),

    statRows: document.getElementById('stat-rows'),
    statCols: document.getElementById('stat-cols'),
    statDupes: document.getElementById('stat-dupes'),
    searchFilter: document.getElementById('search-filter'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    btnDedupeRows: document.getElementById('btn-dedupe-rows'),
    btnClearData: document.getElementById('btn-clear-data'),

    previewEmptyState: document.getElementById('preview-empty-state'),
    previewTableWrap: document.getElementById('preview-table-wrap'),
    previewThead: document.getElementById('preview-thead'),
    previewTbody: document.getElementById('preview-tbody'),
    previewTruncationBar: document.getElementById('preview-truncation-bar'),
    previewTruncationText: document.getElementById('preview-truncation-text'),
    btnShowAllRows: document.getElementById('btn-show-all-rows'),

    exportMeta: document.getElementById('export-meta'),
    btnExportCsv: document.getElementById('btn-export-csv'),
    btnCopyTsv: document.getElementById('btn-copy-tsv'),
    btnExportJson: document.getElementById('btn-export-json'),
    btnExportMd: document.getElementById('btn-export-md'),

    recipesBackdrop: document.getElementById('recipes-backdrop'),
    recipesDrawer: document.getElementById('recipes-drawer'),
    btnCloseRecipes: document.getElementById('btn-close-recipes'),
    recipeNameInput: document.getElementById('recipe-name-input'),
    btnSaveRecipe: document.getElementById('btn-save-recipe'),
    btnClearPipeline: document.getElementById('btn-clear-pipeline'),
    currentPipelineSummary: document.getElementById('current-pipeline-summary'),
    recipesList: document.getElementById('recipes-list'),
    btnExportRecipes: document.getElementById('btn-export-recipes'),
    btnImportRecipes: document.getElementById('btn-import-recipes'),
    recipesFileInput: document.getElementById('recipes-file-input'),

    toastContainer: document.getElementById('toast-container')
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const dot = document.createElement('span');
    dot.className = 'toast-dot';
    dot.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = message;

    toast.appendChild(dot);
    toast.appendChild(text);
    while (dom.toastContainer.children.length >= 3) {
      dom.toastContainer.firstElementChild.remove();
    }
    dom.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      window.setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  function cloneColumns(cols) {
    return cols.map((c) => ({ ...c }));
  }

  function cloneRows(rows) {
    return rows.map((r) => r.slice());
  }

  function clonePipeline(log) {
    return log.map((item) => ({
      ...item,
      params: item.params ? { ...item.params } : undefined
    }));
  }

  function pushUndo(label) {
    state.undoStack.push({
      label,
      columns: cloneColumns(state.columns),
      rows: cloneRows(state.rows),
      selectedColId: state.selectedColId,
      duplicatesSkipped: state.duplicatesSkipped,
      pipelineLog: clonePipeline(state.pipelineLog)
    });
    if (state.undoStack.length > MAX_UNDO_STACK) {
      state.undoStack.shift();
    }
  }

  function undoLastAction() {
    if (state.undoStack.length === 0) return;
    const prev = state.undoStack.pop();
    state.columns = prev.columns;
    state.rows = prev.rows;
    state.selectedColId = prev.selectedColId;
    state.duplicatesSkipped = prev.duplicatesSkipped;
    state.pipelineLog = prev.pipelineLog;
    renderAll();
    showToast(`Undid: ${prev.label}`, 'info');
  }

  function normalizeWhitespace(str) {
    return String(str ?? '')
      .replace(/\u00A0/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }

  function normalizeForSignature(value) {
    return String(value ?? '')
      .replace(/\u00A0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function getUniqueHeaders(rawHeaders) {
    const seen = new Map();
    return rawHeaders.map((raw, idx) => {
      let base = normalizeWhitespace(String(raw ?? '').replace(/[\r\n]+/g, ' '));
      if (!base) base = `Column ${idx + 1}`;
      const key = base.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, 1);
        return base;
      }
      const count = seen.get(key) + 1;
      seen.set(key, count);
      return `${base} (${count})`;
    });
  }

  function isMeaningfulHref(href) {
    if (!href) return false;
    const trimmed = href.trim();
    if (!trimmed || trimmed === '#' || /^javascript:/i.test(trimmed)) return false;
    return true;
  }

  function sanitizeHref(href) {
    const trimmed = (href || '').trim();
    if (/^mailto:/i.test(trimmed)) {
      return trimmed.replace(/^mailto:/i, '').split('?')[0].trim();
    }
    return trimmed;
  }

  function formatTimestamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below for restricted file:// origins
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  /* ------------------------------------------------------------------------
     Sandboxed HTML Parser + Table & Repeating Card Auto-Detector
     ------------------------------------------------------------------------ */
  function parseSandboxedHtml(htmlString) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    doc.querySelectorAll('script, style, noscript, template, svg, iframe, object, embed').forEach((el) => el.remove());
    return doc;
  }

  function extractTableCellValue(cell) {
    const rawText = (cell.textContent || '')
      .replace(/\u00A0/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{2,}/g, '\n')
      .trim();

    // Capture primary anchor href if distinct from cell text
    const anchors = Array.from(cell.querySelectorAll('a[href]'));
    for (const a of anchors) {
      const hrefAttr = a.getAttribute('href');
      if (!isMeaningfulHref(hrefAttr)) continue;
      const cleanLink = sanitizeHref(hrefAttr);
      if (!rawText) return cleanLink;
      if (!rawText.toLowerCase().includes(cleanLink.toLowerCase())) {
        return `${rawText} | ${cleanLink}`;
      }
      break;
    }

    if (!rawText) {
      const img = cell.querySelector('img');
      if (img) {
        const src = (img.getAttribute('src') || '').trim();
        const alt = (img.getAttribute('alt') || '').trim();
        if (alt && src) return `${alt} | ${src}`;
        return src || alt;
      }
    }

    return rawText;
  }

  function getDirectTableRows(table) {
    const rows = [];
    const directChildren = Array.from(table.children);
    for (const child of directChildren) {
      const tag = child.tagName;
      if (tag === 'TR') {
        rows.push({ tr: child, section: 'BODY' });
      } else if (tag === 'THEAD' || tag === 'TBODY' || tag === 'TFOOT') {
        for (const sub of Array.from(child.children)) {
          if (sub.tagName === 'TR') {
            rows.push({ tr: sub, section: tag });
          }
        }
      }
    }
    return rows;
  }

  function extractTablesFromDoc(doc) {
    const tables = Array.from(doc.querySelectorAll('table'));
    const blocks = [];
    let tableIndex = 0;

    for (const table of tables) {
      const rowEntries = getDirectTableRows(table);
      if (rowEntries.length < 2) continue;

      const grid = [];
      const rowMeta = [];
      let maxCols = 0;

      rowEntries.forEach((entry, rIdx) => {
        if (!grid[rIdx]) grid[rIdx] = [];
        const cells = Array.from(entry.tr.children).filter(
          (el) => el.tagName === 'TD' || el.tagName === 'TH'
        );
        if (cells.length === 0) return;

        const allTh = cells.every((c) => c.tagName === 'TH');
        rowMeta[rIdx] = {
          section: entry.section,
          allTh
        };

        let cIdx = 0;
        for (const cell of cells) {
          while (grid[rIdx][cIdx] !== undefined) {
            cIdx += 1;
          }
          const colspan = Math.min(50, Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1));
          const rowspan = Math.min(200, Math.max(1, parseInt(cell.getAttribute('rowspan') || '1', 10) || 1));
          const val = extractTableCellValue(cell);

          for (let dr = 0; dr < rowspan; dr += 1) {
            if (!grid[rIdx + dr]) grid[rIdx + dr] = [];
            for (let dc = 0; dc < colspan; dc += 1) {
              if (grid[rIdx + dr][cIdx + dc] === undefined) {
                grid[rIdx + dr][cIdx + dc] = val;
              }
            }
          }
          cIdx += colspan;
          if (cIdx > maxCols) maxCols = cIdx;
        }
      });

      if (maxCols < 2) continue;

      // Normalize rectangular matrix
      const normalized = [];
      const normalizedMeta = [];
      for (let r = 0; r < grid.length; r += 1) {
        const row = grid[r];
        if (!row) continue;
        const padded = [];
        let hasContent = false;
        for (let c = 0; c < maxCols; c += 1) {
          const v = row[c] !== undefined ? row[c] : '';
          if (v !== '') hasContent = true;
          padded.push(v);
        }
        if (hasContent) {
          normalized.push(padded);
          normalizedMeta.push(rowMeta[r] || { section: 'BODY', allTh: false });
        }
      }

      if (normalized.length < 2) continue;

      // Determine header rows (support 2-row grouped colspan headers in thead or all-th)
      let headerRowCount = 0;
      if (normalizedMeta[0] && (normalizedMeta[0].section === 'THEAD' || normalizedMeta[0].allTh)) {
        headerRowCount = 1;
        if (
          normalized.length > 2 &&
          normalizedMeta[1] &&
          (normalizedMeta[1].section === 'THEAD' || normalizedMeta[1].allTh)
        ) {
          headerRowCount = 2;
        }
      } else {
        // Heuristic: treat first row as headers if mostly non-numeric text
        const firstRow = normalized[0];
        const nonEmpty = firstRow.filter((v) => v.trim() !== '');
        const numericCount = nonEmpty.filter((v) => /^[$\u20AC\u00A3\u00A5]?\s*-?[\d,.\s]+%?$/.test(v.trim())).length;
        if (nonEmpty.length >= 2 && numericCount < nonEmpty.length / 2) {
          headerRowCount = 1;
        }
      }

      let rawHeaders;
      let dataRows;
      if (headerRowCount === 2) {
        rawHeaders = [];
        for (let c = 0; c < maxCols; c += 1) {
          const top = normalizeWhitespace(normalized[0][c]);
          const sub = normalizeWhitespace(normalized[1][c]);
          if (top && sub && top.toLowerCase() !== sub.toLowerCase()) {
            rawHeaders.push(`${top} - ${sub}`);
          } else {
            rawHeaders.push(sub || top || `Column ${c + 1}`);
          }
        }
        dataRows = normalized.slice(2);
      } else if (headerRowCount === 1) {
        rawHeaders = normalized[0];
        dataRows = normalized.slice(1);
      } else {
        rawHeaders = Array.from({ length: maxCols }, (_, i) => `Column ${i + 1}`);
        dataRows = normalized;
      }

      if (dataRows.length === 0) continue;

      const headers = getUniqueHeaders(rawHeaders);
      tableIndex += 1;
      blocks.push({
        id: nextId('blk_tbl'),
        kind: 'table',
        label: `Table #${tableIndex} (${dataRows.length}\u00D7${headers.length})`,
        headers,
        rows: dataRows,
        score: dataRows.length * headers.length * 1.15
      });
    }

    return blocks;
  }

  function getElementStructuralSignature(el) {
    const tag = el.tagName;
    const rawClasses = (el.getAttribute('class') || '')
      .split(/\s+/)
      .map((c) => c.trim())
      .filter((c) => c && !/^(active|selected|current|first|last|odd|even|open|hidden|featured|highlight)$/i.test(c))
      .filter((c) => !/\d{3,}/.test(c))
      .slice(0, 3)
      .sort()
      .join('.');

    if (rawClasses) {
      return `${tag}.${rawClasses}`;
    }

    const childTags = Array.from(el.children)
      .slice(0, 6)
      .map((c) => c.tagName)
      .join('+');

    return `${tag}:${childTags}`;
  }

  function inferFieldLabelFromElement(el, text) {
    const hintSource = `${el.getAttribute('class') || ''} ${el.getAttribute('data-field') || ''} ${el.getAttribute('itemprop') || ''}`.toLowerCase();
    const tag = el.tagName;

    if (/^H[1-6]$/.test(tag) || /(title|name|heading|product-name)/.test(hintSource)) return 'Title';
    if (/(price|cost|amount|tariff|rate)/.test(hintSource)) return 'Price';
    if (/(rating|stars|score|review)/.test(hintSource)) return 'Rating';
    if (/(category|cat|dept|tag|type)/.test(hintSource)) return 'Category';
    if (/(brand|vendor|seller|company|author|maker)/.test(hintSource)) return 'Brand';
    if (/(stock|avail|status|inventory)/.test(hintSource)) return 'Availability';
    if (/(sku|code|model|part)/.test(hintSource)) return 'SKU';
    if (/(email|mail)/.test(hintSource)) return 'Email';
    if (/(location|city|country|address|region)/.test(hintSource)) return 'Location';
    if (/(desc|summary|excerpt|subtitle)/.test(hintSource)) return 'Description';
    if (/(date|time|updated)/.test(hintSource) || tag === 'TIME') return 'Date';

    // Content-based deterministic heuristics
    if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) return 'Email';
    if (/^(USD|EUR|GBP|CAD|AUD)?\s*[$\u20AC\u00A3\u00A5]\s*\d/i.test(text) || /^\d[\d,.]*\s*(USD|EUR|GBP)$/i.test(text)) return 'Price';
    if (/^\d(\.\d)?\s*(\u2605|\u2606|\/5|stars?)/i.test(text)) return 'Rating';
    return null;
  }

  function extractFieldsFromCard(card) {
    const fields = [];
    const seenValues = new Set();

    function addField(label, value) {
      const cleaned = String(value ?? '')
        .replace(/\u00A0/g, ' ')
        .replace(/^\r?\n+|\r?\n+$/g, '');
      if (!cleaned.trim()) return;
      const key = `${label || ''}::${normalizeForSignature(cleaned)}`;
      if (seenValues.has(key)) return;
      seenValues.add(key);
      fields.push({ label, value: cleaned });
    }

    // Walk leaf-like semantic elements in DOM order
    const candidates = Array.from(
      card.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, li, dd, dt, small, strong, em, time, data, a')
    );

    const usedTextNormalized = new Set();
    let genericIdx = 1;

    for (const el of candidates) {
      // Skip wrapper containers that have block/semantic child elements
      const hasSemanticChildren = Array.from(el.children).some((c) =>
        /^(DIV|P|H1|H2|H3|H4|H5|H6|UL|OL|LI|ARTICLE|SECTION|TABLE|SPAN|A)$/.test(c.tagName)
      );
      if (hasSemanticChildren) continue;

      const rawText = (el.textContent || '').replace(/\u00A0/g, ' ').replace(/^\r?\n+|\r?\n+$/g, '');
      const text = rawText.replace(/\s+/g, ' ').trim();
      if (!text) continue;

      // Skip generic CTA anchor labels like "View Product" or "Read More" as text columns
      if (el.tagName === 'A' && /^(view|view product|view details|read more|learn more|buy now|shop now|details|more)$/i.test(text)) {
        continue;
      }

      const norm = text.toLowerCase();
      if (usedTextNormalized.has(norm)) continue;
      usedTextNormalized.add(norm);

      let label = inferFieldLabelFromElement(el, text);
      if (!label) {
        label = `Field ${genericIdx}`;
        genericIdx += 1;
      }
      addField(label, rawText);
    }

    // Fallback if card only had direct text
    if (fields.length === 0) {
      const fallbackText = normalizeWhitespace(card.textContent || '');
      if (fallbackText) addField('Text', fallbackText);
    }

    // Primary link URL
    const anchors = Array.from(card.querySelectorAll('a[href]'));
    for (const a of anchors) {
      const hrefAttr = a.getAttribute('href');
      if (isMeaningfulHref(hrefAttr)) {
        addField('Link URL', sanitizeHref(hrefAttr));
        break;
      }
    }

    // Primary image URL
    const img = card.querySelector('img[src]');
    if (img) {
      const src = (img.getAttribute('src') || '').trim();
      if (src) {
        addField('Image URL', src);
      }
    }

    return fields;
  }

  function extractCardGroupsFromDoc(doc) {
    const blocks = [];
    const seenCardElements = new Set();
    let cardListIndex = 0;

    const containers = Array.from(doc.body ? doc.body.querySelectorAll('*') : []);
    if (doc.body) containers.unshift(doc.body);

    for (const container of containers) {
      if (container.closest('table')) continue;
      const children = Array.from(container.children).filter(
        (el) => !/^(SCRIPT|STYLE|BR|HR|LINK|META|TABLE|THEAD|TBODY|TR)$/.test(el.tagName)
      );
      if (children.length < 3) continue;

      const groups = new Map();
      for (const child of children) {
        if (seenCardElements.has(child)) continue;
        const sig = getElementStructuralSignature(child);
        if (!groups.has(sig)) groups.set(sig, []);
        groups.get(sig).push(child);
      }

      for (const items of groups.values()) {
        if (items.length < 3) continue;

        const extractedPerCard = items.map((card) => extractFieldsFromCard(card));
        const nonEmptyCards = extractedPerCard.filter((f) => f.length > 0);
        if (nonEmptyCards.length < 3) continue;

        // Build aligned column order across all cards
        const colOrder = [];
        const cardMaps = nonEmptyCards.map((cardFields) => {
          const map = new Map();
          const labelCounts = new Map();
          for (const field of cardFields) {
            const count = (labelCounts.get(field.label) || 0) + 1;
            labelCounts.set(field.label, count);
            const finalLabel = count === 1 ? field.label : `${field.label} ${count}`;
            if (!colOrder.includes(finalLabel)) {
              colOrder.push(finalLabel);
            }
            map.set(finalLabel, field.value);
          }
          return map;
        });

        // Require at least 2 columns (or rich text) to avoid trivial bullet fragments
        if (colOrder.length < 2) continue;

        const headers = getUniqueHeaders(colOrder);
        const rows = cardMaps.map((m) => colOrder.map((key) => m.get(key) || ''));

        // Mark elements & descendants as claimed so inner sub-lists don't duplicate
        items.forEach((el) => {
          seenCardElements.add(el);
          el.querySelectorAll('*').forEach((desc) => seenCardElements.add(desc));
        });

        cardListIndex += 1;
        blocks.push({
          id: nextId('blk_cards'),
          kind: 'cards',
          label: `Card List #${cardListIndex} (${rows.length}\u00D7${headers.length})`,
          headers,
          rows,
          score: rows.length * headers.length
        });
      }
    }

    return blocks;
  }

  function extractBlocksFromHtml(htmlString) {
    const doc = parseSandboxedHtml(htmlString);
    const tableBlocks = extractTablesFromDoc(doc);
    const cardBlocks = extractCardGroupsFromDoc(doc);
    const all = [...tableBlocks, ...cardBlocks];
    all.sort((a, b) => b.score - a.score);
    return all;
  }

  /* ------------------------------------------------------------------------
     RFC-4180 CSV / TSV Parser & JSON Flattener
     ------------------------------------------------------------------------ */
  function detectDelimiter(text) {
    const sampleLines = text
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0)
      .slice(0, 8);

    if (sampleLines.length === 0) return ',';

    function countOutsideQuotes(line, ch) {
      let inQuotes = false;
      let count = 0;
      for (let i = 0; i < line.length; i += 1) {
        const c = line[i];
        if (c === '"') {
          if (inQuotes && line[i + 1] === '"') {
            i += 1;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (!inQuotes && c === ch) {
          count += 1;
        }
      }
      return count;
    }

    const tabCount = sampleLines.reduce((acc, l) => acc + countOutsideQuotes(l, '\t'), 0);
    const commaCount = sampleLines.reduce((acc, l) => acc + countOutsideQuotes(l, ','), 0);
    const semiCount = sampleLines.reduce((acc, l) => acc + countOutsideQuotes(l, ';'), 0);

    if (tabCount >= sampleLines.length && tabCount >= commaCount) return '\t';
    if (semiCount > commaCount && semiCount >= sampleLines.length) return ';';
    return ',';
  }

  function parseDelimitedText(text, explicitDelimiter) {
    const cleanText = String(text || '').replace(/^\uFEFF/, '');
    const delimiter = explicitDelimiter || detectDelimiter(cleanText);
    const rows = [];
    let currentRow = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < cleanText.length; i += 1) {
      const ch = cleanText[i];
      const next = cleanText[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          currentField += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          currentField += ch;
        }
      } else {
        if (ch === '"' && currentField.length === 0) {
          inQuotes = true;
        } else if (ch === delimiter) {
          currentRow.push(currentField);
          currentField = '';
        } else if (ch === '\r' && next === '\n') {
          currentRow.push(currentField);
          rows.push(currentRow);
          currentRow = [];
          currentField = '';
          i += 1;
        } else if (ch === '\n' || ch === '\r') {
          currentRow.push(currentField);
          rows.push(currentRow);
          currentRow = [];
          currentField = '';
        } else {
          currentField += ch;
        }
      }
    }

    if (currentField.length > 0 || currentRow.length > 0) {
      currentRow.push(currentField);
      rows.push(currentRow);
    }

    // Filter completely blank trailing rows
    const nonEmptyRows = rows.filter((r) => r.some((cell) => cell.trim() !== ''));
    if (nonEmptyRows.length === 0) return null;

    const maxCols = Math.max(...nonEmptyRows.map((r) => r.length));
    const padded = nonEmptyRows.map((r) => {
      const out = r.slice();
      while (out.length < maxCols) out.push('');
      return out;
    });

    const headers = getUniqueHeaders(padded[0]);
    const dataRows = padded.length > 1 ? padded.slice(1) : [];

    return {
      sourceType: delimiter === '\t' ? 'TSV' : 'CSV',
      headers,
      rows: dataRows
    };
  }

  function flattenJsonObject(obj, prefix = '', out = {}) {
    if (obj === null || obj === undefined) {
      if (prefix) out[prefix] = '';
      return out;
    }
    if (typeof obj !== 'object') {
      if (prefix) out[prefix] = String(obj);
      return out;
    }
    if (Array.isArray(obj)) {
      const allPrimitive = obj.every((item) => item === null || typeof item !== 'object');
      out[prefix || 'value'] = allPrimitive ? obj.join(', ') : JSON.stringify(obj);
      return out;
    }
    const keys = Object.keys(obj);
    if (keys.length === 0 && prefix) {
      out[prefix] = '';
      return out;
    }
    for (const key of keys) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      flattenJsonObject(obj[key], nextKey, out);
    }
    return out;
  }

  function parseJsonDataset(text) {
    let parsed;
    try {
      parsed = JSON.parse(text.replace(/^\uFEFF/, '').trim());
    } catch (_) {
      return null;
    }

    let arrayData = null;
    if (Array.isArray(parsed)) {
      arrayData = parsed;
    } else if (parsed && typeof parsed === 'object') {
      // Find largest array property in wrapper object
      let bestArr = null;
      for (const val of Object.values(parsed)) {
        if (Array.isArray(val) && (!bestArr || val.length > bestArr.length)) {
          bestArr = val;
        }
      }
      arrayData = bestArr || [parsed];
    }

    if (!arrayData || arrayData.length === 0) return null;

    // Case 1: 2D Array of arrays
    if (Array.isArray(arrayData[0])) {
      const maxCols = Math.max(...arrayData.map((r) => (Array.isArray(r) ? r.length : 1)));
      const normalized = arrayData.map((r) => {
        const arr = Array.isArray(r) ? r.map((v) => (v == null ? '' : String(v))) : [String(r ?? '')];
        while (arr.length < maxCols) arr.push('');
        return arr;
      });
      return {
        sourceType: 'JSON',
        headers: getUniqueHeaders(normalized[0]),
        rows: normalized.slice(1)
      };
    }

    // Case 2: Array of objects / primitives
    const flattened = arrayData.map((item) => {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        return flattenJsonObject(item);
      }
      return { Value: item == null ? '' : String(item) };
    });

    const headerKeys = [];
    for (const obj of flattened) {
      for (const key of Object.keys(obj)) {
        if (!headerKeys.includes(key)) headerKeys.push(key);
      }
    }

    const headers = getUniqueHeaders(headerKeys);
    const rows = flattened.map((obj) => headerKeys.map((k) => (obj[k] !== undefined ? String(obj[k]) : '')));

    return {
      sourceType: 'JSON',
      headers,
      rows
    };
  }

  /* ------------------------------------------------------------------------
     Dataset Loading, Appending & Normalized Deduplication
     ------------------------------------------------------------------------ */
  function buildRowSignature(row, colIndices) {
    return colIndices.map((idx) => normalizeForSignature(row[idx])).join('\u001F');
  }

  function loadDatasetReplace(headers, rows, sourceType, detectedBlocks = [], activeBlockId = null) {
    if (state.columns.length > 0 || state.rows.length > 0) {
      pushUndo('Replace dataset');
    }

    state.sourceType = sourceType;
    state.detectedBlocks = detectedBlocks;
    state.activeBlockId = activeBlockId;
    state.columns = headers.map((h) => ({
      id: nextId('col'),
      originalName: h,
      name: h,
      visible: true
    }));
    state.rows = rows.map((r) => {
      const copy = r.slice(0, headers.length);
      while (copy.length < headers.length) copy.push('');
      return copy;
    });
    state.selectedColId = state.columns.length > 0 ? state.columns[0].id : null;
    state.duplicatesSkipped = 0;
    state.searchQuery = '';
    state.showAllRows = false;
    state.pipelineLog = [];

    dom.searchFilter.value = '';
    renderAll();
  }

  function appendDatasetWithDedupe(headers, rows, sourceType, detectedBlocks = null, activeBlockId = null) {
    // If currently empty, behave as initial load
    if (state.columns.length === 0) {
      loadDatasetReplace(headers, rows, sourceType, detectedBlocks || [], activeBlockId);
      return { added: state.rows.length, skipped: 0, replaced: true };
    }

    pushUndo('Append & deduplicate');

    if (detectedBlocks && detectedBlocks.length > 0) {
      state.sourceType = sourceType;
      state.detectedBlocks = detectedBlocks;
      state.activeBlockId = activeBlockId;
    }

    // Align incoming headers to existing columns by case-insensitive display or original name
    const incomingColMap = [];
    for (const incomingHeader of headers) {
      const targetKey = normalizeForSignature(incomingHeader);
      let existingIdx = state.columns.findIndex(
        (c) => normalizeForSignature(c.name) === targetKey || normalizeForSignature(c.originalName) === targetKey
      );
      if (existingIdx === -1) {
        const newCol = {
          id: nextId('col'),
          originalName: incomingHeader,
          name: incomingHeader,
          visible: true
        };
        state.columns.push(newCol);
        existingIdx = state.columns.length - 1;
        state.rows.forEach((r) => r.push(''));
      }
      incomingColMap.push(existingIdx);
    }

    const totalCols = state.columns.length;
    const allIndices = Array.from({ length: totalCols }, (_, i) => i);
    const existingSigs = new Set(state.rows.map((r) => buildRowSignature(r, allIndices)));

    let added = 0;
    let skipped = 0;

    for (const incomingRow of rows) {
      const aligned = new Array(totalCols).fill('');
      for (let i = 0; i < incomingColMap.length; i += 1) {
        const destIdx = incomingColMap[i];
        const val = incomingRow[i] !== undefined ? String(incomingRow[i]) : '';
        if (aligned[destIdx] === '') {
          aligned[destIdx] = val;
        }
      }

      const sig = buildRowSignature(aligned, allIndices);
      if (existingSigs.has(sig)) {
        skipped += 1;
      } else {
        existingSigs.add(sig);
        state.rows.push(aligned);
        added += 1;
      }
    }

    state.duplicatesSkipped += skipped;
    renderAll();
    return { added, skipped, replaced: false };
  }

  function ingestContent({ html = '', plain = '', fileName = '', forceMode = null, silent = false }) {
    const mode = forceMode || state.importMode;
    const ext = fileName ? fileName.split('.').pop().toLowerCase() : '';

    // 1. JSON file or valid JSON text
    if (ext === 'json' || (!html && (plain.trim().startsWith('[') || plain.trim().startsWith('{')))) {
      const jsonParsed = parseJsonDataset(plain);
      if (jsonParsed) {
        return commitParsedDataset(jsonParsed.headers, jsonParsed.rows, 'JSON', [], null, mode, silent);
      }
    }

    // 2. HTML content (clipboard text/html, .html/.htm file, or raw HTML pasted in textarea)
    const candidateHtml = html || (/<(table|tr|td|th|article|section|div|ul|li|h[1-6])\b/i.test(plain) ? plain : '');
    if (candidateHtml) {
      const blocks = extractBlocksFromHtml(candidateHtml);
      if (blocks.length > 0) {
        const primary = blocks[0];
        return commitParsedDataset(primary.headers, primary.rows, 'HTML', blocks, primary.id, mode, silent);
      }
    }

    // 3. CSV / TSV plain text fallback
    if (plain && plain.trim().length > 0) {
      const explicitDelim = ext === 'tsv' ? '\t' : ext === 'csv' ? ',' : null;
      const delimited = parseDelimitedText(plain, explicitDelim);
      if (delimited && delimited.headers.length > 0) {
        return commitParsedDataset(delimited.headers, delimited.rows, delimited.sourceType, [], null, mode, silent);
      }
    }

    if (!silent) {
      showToast('No structured table, repeating card list, CSV, or JSON array detected.', 'warning');
    }
    return null;
  }

  function commitParsedDataset(headers, rows, sourceType, blocks, activeBlockId, mode, silent = false) {
    if (mode === 'append' && state.columns.length > 0) {
      const res = appendDatasetWithDedupe(headers, rows, sourceType, blocks, activeBlockId);
      if (!silent) {
        triggerDatasetFeedback(res.skipped > 0);
        if (res.skipped > 0) {
          showToast(`Appended ${res.added} new row${res.added === 1 ? '' : 's'} \u2022 Skipped ${res.skipped} duplicate${res.skipped === 1 ? '' : 's'}`, 'success');
        } else {
          showToast(`Appended ${res.added} new row${res.added === 1 ? '' : 's'}`, 'success');
        }
      }
      return res;
    }

    loadDatasetReplace(headers, rows, sourceType, blocks, activeBlockId);
    if (!silent) {
      triggerDatasetFeedback(false);
      const blockNote = blocks.length > 1 ? ` (${blocks.length} blocks detected)` : '';
      showToast(`Loaded ${rows.length} row${rows.length === 1 ? '' : 's'} \u00D7 ${headers.length} columns from ${sourceType}${blockNote}`, 'success');
    }
    return { added: rows.length, skipped: 0, replaced: true };
  }

  /* ------------------------------------------------------------------------
     Deterministic Column Cleaners
     ------------------------------------------------------------------------ */
  function extractNormalizedNumber(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return '';

    // Match candidate numeric pattern with optional sign, thousands & decimals
    const match = str.match(/-?\d[\d.,\s]*\d|-?\d/);
    if (!match) return str;

    let token = match[0].replace(/\s+/g, '');
    const hasComma = token.includes(',');
    const hasDot = token.includes('.');

    if (hasComma && hasDot) {
      if (token.lastIndexOf(',') > token.lastIndexOf('.')) {
        // European: 1.249,50 -> 1249.50
        token = token.replace(/\./g, '').replace(',', '.');
      } else {
        // US/UK: 1,249.50 -> 1249.50
        token = token.replace(/,/g, '');
      }
    } else if (hasComma) {
      const parts = token.split(',');
      if (parts.length === 2 && parts[1].length <= 2) {
        // Decimal comma: 49,50 -> 49.50
        token = `${parts[0]}.${parts[1]}`;
      } else {
        // Thousands separator: 1,249 -> 1249
        token = token.replace(/,/g, '');
      }
    }

    const num = Number(token);
    if (!Number.isFinite(num)) return str;
    return token;
  }

  function extractEmailFromCell(raw) {
    const str = String(raw ?? '');
    const match = str.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    return match ? match[0].toLowerCase() : str;
  }

  function extractUrlFromCell(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return '';
    const match = str.match(/(?:https?:\/\/|www\.)[^\s<>()[\]"'|]+/i);
    if (!match) return str;
    return match[0].replace(/[.,;:!?)]+$/, '');
  }

  function extractDomainFromCell(raw) {
    const urlStr = extractUrlFromCell(raw);
    if (!urlStr) return '';
    try {
      const withProto = /^https?:\/\//i.test(urlStr) ? urlStr : `https://${urlStr}`;
      const u = new URL(withProto);
      return u.hostname.replace(/^www\./i, '').toLowerCase();
    } catch (_) {
      return raw;
    }
  }

  function splitTextAndLinkCell(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return null;

    // 1. Markdown link: [Label](https://...)
    const mdMatch = str.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/i);
    if (mdMatch) {
      return { text: mdMatch[1].trim(), link: mdMatch[2].trim() };
    }

    // 2. Pipe separated: Label | https://... or Label | email@host
    const pipeIdx = str.indexOf('|');
    if (pipeIdx > 0) {
      const left = str.slice(0, pipeIdx).trim();
      const right = str.slice(pipeIdx + 1).trim();
      if (/^(https?:\/\/|www\.|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i.test(right)) {
        return { text: left, link: right };
      }
    }

    // 3. Embedded URL anywhere in cell: "Label (https://...)" or "Label https://..."
    const urlMatch = str.match(/(?:https?:\/\/|www\.)[^\s<>()[\]"']+/i);
    if (urlMatch) {
      const link = urlMatch[0].replace(/[.,;:!?)]+$/, '');
      const text = str
        .replace(urlMatch[0], '')
        .replace(/[\(\)\[\]<>|]+/g, ' ')
        .replace(/\s*[-\u2013\u2014:]\s*$/, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (text) {
        return { text, link };
      }
    }

    // 4. Name <email@domain> or Name (email@domain)
    const emailMatch = str.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (emailMatch) {
      const link = emailMatch[0];
      const text = str
        .replace(link, '')
        .replace(/[\(\)\[\]<>|]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (text) {
        return { text, link };
      }
    }

    return null;
  }

  function roundPriceTo99(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return '';
    const extracted = extractNormalizedNumber(str);
    const num = Number(extracted);
    if (!Number.isFinite(num) || num < 0) return str;
    if (num < 1) return '0.99';
    const rounded = Math.floor(num) + 0.99;
    return rounded.toFixed(2);
  }

  function getSelectedColumnIndex() {
    if (!state.selectedColId) return -1;
    return state.columns.findIndex((c) => c.id === state.selectedColId);
  }

  function runCleaner(action, colIdx, params = {}, options = { recordPipeline: true, pushUndoSnapshot: true, silent: false }) {
    if (colIdx < 0 || colIdx >= state.columns.length || state.rows.length === 0) {
      return { changed: 0, appliedAction: action };
    }

    const col = state.columns[colIdx];
    let effectiveAction = action;

    // Smart deterministic toggle for Extract URL / Domain
    if (action === 'extractUrlDomain') {
      const nonEmpty = state.rows.map((r) => String(r[colIdx] ?? '').trim()).filter(Boolean);
      const pureUrlCount = nonEmpty.filter((v) => /^(?:https?:\/\/|www\.)[^\s]+$/i.test(v)).length;
      effectiveAction = nonEmpty.length > 0 && pureUrlCount === nonEmpty.length ? 'extractDomain' : 'extractUrl';
    }

    // Split Text & Link creates a new column
    if (effectiveAction === 'splitTextLink') {
      const splits = state.rows.map((r) => splitTextAndLinkCell(r[colIdx]));
      const matchCount = splits.filter(Boolean).length;
      if (matchCount === 0) {
        if (!options.silent) {
          showToast(`No splittable text + link cells found in "${col.name}".`, 'warning');
        }
        return { changed: 0, appliedAction: effectiveAction };
      }

      if (options.pushUndoSnapshot) pushUndo(`Split Text & Link (${col.name})`);

      const linkColName = getUniqueHeaders([...state.columns.map((c) => c.name), `${col.name} Link`]).pop();
      const newCol = {
        id: nextId('col'),
        originalName: `${col.originalName} Link`,
        name: linkColName,
        visible: true
      };

      state.columns.splice(colIdx + 1, 0, newCol);
      state.rows.forEach((row, rIdx) => {
        const split = splits[rIdx];
        if (split) {
          row[colIdx] = split.text;
          row.splice(colIdx + 1, 0, split.link);
        } else {
          row.splice(colIdx + 1, 0, '');
        }
      });

      if (options.recordPipeline) {
        state.pipelineLog.push({
          action: 'splitTextLink',
          colName: col.name,
          originalColName: col.originalName,
          summary: `${col.name}: Split Text & Link`
        });
      }

      if (!options.silent) {
        renderAll();
        showToast(`Split ${matchCount} cell${matchCount === 1 ? '' : 's'} into "${col.name}" & "${newCol.name}"`, 'success');
      }
      return { changed: matchCount, appliedAction: effectiveAction };
    }

    // Standard in-place cell cleaners
    const cleanerMeta = {
      trimSpaces: {
        label: 'Trim & Collapse Spaces',
        fn: (v) =>
          String(v ?? '')
            .replace(/\u00A0/g, ' ')
            .split(/\r?\n/)
            .map((line) => line.replace(/[ \t]+/g, ' ').trim())
            .join('\n')
            .trim()
      },
      removeNewlines: {
        label: 'Remove Newlines',
        fn: (v) =>
          String(v ?? '')
            .replace(/\u00A0/g, ' ')
            .replace(/[\r\n]+/g, ' ')
            .replace(/[ \t]+/g, ' ')
            .trim()
      },
      extractNumber: {
        label: 'Extract Number / Price',
        fn: (v) => extractNormalizedNumber(v)
      },
      extractEmail: {
        label: 'Extract Email',
        fn: (v) => extractEmailFromCell(v)
      },
      extractUrl: {
        label: 'Extract URL',
        fn: (v) => extractUrlFromCell(v)
      },
      extractDomain: {
        label: 'Extract Domain',
        fn: (v) => extractDomainFromCell(v)
      },
      roundPrice99: {
        label: 'Round Price (.99)',
        fn: (v) => roundPriceTo99(v)
      },
      addAffix: {
        label: 'Add Prefix / Suffix',
        fn: (v) => {
          const s = String(v ?? '');
          if (!s.trim()) return s;
          return `${params.prefix || ''}${s}${params.suffix || ''}`;
        }
      }
    };

    const meta = cleanerMeta[effectiveAction];
    if (!meta) return { changed: 0, appliedAction: effectiveAction };

    const nextValues = state.rows.map((r) => meta.fn(r[colIdx]));
    let changed = 0;
    for (let i = 0; i < state.rows.length; i += 1) {
      if (nextValues[i] !== String(state.rows[i][colIdx] ?? '')) {
        changed += 1;
      }
    }

    if (changed === 0) {
      if (!options.silent) {
        showToast(`No cells changed in "${col.name}" (${meta.label}).`, 'info');
      }
      return { changed: 0, appliedAction: effectiveAction };
    }

    if (options.pushUndoSnapshot) pushUndo(`${meta.label} (${col.name})`);

    for (let i = 0; i < state.rows.length; i += 1) {
      state.rows[i][colIdx] = nextValues[i];
    }

    if (options.recordPipeline) {
      const affixDetail =
        effectiveAction === 'addAffix'
          ? ` (${params.prefix ? `pre:"${params.prefix}"` : ''}${params.prefix && params.suffix ? ' ' : ''}${params.suffix ? `suf:"${params.suffix}"` : ''})`
          : '';
      state.pipelineLog.push({
        action: effectiveAction,
        colName: col.name,
        originalColName: col.originalName,
        params: effectiveAction === 'addAffix' ? { prefix: params.prefix || '', suffix: params.suffix || '' } : undefined,
        summary: `${col.name}: ${meta.label}${affixDetail}`
      });
    }

    if (!options.silent) {
      renderAll();
      triggerColumnFlash();
      const extraHint = effectiveAction === 'extractUrl' ? ' (click again to extract bare domains)' : '';
      showToast(`${meta.label}: updated ${changed} cell${changed === 1 ? '' : 's'} in "${col.name}"${extraHint}`, 'success');
    }

    return { changed, appliedAction: effectiveAction };
  }

  function removeDuplicateRowsManual() {
    if (state.rows.length === 0) return;

    const visibleIndices = state.columns
      .map((c, idx) => (c.visible ? idx : -1))
      .filter((idx) => idx !== -1);
    const sigIndices = visibleIndices.length > 0 ? visibleIndices : state.columns.map((_, idx) => idx);

    const seen = new Set();
    const deduped = [];
    let removed = 0;

    for (const row of state.rows) {
      const sig = buildRowSignature(row, sigIndices);
      if (seen.has(sig)) {
        removed += 1;
      } else {
        seen.add(sig);
        deduped.push(row);
      }
    }

    if (removed === 0) {
      showToast('No duplicate rows found.', 'info');
      return;
    }

    pushUndo(`Remove ${removed} duplicate row${removed === 1 ? '' : 's'}`);
    state.rows = deduped;
    state.duplicatesSkipped += removed;
    renderAll();
    showToast(`Removed ${removed} duplicate row${removed === 1 ? '' : 's'}.`, 'success');
  }

  /* ------------------------------------------------------------------------
     Filtering & Exporting (CSV, TSV, JSON, Markdown)
     ------------------------------------------------------------------------ */
  function getVisibleColumnEntries() {
    return state.columns
      .map((col, idx) => ({ col, idx }))
      .filter((entry) => entry.col.visible);
  }

  function getFilteredRowEntries() {
    const query = state.searchQuery.trim().toLowerCase();
    const visibleCols = getVisibleColumnEntries();
    if (!query) {
      return state.rows.map((row, rowIdx) => ({ row, rowIdx }));
    }
    return state.rows
      .map((row, rowIdx) => ({ row, rowIdx }))
      .filter(({ row }) =>
        visibleCols.some(({ idx }) => String(row[idx] ?? '').toLowerCase().includes(query))
      );
  }

  function escapeCsvField(value) {
    const str = String(value ?? '');
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  const DEMO_EXPORT_ROW_LIMIT = 5;
  const GUMROAD_BUY_URL = 'https://thongster214.gumroad.com/';

  function getDemoExportSlice(filteredRows) {
    const isCapped = filteredRows.length > DEMO_EXPORT_ROW_LIMIT;
    const rows = isCapped ? filteredRows.slice(0, DEMO_EXPORT_ROW_LIMIT) : filteredRows;
    return { rows, isCapped, total: filteredRows.length };
  }

  function exportCsv() {
    const visibleCols = getVisibleColumnEntries();
    const filteredRows = getFilteredRowEntries();
    if (visibleCols.length === 0 || filteredRows.length === 0) return;

    const { rows, isCapped, total } = getDemoExportSlice(filteredRows);
    const lines = [];
    lines.push(visibleCols.map(({ col }) => escapeCsvField(col.name)).join(','));
    for (const { row } of rows) {
      lines.push(visibleCols.map(({ idx }) => escapeCsvField(row[idx])).join(','));
    }

    const csvContent = '\uFEFF' + lines.join('\r\n');
    downloadFile(`snaptable-demo-${formatTimestamp()}.csv`, csvContent, 'text/csv;charset=utf-8');
    if (isCapped) {
      showToast(`Demo exported first ${DEMO_EXPORT_ROW_LIMIT} of ${total} rows \u2022 Upgrade to Pro for unlimited exports!`, 'warning');
    } else {
      showToast(`Exported ${rows.length} rows to Excel CSV (UTF-8 BOM)`, 'success');
    }
  }

  async function copyTsv() {
    const visibleCols = getVisibleColumnEntries();
    const filteredRows = getFilteredRowEntries();
    if (visibleCols.length === 0 || filteredRows.length === 0) return;

    const { rows, isCapped, total } = getDemoExportSlice(filteredRows);
    const sanitizeTsv = (v) => String(v ?? '').replace(/\t/g, ' ').replace(/\r?\n/g, ' ');
    const lines = [];
    lines.push(visibleCols.map(({ col }) => sanitizeTsv(col.name)).join('\t'));
    for (const { row } of rows) {
      lines.push(visibleCols.map(({ idx }) => sanitizeTsv(row[idx])).join('\t'));
    }

    const ok = await copyTextToClipboard(lines.join('\n'));
    if (ok) {
      if (isCapped) {
        showToast(`Demo copied first ${DEMO_EXPORT_ROW_LIMIT} of ${total} rows \u2022 Get Pro for unlimited TSV copy!`, 'warning');
      } else {
        showToast(`Copied ${rows.length} rows as TSV (ready to paste in Excel / Notion / Airtable)`, 'success');
      }
    } else {
      showToast('Clipboard copy was blocked by your browser. Try Export CSV instead.', 'warning');
    }
  }

  function exportJson() {
    const visibleCols = getVisibleColumnEntries();
    const filteredRows = getFilteredRowEntries();
    if (visibleCols.length === 0 || filteredRows.length === 0) return;

    const { rows, isCapped, total } = getDemoExportSlice(filteredRows);
    const uniqueExportNames = getUniqueHeaders(visibleCols.map(({ col }) => col.name));
    const records = rows.map(({ row }) => {
      const obj = {};
      visibleCols.forEach(({ idx }, pos) => {
        obj[uniqueExportNames[pos]] = row[idx] !== undefined ? row[idx] : '';
      });
      return obj;
    });

    const jsonContent = JSON.stringify(records, null, 2);
    downloadFile(`snaptable-demo-${formatTimestamp()}.json`, jsonContent, 'application/json;charset=utf-8');
    if (isCapped) {
      showToast(`Demo exported first ${DEMO_EXPORT_ROW_LIMIT} of ${total} records \u2022 Upgrade to Pro for full JSON!`, 'warning');
    } else {
      showToast(`Exported ${records.length} records to JSON`, 'success');
    }
  }

  function exportMarkdown() {
    const visibleCols = getVisibleColumnEntries();
    const filteredRows = getFilteredRowEntries();
    if (visibleCols.length === 0 || filteredRows.length === 0) return;

    const { rows, isCapped, total } = getDemoExportSlice(filteredRows);
    const escapeMd = (v) =>
      String(v ?? '')
        .replace(/\|/g, '\\|')
        .replace(/\r?\n/g, '<br>');

    const headerLine = `| ${visibleCols.map(({ col }) => escapeMd(col.name)).join(' | ')} |`;
    const dividerLine = `| ${visibleCols.map(() => '---').join(' | ')} |`;
    const bodyLines = rows.map(
      ({ row }) => `| ${visibleCols.map(({ idx }) => escapeMd(row[idx])).join(' | ')} |`
    );

    const mdContent = [headerLine, dividerLine, ...bodyLines].join('\n') + '\n';
    downloadFile(`snaptable-demo-${formatTimestamp()}.md`, mdContent, 'text/markdown;charset=utf-8');
    if (isCapped) {
      showToast(`Demo exported first ${DEMO_EXPORT_ROW_LIMIT} of ${total} rows \u2022 Upgrade to Pro for unlimited Markdown!`, 'warning');
    } else {
      showToast(`Exported ${rows.length} rows to GFM Markdown`, 'success');
    }
  }

  /* ------------------------------------------------------------------------
     Saved Recipes (localStorage + JSON Export/Import)
     ------------------------------------------------------------------------ */
  function loadRecipesFromStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_RECIPES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.recipes = parsed;
          return;
        }
      }

      // Seed 1 starter recipe on first run only
      const alreadySeeded = window.localStorage.getItem(STORAGE_SEEDED_KEY);
      if (!alreadySeeded) {
        state.recipes = [
          {
            id: nextId('rcp'),
            name: 'E-Commerce Catalog Cleanup (Starter)',
            createdAt: new Date().toISOString(),
            renames: [{ originalName: 'Title', newName: 'Product Name' }],
            hiddenOriginalNames: ['Image URL'],
            steps: [
              { action: 'trimSpaces', colName: 'Product Name', originalColName: 'Title', summary: 'Title: Trim & Collapse Spaces' },
              { action: 'extractNumber', colName: 'Price', originalColName: 'Price', summary: 'Price: Extract Number / Price' },
              { action: 'roundPrice99', colName: 'Price', originalColName: 'Price', summary: 'Price: Round Price (.99)' }
            ]
          }
        ];
        saveRecipesToStorage();
        window.localStorage.setItem(STORAGE_SEEDED_KEY, '1');
      }
    } catch (_) {
      state.recipes = [];
    }
  }

  function saveRecipesToStorage() {
    try {
      window.localStorage.setItem(STORAGE_RECIPES_KEY, JSON.stringify(state.recipes));
    } catch (_) {
      showToast('Could not save recipes to localStorage.', 'warning');
    }
  }

  function buildCurrentRecipeDraft(name) {
    const renames = state.columns
      .filter((c) => c.name.trim() && c.name !== c.originalName)
      .map((c) => ({ originalName: c.originalName, newName: c.name }));

    const hiddenOriginalNames = state.columns
      .filter((c) => !c.visible)
      .map((c) => c.originalName);

    const steps = clonePipeline(state.pipelineLog);

    return {
      id: nextId('rcp'),
      name: name.trim(),
      createdAt: new Date().toISOString(),
      renames,
      hiddenOriginalNames,
      steps
    };
  }

  function saveCurrentRecipe() {
    const name = dom.recipeNameInput.value.trim();
    if (!name) {
      showToast('Enter a recipe name first.', 'warning');
      dom.recipeNameInput.focus();
      return;
    }

    const draft = buildCurrentRecipeDraft(name);
    const totalActions = draft.renames.length + draft.hiddenOriginalNames.length + draft.steps.length;
    if (totalActions === 0) {
      showToast('Rename/hide columns or run at least one cleaner before saving a recipe.', 'warning');
      return;
    }

    state.recipes.unshift(draft);
    saveRecipesToStorage();
    dom.recipeNameInput.value = '';
    renderRecipesDrawer();
    showToast(`Saved recipe "${draft.name}"`, 'success');
  }

  function findColumnIndexByRecipeRef(colName, originalColName) {
    const targets = [colName, originalColName]
      .filter(Boolean)
      .map((s) => normalizeForSignature(s));

    for (const target of targets) {
      const idx = state.columns.findIndex(
        (c) => normalizeForSignature(c.name) === target || normalizeForSignature(c.originalName) === target
      );
      if (idx !== -1) return idx;
    }
    return -1;
  }

  function applyRecipe(recipeId) {
    const recipe = state.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;

    if (state.columns.length === 0 || state.rows.length === 0) {
      showToast('Load a dataset before applying a recipe.', 'warning');
      return;
    }

    pushUndo(`Apply recipe: ${recipe.name}`);

    let appliedOps = 0;

    // 1. Apply column renames
    if (Array.isArray(recipe.renames)) {
      for (const item of recipe.renames) {
        const idx = findColumnIndexByRecipeRef(item.originalName, item.newName);
        if (idx !== -1 && item.newName && state.columns[idx].name !== item.newName) {
          state.columns[idx].name = item.newName;
          appliedOps += 1;
        }
      }
    }

    // 2. Apply visibility (hidden columns)
    if (Array.isArray(recipe.hiddenOriginalNames)) {
      for (const hiddenName of recipe.hiddenOriginalNames) {
        const idx = findColumnIndexByRecipeRef(hiddenName, hiddenName);
        if (idx !== -1 && state.columns[idx].visible) {
          state.columns[idx].visible = false;
          appliedOps += 1;
        }
      }
    }

    // 3. Replay ordered cleaner pipeline
    if (Array.isArray(recipe.steps)) {
      for (const step of recipe.steps) {
        const idx = findColumnIndexByRecipeRef(step.colName, step.originalColName);
        if (idx !== -1) {
          const res = runCleaner(step.action, idx, step.params || {}, {
            recordPipeline: true,
            pushUndoSnapshot: false,
            silent: true
          });
          if (res.changed > 0) appliedOps += 1;
        }
      }
    }

    renderAll();
    closeRecipesDrawer();

    if (appliedOps > 0) {
      showToast(`Applied "${recipe.name}" (${appliedOps} rule${appliedOps === 1 ? '' : 's'} executed)`, 'success');
    } else {
      showToast(`"${recipe.name}" had no matching columns or changes on this table.`, 'warning');
    }
  }

  function deleteRecipe(recipeId) {
    const idx = state.recipes.findIndex((r) => r.id === recipeId);
    if (idx === -1) return;
    const removed = state.recipes.splice(idx, 1)[0];
    saveRecipesToStorage();
    renderRecipesDrawer();
    showToast(`Deleted recipe "${removed.name}"`, 'info');
  }

  function exportRecipesJson() {
    if (state.recipes.length === 0) {
      showToast('No saved recipes to export.', 'warning');
      return;
    }
    const payload = {
      app: 'SnapTable Pro Offline Web Edition',
      version: 1,
      exportedAt: new Date().toISOString(),
      recipes: state.recipes
    };
    downloadFile(`snaptable-recipes-${formatTimestamp()}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    showToast(`Exported ${state.recipes.length} recipe${state.recipes.length === 1 ? '' : 's'} to JSON`, 'success');
  }

  async function importRecipesJsonFile(file) {
    try {
      const text = await readFileAsText(file);
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.recipes) ? parsed.recipes : null;
      if (!list) {
        showToast('Invalid recipes JSON file.', 'error');
        return;
      }

      let imported = 0;
      for (const item of list) {
        if (!item || typeof item.name !== 'string' || !item.name.trim()) continue;
        state.recipes.unshift({
          id: nextId('rcp'),
          name: item.name.trim(),
          createdAt: item.createdAt || new Date().toISOString(),
          renames: Array.isArray(item.renames) ? item.renames : [],
          hiddenOriginalNames: Array.isArray(item.hiddenOriginalNames) ? item.hiddenOriginalNames : [],
          steps: Array.isArray(item.steps) ? item.steps : []
        });
        imported += 1;
      }

      if (imported === 0) {
        showToast('No valid recipes found in that JSON file.', 'warning');
        return;
      }

      saveRecipesToStorage();
      renderRecipesDrawer();
      showToast(`Imported ${imported} recipe${imported === 1 ? '' : 's'}`, 'success');
    } catch (_) {
      showToast('Failed to parse recipes JSON file.', 'error');
    }
  }

  function openRecipesDrawer() {
    renderRecipesDrawer();
    dom.recipesBackdrop.classList.remove('hidden');
    dom.recipesDrawer.classList.remove('hidden');
    dom.recipesBackdrop.setAttribute('aria-hidden', 'false');
    dom.recipeNameInput.focus();
  }

  function closeRecipesDrawer() {
    dom.recipesBackdrop.classList.add('hidden');
    dom.recipesDrawer.classList.add('hidden');
    dom.recipesBackdrop.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     File Reader Helper & Multi-File Handler
     ------------------------------------------------------------------------ */
  function readFileAsText(file) {
    if (typeof file.text === 'function') {
      return file.text();
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('File read error'));
      reader.readAsText(file);
    });
  }

  async function handleFilesUpload(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const allowedExt = new Set(['html', 'htm', 'csv', 'tsv', 'json']);
    const validFiles = files.filter((f) => {
      const ext = f.name.includes('.') ? f.name.split('.').pop().toLowerCase() : '';
      return allowedExt.has(ext) || /^(text\/|application\/json)/.test(f.type);
    });

    if (validFiles.length === 0) {
      showToast('Unsupported file type. Drop .html, .htm, .csv, .tsv, or .json files.', 'warning');
      return;
    }

    if (validFiles.length === 1) {
      const file = validFiles[0];
      try {
        const text = await readFileAsText(file);
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext === 'html' || ext === 'htm') {
          ingestContent({ html: text, plain: text, fileName: file.name });
        } else {
          ingestContent({ html: '', plain: text, fileName: file.name });
        }
      } catch (_) {
        showToast(`Could not read "${file.name}".`, 'error');
      }
      return;
    }

    // Multi-file merge & deduplicate
    let totalAdded = 0;
    let totalSkipped = 0;
    let processed = 0;

    for (let i = 0; i < validFiles.length; i += 1) {
      const file = validFiles[i];
      const ext = file.name.split('.').pop().toLowerCase();
      try {
        const text = await readFileAsText(file);
        const stepMode = i === 0 && state.importMode === 'replace' ? 'replace' : 'append';
        const res = ingestContent({
          html: ext === 'html' || ext === 'htm' ? text : '',
          plain: text,
          fileName: file.name,
          forceMode: stepMode
        });
        if (res) {
          totalAdded += res.added;
          totalSkipped += res.skipped;
          processed += 1;
        }
      } catch (_) {
        // Continue merging remaining files
      }
    }

    if (processed > 0) {
      showToast(
        `Merged ${processed} files: ${totalAdded} rows loaded \u2022 ${totalSkipped} duplicates skipped`,
        'success'
      );
    }
  }

  /* ------------------------------------------------------------------------
     Rendering Functions
     ------------------------------------------------------------------------ */
  function renderDetectedBlocks() {
    if (!state.detectedBlocks || state.detectedBlocks.length === 0) {
      dom.detectedBlocksBar.classList.add('hidden');
      dom.detectedBlocksList.textContent = '';
      return;
    }

    dom.detectedBlocksBar.classList.remove('hidden');
    dom.sourceTypeBadge.textContent = state.sourceType || 'HTML';
    dom.detectedBlocksList.textContent = '';

    for (const block of state.detectedBlocks) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `block-chip${block.id === state.activeBlockId ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', block.id === state.activeBlockId ? 'true' : 'false');
      btn.textContent = block.label;
      btn.addEventListener('click', () => {
        if (block.id === state.activeBlockId) return;
        loadDatasetReplace(block.headers, block.rows, 'HTML', state.detectedBlocks, block.id);
        showToast(`Switched to ${block.label}`, 'info');
      });
      dom.detectedBlocksList.appendChild(btn);
    }
  }

  function renderColumnsPanel() {
    dom.colCountBadge.textContent = String(state.columns.length);
    dom.columnsList.textContent = '';

    if (state.columns.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-mini';
      empty.textContent = 'Load data to inspect and rename columns.';
      dom.columnsList.appendChild(empty);
    } else {
      state.columns.forEach((col) => {
        const item = document.createElement('div');
        item.className = `column-item${col.id === state.selectedColId ? ' selected' : ''}${col.visible ? '' : ' col-hidden'}`;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'col-checkbox';
        checkbox.checked = col.visible;
        checkbox.title = col.visible ? 'Hide column from preview and export' : 'Show column';
        checkbox.addEventListener('click', (e) => e.stopPropagation());
        checkbox.addEventListener('change', () => {
          col.visible = checkbox.checked;
          renderAll();
        });

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'col-rename-input';
        input.value = col.name;
        input.setAttribute('aria-label', `Rename column ${col.originalName}`);
        input.title = `Original header: ${col.originalName}`;
        input.addEventListener('focus', () => {
          if (state.selectedColId !== col.id) {
            state.selectedColId = col.id;
            renderCleanerControls();
            renderTableHeadersAndSelection();
            syncColumnItemSelection();
          }
        });
        input.addEventListener('input', () => {
          col.name = input.value;
          renderCleanerControls();
          renderTableHeadersAndSelection();
          renderExportBarState();
        });

        const dot = document.createElement('span');
        dot.className = 'col-active-dot';
        dot.setAttribute('aria-hidden', 'true');

        item.addEventListener('click', () => {
          state.selectedColId = col.id;
          renderColumnsPanel();
          renderCleanerControls();
          renderTable();
        });

        item.appendChild(checkbox);
        item.appendChild(input);
        item.appendChild(dot);
        dom.columnsList.appendChild(item);
      });
    }

    renderCleanerControls();
  }

  function syncColumnItemSelection() {
    const items = dom.columnsList.querySelectorAll('.column-item');
    state.columns.forEach((col, i) => {
      if (items[i]) {
        items[i].classList.toggle('selected', col.id === state.selectedColId);
      }
    });
  }

  function renderCleanerControls() {
    const hasData = state.columns.length > 0 && state.rows.length > 0;

    // Populate target select
    dom.cleanerTargetSelect.textContent = '';
    if (state.columns.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'No column selected';
      dom.cleanerTargetSelect.appendChild(opt);
      dom.cleanerTargetSelect.disabled = true;
    } else {
      if (!state.selectedColId || !state.columns.some((c) => c.id === state.selectedColId)) {
        state.selectedColId = state.columns[0].id;
      }
      for (const col of state.columns) {
        const opt = document.createElement('option');
        opt.value = col.id;
        opt.textContent = col.name || col.originalName;
        if (col.id === state.selectedColId) opt.selected = true;
        dom.cleanerTargetSelect.appendChild(opt);
      }
      dom.cleanerTargetSelect.disabled = false;
    }

    dom.cleanerButtons.forEach((btn) => {
      btn.disabled = !hasData;
    });
    dom.inputPrefix.disabled = !hasData;
    dom.inputSuffix.disabled = !hasData;
    dom.btnApplyAffix.disabled = !hasData;

    dom.btnUndo.disabled = state.undoStack.length === 0;
    dom.undoCount.textContent = state.undoStack.length > 0 ? `(${state.undoStack.length})` : '';
  }

  function renderTableHeadersAndSelection() {
    const visibleCols = getVisibleColumnEntries();
    if (visibleCols.length === 0) return;

    dom.previewThead.textContent = '';
    const tr = document.createElement('tr');

    const thNum = document.createElement('th');
    thNum.className = 'row-num-col';
    thNum.textContent = '#';
    tr.appendChild(thNum);

    for (const { col } of visibleCols) {
      const th = document.createElement('th');
      th.className = `col-header-clickable${col.id === state.selectedColId ? ' col-header-selected' : ''}`;
      th.textContent = col.name || col.originalName;
      th.title = 'Click to target this column in Deterministic Cleaners';
      th.addEventListener('click', () => {
        state.selectedColId = col.id;
        renderColumnsPanel();
        renderTable();
      });
      tr.appendChild(th);
    }

    const thAct = document.createElement('th');
    thAct.className = 'row-act-col';
    thAct.textContent = '';
    thAct.title = 'Delete row';
    tr.appendChild(thAct);

    dom.previewThead.appendChild(tr);
  }

  function renderTable() {
    const hasData = state.columns.length > 0 && state.rows.length > 0;
    const visibleCols = getVisibleColumnEntries();
    const filteredEntries = getFilteredRowEntries();

    // Stats & toolbar controls
    if (state.searchQuery.trim() && hasData) {
      dom.statRows.textContent = `${filteredEntries.length} / ${state.rows.length}`;
    } else {
      dom.statRows.textContent = String(state.rows.length);
    }
    dom.statCols.textContent = `${visibleCols.length} / ${state.columns.length}`;
    dom.statDupes.textContent = String(state.duplicatesSkipped);

    dom.searchFilter.disabled = !hasData;
    dom.btnClearSearch.classList.toggle('hidden', !state.searchQuery);
    dom.btnDedupeRows.disabled = !hasData;
    dom.btnClearData.disabled = !hasData && state.columns.length === 0;

    renderExportBarState();

    if (!hasData || visibleCols.length === 0) {
      dom.previewEmptyState.classList.remove('hidden');
      dom.previewTableWrap.classList.add('hidden');
      dom.previewTruncationBar.classList.add('hidden');
      if (hasData && visibleCols.length === 0) {
        dom.previewEmptyState.querySelector('h3').textContent = 'All columns are hidden';
        dom.previewEmptyState.querySelector('p').textContent = 'Click "Show All" in the Columns panel to display your table again.';
      } else {
        dom.previewEmptyState.querySelector('h3').textContent = 'No table loaded yet';
        dom.previewEmptyState.querySelector('p').innerHTML =
          'Press <kbd>Ctrl+V</kbd> to paste copied webpage cards or tables, drop local files, or press <kbd>1</kbd>&ndash;<kbd>4</kbd> to load a sample dataset.';
      }
      return;
    }

    dom.previewEmptyState.classList.add('hidden');
    dom.previewTableWrap.classList.remove('hidden');

    renderTableHeadersAndSelection();

    dom.previewTbody.textContent = '';

    const displayLimit = state.showAllRows ? filteredEntries.length : Math.min(filteredEntries.length, INITIAL_RENDER_ROW_LIMIT);
    const fragment = document.createDocumentFragment();

    if (filteredEntries.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = visibleCols.length + 2;
      td.style.textAlign = 'center';
      td.style.padding = '32px';
      td.style.color = '#94a3b8';
      td.textContent = `No rows match "${state.searchQuery}".`;
      tr.appendChild(td);
      fragment.appendChild(tr);
    } else {
      for (let i = 0; i < displayLimit; i += 1) {
        const { row, rowIdx } = filteredEntries[i];
        const tr = document.createElement('tr');

        const tdNum = document.createElement('td');
        tdNum.className = 'row-num-col';
        tdNum.textContent = String(rowIdx + 1);
        tr.appendChild(tdNum);

        for (const { col, idx } of visibleCols) {
          const td = document.createElement('td');
          const rawVal = row[idx] !== undefined ? String(row[idx]) : '';
          const displayVal = rawVal.replace(/\r?\n/g, ' \u21B5 ');

          if (col.id === state.selectedColId) {
            td.classList.add('cell-selected-col');
          }
          if (!rawVal.trim()) {
            td.classList.add('cell-empty');
            td.textContent = '\u2014';
          } else {
            td.textContent = displayVal;
            td.title = rawVal;
          }
          tr.appendChild(td);
        }

        const tdAct = document.createElement('td');
        tdAct.className = 'row-act-col';
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'row-delete-btn';
        delBtn.title = `Delete row #${rowIdx + 1}`;
        delBtn.setAttribute('aria-label', `Delete row ${rowIdx + 1}`);
        delBtn.textContent = '\u00D7';
        delBtn.addEventListener('click', () => {
          pushUndo(`Delete row #${rowIdx + 1}`);
          state.rows.splice(rowIdx, 1);
          renderAll();
        });
        tdAct.appendChild(delBtn);
        tr.appendChild(tdAct);

        fragment.appendChild(tr);
      }
    }

    dom.previewTbody.appendChild(fragment);

    if (filteredEntries.length > displayLimit) {
      dom.previewTruncationBar.classList.remove('hidden');
      dom.previewTruncationText.textContent = `Showing first ${displayLimit} of ${filteredEntries.length} rows for instant scrolling (exports always include all ${filteredEntries.length} rows).`;
    } else {
      dom.previewTruncationBar.classList.add('hidden');
    }
  }

  function renderExportBarState() {
    const visibleCols = getVisibleColumnEntries();
    const filteredRows = getFilteredRowEntries();
    const canExport = visibleCols.length > 0 && filteredRows.length > 0;

    dom.btnExportCsv.disabled = !canExport;
    dom.btnCopyTsv.disabled = !canExport;
    dom.btnExportJson.disabled = !canExport;
    dom.btnExportMd.disabled = !canExport;

    if (!canExport) {
      dom.exportMeta.textContent = 'Ready when data is loaded';
    } else if (filteredRows.length > DEMO_EXPORT_ROW_LIMIT) {
      dom.exportMeta.textContent = `Free Demo: exports first ${DEMO_EXPORT_ROW_LIMIT} of ${filteredRows.length} rows \u00D7 ${visibleCols.length} cols`;
    } else if (state.searchQuery.trim()) {
      dom.exportMeta.textContent = `Exporting ${filteredRows.length} filtered rows \u00D7 ${visibleCols.length} visible columns`;
    } else {
      dom.exportMeta.textContent = `Ready: ${filteredRows.length} rows \u00D7 ${visibleCols.length} visible columns`;
    }
  }

  function renderRecipesDrawer() {
    dom.recipesCountBadge.textContent = String(state.recipes.length);

    // Current pipeline preview
    dom.currentPipelineSummary.textContent = '';
    const renames = state.columns.filter((c) => c.name.trim() && c.name !== c.originalName);
    const hidden = state.columns.filter((c) => !c.visible);

    const tags = [];
    renames.forEach((c) => tags.push(`Rename: ${c.originalName} \u2192 ${c.name}`));
    hidden.forEach((c) => tags.push(`Hide: ${c.originalName}`));
    state.pipelineLog.forEach((step) => tags.push(step.summary || `${step.colName}: ${step.action}`));

    if (tags.length === 0) {
      const hint = document.createElement('span');
      hint.className = 'muted-hint';
      hint.textContent = 'Rename/hide columns or run cleaners to build a reusable recipe.';
      dom.currentPipelineSummary.appendChild(hint);
    } else {
      tags.forEach((label) => {
        const tag = document.createElement('span');
        tag.className = 'step-tag';
        tag.textContent = label;
        dom.currentPipelineSummary.appendChild(tag);
      });
    }

    // Saved recipes list
    dom.recipesList.textContent = '';
    if (state.recipes.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-mini';
      empty.textContent = 'No saved recipes yet. Build a pipeline above and save it for 1-click reuse.';
      dom.recipesList.appendChild(empty);
      return;
    }

    for (const recipe of state.recipes) {
      const card = document.createElement('div');
      card.className = 'recipe-card';

      const top = document.createElement('div');
      top.className = 'recipe-card-top';

      const info = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'recipe-name';
      title.textContent = recipe.name;

      const renameCount = (recipe.renames || []).length;
      const hiddenCount = (recipe.hiddenOriginalNames || []).length;
      const stepCount = (recipe.steps || []).length;
      const dateText = recipe.createdAt ? new Date(recipe.createdAt).toLocaleDateString() : '';

      const meta = document.createElement('div');
      meta.className = 'recipe-meta';
      meta.textContent = `${stepCount} cleaner${stepCount === 1 ? '' : 's'} \u2022 ${renameCount} rename${renameCount === 1 ? '' : 's'} \u2022 ${hiddenCount} hidden${dateText ? ` \u2022 ${dateText}` : ''}`;

      info.appendChild(title);
      info.appendChild(meta);

      const actions = document.createElement('div');
      actions.className = 'recipe-actions';

      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'btn btn-primary btn-xs';
      applyBtn.textContent = 'Apply';
      applyBtn.addEventListener('click', () => applyRecipe(recipe.id));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-ghost btn-xs';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => deleteRecipe(recipe.id));

      actions.appendChild(applyBtn);
      actions.appendChild(delBtn);

      top.appendChild(info);
      top.appendChild(actions);
      card.appendChild(top);

      // Step preview pills
      const tagWrap = document.createElement('div');
      tagWrap.className = 'pipeline-tags';
      const summaryItems = [];
      (recipe.renames || []).forEach((r) => summaryItems.push(`${r.originalName} \u2192 ${r.newName}`));
      (recipe.hiddenOriginalNames || []).forEach((h) => summaryItems.push(`Hide ${h}`));
      (recipe.steps || []).forEach((s) => summaryItems.push(s.summary || `${s.colName}: ${s.action}`));

      summaryItems.slice(0, 8).forEach((label) => {
        const tag = document.createElement('span');
        tag.className = 'step-tag';
        tag.textContent = label;
        tagWrap.appendChild(tag);
      });
      if (summaryItems.length > 8) {
        const more = document.createElement('span');
        more.className = 'step-tag';
        more.textContent = `+${summaryItems.length - 8} more`;
        tagWrap.appendChild(more);
      }

      card.appendChild(tagWrap);
      dom.recipesList.appendChild(card);
    }
  }

  function renderImportMode() {
    dom.modeReplace.classList.toggle('active', state.importMode === 'replace');
    dom.modeAppend.classList.toggle('active', state.importMode === 'append');
  }

  function renderAll() {
    renderImportMode();
    renderDetectedBlocks();
    renderColumnsPanel();
    renderTable();
    dom.recipesCountBadge.textContent = String(state.recipes.length);
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function scrollToSection(elementId, offset = 96) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  function bindEvents() {
    // Landing Hero CTAs (smooth-scroll without scrollIntoView)
    const btnHeroTrySample = document.getElementById('btn-hero-try-sample');
    if (btnHeroTrySample) {
      btnHeroTrySample.addEventListener('click', () => {
        if (state.rows.length === 0) {
          state.importMode = 'replace';
          renderImportMode();
          ingestContent({ html: SAMPLES.cardsPage1, plain: '', forceMode: 'replace' });
        }
        scrollToSection('workspace', 92);
      });
    }

    const btnHeroPaste = document.getElementById('btn-hero-paste');
    if (btnHeroPaste) {
      btnHeroPaste.addEventListener('click', () => {
        if (dom.inputHubBody.classList.contains('hidden')) {
          dom.inputHubBody.classList.remove('hidden');
          dom.btnToggleInputHub.textContent = 'Collapse Input';
          dom.btnToggleInputHub.setAttribute('aria-expanded', 'true');
        }
        scrollToSection('workspace', 92);
        window.setTimeout(() => {
          dom.pasteZone.focus({ preventScroll: true });
          dom.pasteZone.classList.add('flash-active');
          window.setTimeout(() => dom.pasteZone.classList.remove('flash-active'), 650);
        }, 280);
      });
    }

    // Import Mode Toggle
    dom.modeReplace.addEventListener('click', () => {
      state.importMode = 'replace';
      renderImportMode();
    });

    dom.modeAppend.addEventListener('click', () => {
      state.importMode = 'append';
      renderImportMode();
    });

    // Collapse/Expand Input Hub
    dom.btnToggleInputHub.addEventListener('click', () => {
      const collapsed = dom.inputHubBody.classList.toggle('hidden');
      dom.btnToggleInputHub.textContent = collapsed ? 'Expand Input' : 'Collapse Input';
      dom.btnToggleInputHub.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });

    // Global Smart Paste Handler (Ctrl+V anywhere outside editable fields)
    document.addEventListener('paste', (e) => {
      const active = document.activeElement;
      const isEditable =
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.isContentEditable);

      if (isEditable) return;

      const clipboard = e.clipboardData;
      if (!clipboard) return;

      const html = clipboard.getData('text/html') || '';
      const plain = clipboard.getData('text/plain') || '';
      if (!html && !plain) return;

      e.preventDefault();
      dom.pasteZone.classList.add('flash-active');
      window.setTimeout(() => dom.pasteZone.classList.remove('flash-active'), 420);

      ingestContent({ html, plain });
    });

    // Clicking paste zone focuses it as visual hint
    dom.pasteZone.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      dom.pasteZone.focus();
    });

    // Raw HTML/CSV/JSON Textarea Toggle
    dom.btnToggleRaw.addEventListener('click', () => {
      const hidden = dom.rawPastePanel.classList.toggle('hidden');
      dom.btnToggleRaw.setAttribute('aria-expanded', hidden ? 'false' : 'true');
      if (!hidden) dom.rawPasteInput.focus();
    });

    dom.btnParseRaw.addEventListener('click', () => {
      const raw = dom.rawPasteInput.value;
      if (!raw.trim()) {
        showToast('Paste HTML, CSV, TSV, or JSON into the box first.', 'warning');
        return;
      }
      ingestContent({ html: '', plain: raw });
    });

    dom.btnClearRaw.addEventListener('click', () => {
      dom.rawPasteInput.value = '';
      dom.rawPasteInput.focus();
    });

    // Drag & Drop + Multi-File Picker
    dom.btnBrowseFiles.addEventListener('click', () => {
      dom.fileInput.value = '';
      dom.fileInput.click();
    });

    dom.fileInput.addEventListener('change', (e) => {
      handleFilesUpload(e.target.files);
    });

    ['dragenter', 'dragover'].forEach((evtName) => {
      dom.dropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dom.dropZone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach((evtName) => {
      dom.dropZone.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dom.dropZone.classList.remove('drag-over');
      });
    });

    dom.dropZone.addEventListener('drop', (e) => {
      if (e.dataTransfer && e.dataTransfer.files) {
        handleFilesUpload(e.dataTransfer.files);
      }
    });

    // 1-Click Sample Dataset Buttons
    dom.btnSampleCardsP1.addEventListener('click', () => {
      state.importMode = 'replace';
      renderImportMode();
      ingestContent({ html: SAMPLES.cardsPage1, plain: '', forceMode: 'replace' });
    });

    dom.btnSampleCardsP2.addEventListener('click', () => {
      state.importMode = 'append';
      renderImportMode();
      ingestContent({ html: SAMPLES.cardsPage2, plain: '', forceMode: 'append' });
    });

    dom.btnSampleComplexTable.addEventListener('click', () => {
      state.importMode = 'replace';
      renderImportMode();
      ingestContent({ html: SAMPLES.complexTable, plain: '', forceMode: 'replace' });
    });

    dom.btnSampleMessyCsv.addEventListener('click', () => {
      state.importMode = 'replace';
      renderImportMode();
      ingestContent({ html: '', plain: SAMPLES.messyCsv, fileName: 'supplier-catalog.csv', forceMode: 'replace' });
    });

    // Column Header Quick Actions
    dom.btnShowAllCols.addEventListener('click', () => {
      if (state.columns.length === 0) return;
      state.columns.forEach((c) => {
        c.visible = true;
      });
      renderAll();
    });

    dom.btnResetColNames.addEventListener('click', () => {
      if (state.columns.length === 0) return;
      pushUndo('Reset column names');
      state.columns.forEach((c) => {
        c.name = c.originalName;
      });
      renderAll();
      showToast('Column names reset to original headers.', 'info');
    });

    // Cleaner Target Select & Buttons
    dom.cleanerTargetSelect.addEventListener('change', () => {
      state.selectedColId = dom.cleanerTargetSelect.value || null;
      renderColumnsPanel();
      renderTable();
    });

    dom.cleanerButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-cleaner');
        const colIdx = getSelectedColumnIndex();
        if (colIdx === -1) return;
        runCleaner(action, colIdx);
      });
    });

    dom.btnApplyAffix.addEventListener('click', () => {
      const colIdx = getSelectedColumnIndex();
      if (colIdx === -1) return;
      const prefix = dom.inputPrefix.value;
      const suffix = dom.inputSuffix.value;
      if (!prefix && !suffix) {
        showToast('Enter a prefix or suffix first.', 'warning');
        dom.inputPrefix.focus();
        return;
      }
      runCleaner('addAffix', colIdx, { prefix, suffix });
    });

    dom.btnUndo.addEventListener('click', undoLastAction);

    // Search, Dedupe, Clear, Show All Rows
    dom.searchFilter.addEventListener('input', () => {
      state.searchQuery = dom.searchFilter.value;
      state.showAllRows = false;
      renderTable();
    });

    dom.btnClearSearch.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchFilter.value = '';
      renderTable();
      dom.searchFilter.focus();
    });

    dom.btnDedupeRows.addEventListener('click', removeDuplicateRowsManual);

    dom.btnClearData.addEventListener('click', () => {
      if (state.columns.length === 0 && state.rows.length === 0) return;
      pushUndo('Clear dataset');
      state.sourceType = '';
      state.detectedBlocks = [];
      state.activeBlockId = null;
      state.columns = [];
      state.rows = [];
      state.selectedColId = null;
      state.duplicatesSkipped = 0;
      state.searchQuery = '';
      state.showAllRows = false;
      state.pipelineLog = [];
      dom.searchFilter.value = '';
      renderAll();
      showToast('Workspace cleared (click Undo to restore).', 'info');
    });

    dom.btnShowAllRows.addEventListener('click', () => {
      state.showAllRows = true;
      renderTable();
    });

    // Export Actions
    dom.btnExportCsv.addEventListener('click', exportCsv);
    dom.btnCopyTsv.addEventListener('click', copyTsv);
    dom.btnExportJson.addEventListener('click', exportJson);
    dom.btnExportMd.addEventListener('click', exportMarkdown);

    // Saved Recipes Drawer
    dom.btnOpenRecipes.addEventListener('click', openRecipesDrawer);
    dom.btnCloseRecipes.addEventListener('click', closeRecipesDrawer);
    dom.recipesBackdrop.addEventListener('click', closeRecipesDrawer);

    dom.btnSaveRecipe.addEventListener('click', saveCurrentRecipe);
    dom.recipeNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveCurrentRecipe();
      }
    });

    dom.btnClearPipeline.addEventListener('click', () => {
      state.pipelineLog = [];
      renderRecipesDrawer();
      showToast('Cleared current session pipeline log.', 'info');
    });

    dom.btnExportRecipes.addEventListener('click', exportRecipesJson);
    dom.btnImportRecipes.addEventListener('click', () => {
      dom.recipesFileInput.value = '';
      dom.recipesFileInput.click();
    });
    dom.recipesFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importRecipesJsonFile(file);
    });

    // Keyboard shortcuts (Escape closes drawer; Ctrl/Cmd+Z triggers Undo; 1-4 load samples; / focuses search)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dom.recipesDrawer.classList.contains('hidden')) {
        closeRecipesDrawer();
        return;
      }

      const active = document.activeElement;
      const isEditable =
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable);

      if (isEditable) return;

      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z') {
        if (state.undoStack.length > 0) {
          e.preventDefault();
          undoLastAction();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '/' && !dom.searchFilter.disabled) {
        e.preventDefault();
        dom.searchFilter.focus();
        return;
      }

      if (e.key === '1') {
        dom.btnSampleCardsP1.click();
      } else if (e.key === '2') {
        dom.btnSampleCardsP2.click();
      } else if (e.key === '3') {
        dom.btnSampleComplexTable.click();
      } else if (e.key === '4') {
        dom.btnSampleMessyCsv.click();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Motion Choreography & Liquid Glass Interactive Effects
     ------------------------------------------------------------------------ */
  function triggerColumnFlash() {
    if (!dom.previewTableWrap) return;
    dom.previewTableWrap.classList.remove('col-flash-active');
    void dom.previewTableWrap.offsetWidth;
    dom.previewTableWrap.classList.add('col-flash-active');
    window.clearTimeout(triggerColumnFlash._timer);
    triggerColumnFlash._timer = window.setTimeout(() => {
      dom.previewTableWrap.classList.remove('col-flash-active');
    }, 660);
  }

  function triggerDatasetFeedback(hasSkippedDupes) {
    if (dom.previewTbody) {
      dom.previewTbody.classList.remove('rows-cascade-active');
      void dom.previewTbody.offsetWidth;
      dom.previewTbody.classList.add('rows-cascade-active');
      window.clearTimeout(triggerDatasetFeedback._rowTimer);
      triggerDatasetFeedback._rowTimer = window.setTimeout(() => {
        dom.previewTbody.classList.remove('rows-cascade-active');
      }, 480);
    }

    const popPill = (el) => {
      if (!el) return;
      const pill = el.closest('.stat-pill');
      if (!pill) return;
      pill.classList.remove('stat-pop');
      void pill.offsetWidth;
      pill.classList.add('stat-pop');
    };
    popPill(dom.statRows);
    if (hasSkippedDupes) popPill(dom.statDupes);
  }

  function initMotionEffects() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // 1. Staggered Entrance Reveals via IntersectionObserver
    const revealGroups = [
      { selector: '.hero-copy-col, .hero-visual-col', step: 90 },
      { selector: '.guide-card', step: 75 },
      { selector: '.workspace-bezel', step: 0 },
      { selector: '.bento-card', step: 70 }
    ];

    const allTargets = [];
    revealGroups.forEach(({ selector, step }) => {
      const nodes = document.querySelectorAll(selector);
      nodes.forEach((node, idx) => {
        node.classList.add('reveal-item');
        node.style.setProperty('--stagger', `${idx * step}ms`);
        allTargets.push(node);
      });
    });

    document.documentElement.classList.add('motion-ready');

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      allTargets.forEach((el) => io.observe(el));
    } else {
      allTargets.forEach((el) => el.classList.add('is-revealed'));
    }

    // 2. Cursor-Tracking Liquid Glass Specular Glare + Hero 3D Tilt
    const glareCards = document.querySelectorAll('.showcase-stage, .guide-card, .bento-card');
    glareCards.forEach((card) => {
      const isStage = card.classList.contains('showcase-stage');
      let rafId = 0;

      card.addEventListener('pointermove', (e) => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mx', `${x.toFixed(1)}px`);
          card.style.setProperty('--my', `${y.toFixed(1)}px`);

          if (isStage && rect.width > 0 && rect.height > 0) {
            const nx = (x / rect.width - 0.5) * 2;
            const ny = (y / rect.height - 0.5) * 2;
            card.style.setProperty('--rx', `${(-ny * 2.2).toFixed(2)}deg`);
            card.style.setProperty('--ry', `${(nx * 2.6).toFixed(2)}deg`);
          }
        });
      });

      if (isStage) {
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  function init() {
    loadRecipesFromStorage();
    bindEvents();
    ingestContent({ html: SAMPLES.cardsPage1, plain: '', forceMode: 'replace', silent: true });
    renderAll();
    initMotionEffects();
  }

  init();
})();
