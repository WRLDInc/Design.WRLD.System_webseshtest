/* @ds-bundle: {"format":4,"namespace":"WRLDTechDesignSystemRemix_6276ea","components":[{"name":"Lockup","sourcePath":"ui_kits/_shared/Lockup.jsx"},{"name":"AgentDetail","sourcePath":"ui_kits/wrld-ai/AgentDetail.jsx"},{"name":"AgentList","sourcePath":"ui_kits/wrld-ai/AgentList.jsx"},{"name":"RunHistory","sourcePath":"ui_kits/wrld-ai/RunHistory.jsx"},{"name":"Sidebar","sourcePath":"ui_kits/wrld-ai/Sidebar.jsx"},{"name":"StatCard","sourcePath":"ui_kits/wrld-ai/StatCard.jsx"},{"name":"TopBar","sourcePath":"ui_kits/wrld-ai/TopBar.jsx"},{"name":"Button","sourcePath":"ui_kits/wrld-tech/Button.jsx"},{"name":"CTA","sourcePath":"ui_kits/wrld-tech/CTA.jsx"},{"name":"Eyebrow","sourcePath":"ui_kits/wrld-tech/Eyebrow.jsx"},{"name":"Footer","sourcePath":"ui_kits/wrld-tech/Footer.jsx"},{"name":"Header","sourcePath":"ui_kits/wrld-tech/Header.jsx"},{"name":"Hero","sourcePath":"ui_kits/wrld-tech/Hero.jsx"},{"name":"ServicesGrid","sourcePath":"ui_kits/wrld-tech/ServicesGrid.jsx"},{"name":"ValuesStrip","sourcePath":"ui_kits/wrld-tech/ValuesStrip.jsx"}],"sourceHashes":{"doc-page.js":"371bab66f42d","styleguide/tweaks-panel.jsx":"57fac7f3caf9","ui_kits/_shared/Lockup.jsx":"0788f803e476","ui_kits/wrld-ai/AgentDetail.jsx":"b8802241c42b","ui_kits/wrld-ai/AgentList.jsx":"fd556cea7ab8","ui_kits/wrld-ai/RunHistory.jsx":"3884edd6598d","ui_kits/wrld-ai/Sidebar.jsx":"78381d580953","ui_kits/wrld-ai/StatCard.jsx":"a947957ae150","ui_kits/wrld-ai/TopBar.jsx":"cad6359569a8","ui_kits/wrld-tech/Button.jsx":"237884ba4310","ui_kits/wrld-tech/CTA.jsx":"524f2ca63191","ui_kits/wrld-tech/Eyebrow.jsx":"bbf587253c14","ui_kits/wrld-tech/Footer.jsx":"032ecfba508b","ui_kits/wrld-tech/Header.jsx":"516be493f364","ui_kits/wrld-tech/Hero.jsx":"675fb1562475","ui_kits/wrld-tech/ServicesGrid.jsx":"c302bc0eb9d0","ui_kits/wrld-tech/ValuesStrip.jsx":"e1c59922e2d5"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WRLDTechDesignSystemRemix_6276ea = window.WRLDTechDesignSystemRemix_6276ea || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "doc-page.js", error: String((e && e.message) || e) }); }

// styleguide/tweaks-panel.jsx
try { (() => {
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;width:100%;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;

  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}
function TweakColor({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
    type: "color",
    className: "twk-swatch",
    value: value,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "styleguide/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/_shared/Lockup.jsx
try { (() => {
// Canonical WRLD lockup. Mark + wordmark + optional right-aligned sub-brand label.
// `sub` can be a string (always shown) or null/undefined (hidden).
// `theme`: "auto" (default) follows the document theme — black mark on light
//   surfaces, white mark on dark. Pin "dark"/"light" only when the surface under
//   it is pinned too (a specimen plate, a permanently dark hero).
// `animated` (boolean): when true, sub-label fades + wordmark nudges up smoothly when sub is set.
//   Use `animated` for nav lockups that morph on hover. Static lockups (footer, sub-cards) leave it off.
function useDocTheme() {
  const [mode, setMode] = React.useState('light');
  React.useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const read = () => {
      const attr = root.getAttribute('data-theme');
      setMode(attr === 'dark' || (!attr || attr === 'auto') && mq.matches ? 'dark' : 'light');
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
    mq.addEventListener('change', read);
    return () => {
      mo.disconnect();
      mq.removeEventListener('change', read);
    };
  }, []);
  return mode;
}
function Lockup({
  sub,
  theme = 'auto',
  size = 24,
  animated = false,
  style
}) {
  const docTheme = useDocTheme();
  // The prop names the MARK's ink: "light" = white mark, for dark surfaces.
  const ink = theme === 'auto' ? docTheme === 'dark' ? 'light' : 'dark' : theme;
  const markSrc = ink === 'light' ? '../../assets/logos/wrld-mark-white.png' : '../../assets/logos/wrld-mark-black.png';
  const fg = ink === 'light' ? '#fff' : '#000';
  const subFg = ink === 'light' ? '#a1a1aa' : '#52525b';
  const hasSub = !!sub;

  // Animated mode: text column has a fixed reserved height (wordmark + sub line) and
  // we shift the wordmark up by half a sub-line when sub appears, so it visually
  // re-centers around the mark instead of jumping.
  const subLineH = size * 0.5 + 4;
  const wordmarkY = animated ? hasSub ? -subLineH / 2 : 0 : 0;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      lineHeight: 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: markSrc,
    alt: "WRLD",
    style: {
      height: size * 1.7,
      width: size * 1.7,
      objectFit: 'contain',
      flexShrink: 0,
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      flexDirection: 'column',
      paddingRight: '4.2em',
      lineHeight: 1,
      height: animated ? size + subLineH : 'auto',
      justifyContent: animated ? 'flex-start' : 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 700,
      fontSize: size,
      letterSpacing: '0.04em',
      color: fg,
      transform: `translateY(${wordmarkY}px)`,
      transition: animated ? 'transform 280ms cubic-bezier(.2,.8,.2,1)' : 'none',
      marginTop: animated ? subLineH / 2 : 0
    }
  }, "WRLD"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 500,
      fontSize: size * 0.5,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: subFg,
      marginTop: 4,
      opacity: animated ? hasSub ? 1 : 0 : hasSub ? 1 : 0,
      transform: animated ? `translateY(${hasSub ? 0 : -4}px)` : 'none',
      transition: animated ? 'opacity 220ms ease, transform 280ms cubic-bezier(.2,.8,.2,1)' : 'none',
      height: animated ? subLineH : hasSub ? 'auto' : 0,
      display: animated ? 'block' : hasSub ? 'block' : 'none',
      pointerEvents: 'none'
    }
  }, sub || '')));
}
window.Lockup = Lockup;
Object.assign(__ds_scope, { Lockup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_shared/Lockup.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/AgentDetail.jsx
try { (() => {
function AgentDetail({
  agent,
  runs
}) {
  if (!agent) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      marginBottom: 8
    }
  }, "Agent \xB7 ", agent.id), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      letterSpacing: '-0.02em',
      margin: 0,
      marginBottom: 8
    }
  }, agent.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--fg-muted)',
      maxWidth: 640,
      margin: 0,
      lineHeight: 1.55
    }
  }, agent.description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      padding: '8px 14px',
      borderRadius: 4,
      border: '1px solid var(--border-strong)',
      background: 'transparent',
      color: 'var(--fg)',
      cursor: 'pointer'
    }
  }, "Edit prompt"), /*#__PURE__*/React.createElement("button", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      padding: '8px 14px',
      borderRadius: 4,
      border: '1px solid var(--fg)',
      background: 'var(--fg)',
      color: 'var(--fg-inverse)',
      cursor: 'pointer'
    }
  }, "Run now"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Runs \xB7 30d",
    value: "284",
    delta: "12% wow",
    deltaPositive: true
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Avg duration",
    value: "3.2s",
    delta: "0.4s wow",
    deltaPositive: true
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Success rate",
    value: "98.6%",
    delta: "0.2pp wow",
    deltaPositive: true
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Cost \xB7 30d",
    value: "$14.20",
    delta: "2% wow"
  })), /*#__PURE__*/React.createElement(RunHistory, {
    runs: runs
  }));
}
window.AgentDetail = AgentDetail;
Object.assign(__ds_scope, { AgentDetail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/AgentDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/AgentList.jsx
try { (() => {
function AgentRow({
  agent,
  active,
  onSelect
}) {
  const [hover, setHover] = React.useState(false);
  const statusColor = {
    healthy: 'var(--status-success)',
    degraded: 'var(--status-warning)',
    off: 'var(--fg-subtle)'
  }[agent.status];
  return /*#__PURE__*/React.createElement("div", {
    onClick: () => onSelect(agent.id),
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '16px 20px',
      borderRadius: 8,
      border: '1px solid var(--border)',
      background: active ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
      cursor: 'pointer',
      transition: 'all 200ms cubic-bezier(.2,.8,.2,1)',
      boxShadow: hover && !active ? 'var(--shadow-md), var(--shadow-accent-secondary)' : 'none',
      transform: hover && !active ? 'translateY(-1px)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 4,
      background: 'var(--bg-muted)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": agent.icon,
    style: {
      width: 18,
      height: 18
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 14
    }
  }, agent.name), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      background: statusColor,
      borderRadius: 99
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--fg-muted)',
      marginTop: 2
    }
  }, agent.summary)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--fg-muted)',
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", null, agent.runs, " runs"), /*#__PURE__*/React.createElement("div", null, agent.lastRun)));
}
function AgentList({
  agents,
  activeId,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, agents.map(a => /*#__PURE__*/React.createElement(AgentRow, {
    key: a.id,
    agent: a,
    active: activeId === a.id,
    onSelect: onSelect
  })));
}
window.AgentList = AgentList;
window.AgentRow = AgentRow;
Object.assign(__ds_scope, { AgentList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/AgentList.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/RunHistory.jsx
try { (() => {
function RunHistory({
  runs
}) {
  const statusBg = {
    success: {
      bg: '#ecfdf5',
      fg: '#065f46',
      dot: 'var(--status-success)'
    },
    running: {
      bg: 'var(--bg-muted)',
      fg: 'var(--fg)',
      dot: 'var(--accent-secondary)'
    },
    failed: {
      bg: '#fef2f2',
      fg: '#991b1b',
      dot: 'var(--status-danger)'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg-subtle)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 14
    }
  }, "Recent runs"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--fg-muted)'
    }
  }, "last 24h")), /*#__PURE__*/React.createElement("div", null, runs.map((r, i) => {
    const s = statusBg[r.status];
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'grid',
        gridTemplateColumns: '120px 1fr 100px 80px',
        gap: 16,
        alignItems: 'center',
        padding: '12px 20px',
        borderTop: i === 0 ? 'none' : '1px solid var(--border)',
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '2px 8px',
        borderRadius: 9999,
        fontSize: 11,
        fontWeight: 500,
        background: s.bg,
        color: s.fg,
        width: 'fit-content'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        background: s.dot,
        borderRadius: 99
      }
    }), r.status), /*#__PURE__*/React.createElement("div", {
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, r.summary), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        color: 'var(--fg-muted)'
      }
    }, r.duration), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        color: 'var(--fg-muted)',
        textAlign: 'right'
      }
    }, r.time));
  })));
}
window.RunHistory = RunHistory;
Object.assign(__ds_scope, { RunHistory });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/RunHistory.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/Sidebar.jsx
try { (() => {
function Sidebar({
  active,
  onNavigate
}) {
  const items = [{
    id: 'agents',
    label: 'Agents',
    icon: 'bot'
  }, {
    id: 'runs',
    label: 'Run history',
    icon: 'activity'
  }, {
    id: 'data',
    label: 'Data sources',
    icon: 'database'
  }, {
    id: 'integrations',
    label: 'Integrations',
    icon: 'plug'
  }, {
    id: 'team',
    label: 'Team',
    icon: 'users'
  }, {
    id: 'settings',
    label: 'Settings',
    icon: 'settings'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 240,
      borderRight: '1px solid var(--border)',
      background: 'var(--bg-subtle)',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      height: '100vh',
      position: 'sticky',
      top: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '4px 8px',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    sub: "AI",
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      padding: '0 8px',
      marginBottom: 4
    }
  }, "Workspace"), items.map(it => {
    const isActive = active === it.id;
    return /*#__PURE__*/React.createElement("a", {
      key: it.id,
      onClick: () => onNavigate(it.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 10px',
        borderRadius: 4,
        fontSize: 14,
        fontWeight: 500,
        cursor: 'pointer',
        textDecoration: 'none',
        color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
        background: isActive ? 'var(--bg)' : 'transparent',
        border: isActive ? '1px solid var(--border)' : '1px solid transparent'
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": it.icon,
      style: {
        width: 16,
        height: 16
      }
    }), /*#__PURE__*/React.createElement("span", null, it.label));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '12px 10px',
      borderTop: '1px solid var(--border)',
      fontSize: 12,
      color: 'var(--fg-muted)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 500,
      color: 'var(--fg)'
    }
  }, "Acme Roofing"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11
    }
  }, "Pro plan \xB7 12 agents")));
}
window.Sidebar = Sidebar;
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/StatCard.jsx
try { (() => {
function StatCard({
  label,
  value,
  delta,
  deltaPositive
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border)',
      borderRadius: 8,
      padding: 20,
      background: 'var(--bg-elevated)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      marginBottom: 10
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 32,
      letterSpacing: '-0.02em',
      lineHeight: 1.1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: deltaPositive ? 'var(--status-success)' : 'var(--fg-muted)'
    }
  }, deltaPositive ? '↑' : '↓', " ", delta));
}
window.StatCard = StatCard;
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/StatCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-ai/TopBar.jsx
try { (() => {
function TopBar({
  title,
  subtitle
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--border)',
      padding: '24px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      marginBottom: 6
    }
  }, subtitle), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 28,
      letterSpacing: '-0.02em',
      margin: 0
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 500,
      padding: '8px 14px',
      borderRadius: 4,
      border: '1px solid var(--border-strong)',
      background: 'transparent',
      color: 'var(--fg)',
      cursor: 'pointer'
    }
  }, "Export"), /*#__PURE__*/React.createElement("button", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 500,
      padding: '8px 14px',
      borderRadius: 4,
      border: '1px solid var(--fg)',
      background: 'var(--fg)',
      color: 'var(--fg-inverse)',
      cursor: 'pointer'
    }
  }, "+ New agent")));
}
window.TopBar = TopBar;
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-ai/TopBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  children,
  onClick,
  ...rest
}) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    fontWeight: 500,
    padding: '10px 18px',
    borderRadius: 4,
    cursor: 'pointer',
    border: '1px solid transparent',
    transition: 'all 200ms cubic-bezier(.2,.8,.2,1)'
  };
  const variants = {
    primary: {
      background: 'var(--fg)',
      color: 'var(--fg-inverse)',
      borderColor: 'var(--fg)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--fg)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--fg)'
    },
    warm: {
      background: 'var(--fg)',
      color: 'var(--fg-inverse)',
      borderColor: 'var(--fg)'
    }
  };
  const [hover, setHover] = React.useState(false);
  const hoverFx = {
    primary: hover ? {
      boxShadow: 'var(--shadow-accent-primary)',
      transform: 'translateY(-1px)'
    } : {},
    secondary: hover ? {
      borderColor: 'var(--fg)'
    } : {},
    ghost: hover ? {
      color: 'var(--accent-primary)'
    } : {},
    warm: hover ? {
      boxShadow: 'var(--shadow-accent-warm)',
      transform: 'translateY(-1px)'
    } : {}
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...base,
      ...variants[variant],
      ...hoverFx[variant]
    }
  }, rest), children);
}
window.Button = Button;
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/Button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/CTA.jsx
try { (() => {
function CTA() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '64px auto',
      padding: '80px 64px',
      background: 'var(--mono-950)',
      color: 'var(--mono-50)',
      borderRadius: 8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: 'var(--mono-400)',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      marginBottom: 16
    }
  }, "Get in touch"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      fontSize: 44,
      lineHeight: 1.1,
      margin: 0,
      maxWidth: 640
    }
  }, "Tech that moves with you.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 500,
      padding: '14px 22px',
      borderRadius: 4,
      cursor: 'pointer',
      background: 'var(--mono-50)',
      color: 'var(--mono-950)',
      border: 'none'
    }
  }, "Start a conversation \u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--mono-400)'
    }
  }, "ridge@wrld.tech \xB7 Dallas, TX"))));
}
window.CTA = CTA;
Object.assign(__ds_scope, { CTA });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/CTA.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      ...style
    }
  }, children);
}
window.Eyebrow = Eyebrow;
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/Footer.jsx
try { (() => {
function Footer() {
  const cols = [{
    title: 'Services',
    items: ['Hosting', 'Design', 'AI', 'Managed IT', 'Support', 'Press']
  }, {
    title: 'Company',
    items: ['About', 'Values', 'Contact', 'Careers']
  }, {
    title: 'Resources',
    items: ['Client portal', 'Status', 'Brand kit', 'Privacy']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border)',
      padding: '48px 32px 32px',
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 48,
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--fg-muted)',
      maxWidth: 320,
      lineHeight: 1.55
    }
  }, "WRLD Tech Co., a DBA of WRLD Inc. SMB business technology, automation, and AI solutions.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.title
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-muted)',
      marginBottom: 12
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      fontSize: 13,
      color: 'var(--fg)',
      textDecoration: 'none'
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)',
      paddingTop: 20,
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 12,
      color: 'var(--fg-muted)',
      fontFamily: 'var(--font-mono)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 WRLD Inc. \xB7 EIN 84-5122446 \xB7 Dallas, TX"), /*#__PURE__*/React.createElement("span", null, "v0.1.0")));
}
window.Footer = Footer;
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/Header.jsx
try { (() => {
// Header — submenu lives inside the nav grid (same column as its parent link)
// rather than as a free-floating overlay. The whole nav is a CSS grid; each
// top link occupies a column at row 1, and on hover the submenu fills row 2
// beneath that column. Siblings don't shift.
//
// Animation choreography:
//   - Slower, fade-dominant transitions (560ms opacity + 460ms translate).
//   - A sequence guard: when the hover target changes while a submenu is
//     mid-animation, the outgoing menu finishes its exit before the
//     incoming one starts. Rapid mouse-overs no longer jitter; they queue.
//   - A single "traveling underline" indicator slides between top links
//     instead of each item growing its own underline — a unified motion.
//   - Submenu items wrap into a second mini-column if the list is long
//     (so menus stay within the nav row's vertical envelope).

const NAV_MODEL = [{
  id: 'tech',
  label: 'Tech',
  sub: 'TECH',
  submenu: ['Why WRLD', 'Process', 'Case studies', 'Pricing']
}, {
  id: 'services',
  label: 'Services',
  sub: 'SERVICES',
  submenu: ['Managed IT', 'Monitoring', 'Patching', 'Onboarding']
}, {
  id: 'host',
  label: 'Host',
  sub: 'HOST',
  submenu: ['Plans', 'Stack', 'Status', 'Migrations']
}, {
  id: 'ai',
  label: 'AI',
  sub: 'AI',
  submenu: ['Build', 'Test', 'Deploy', 'RAG', 'Training', 'Chat']
}, {
  id: 'help',
  label: 'Help',
  sub: null,
  submenu: null
}, {
  id: 'contact',
  label: 'Contact',
  sub: null,
  submenu: null
}];
const EASE = 'cubic-bezier(.22, 1, .36, 1)';
const EASE_SOFT = 'cubic-bezier(.32, .72, .28, 1)';
const D_INDICATOR = 380; // traveling underline
const D_FADE_IN = 520; // submenu opacity in
const D_FADE_OUT = 360; // submenu opacity out (slightly faster)
const D_SLIDE_IN = 460; // submenu translate in
const D_SLIDE_OUT = 320; // submenu translate out
const D_CHROME = 480; // header padding-bottom
const STAGGER = 55; // per-submenu-item delay
const SETTLE_HOLD = 120; // ms to hold close before re-opening on rapid switch

function Header({
  activeRoute,
  onNavigate
}) {
  // hoverId   — what the user is currently pointed at (intent)
  // visibleId — what's actually visible / animating (state machine)
  // phase     — 'idle' | 'opening' | 'open' | 'closing'
  const [hoverId, setHoverId] = React.useState(null);
  const [visibleId, setVisibleId] = React.useState(null);
  const [phase, setPhase] = React.useState('idle');
  const [narrow, setNarrow] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const closeTimer = React.useRef(null);
  const phaseTimer = React.useRef(null);

  // For the traveling underline
  const navRef = React.useRef(null);
  const itemRefs = React.useRef({});
  const [indicator, setIndicator] = React.useState({
    left: 0,
    width: 0,
    opacity: 0
  });
  React.useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 900);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Drive the state machine off (hoverId, visibleId).
  // Rule: animations always finish. We never interrupt mid-phase.
  React.useEffect(() => {
    if (phaseTimer.current) clearTimeout(phaseTimer.current);

    // Same target: nothing to do.
    if (hoverId === visibleId) {
      if (phase === 'closing' && hoverId !== null) {
        // User came back to the still-closing menu — let it fully finish, then re-open.
        phaseTimer.current = setTimeout(() => {
          setVisibleId(hoverId);
          setPhase('opening');
          phaseTimer.current = setTimeout(() => setPhase('open'), D_FADE_IN + (NAV_MODEL.find(l => l.id === hoverId)?.submenu?.length || 0) * STAGGER);
        }, D_FADE_OUT);
      }
      return;
    }

    // Target changed.
    if (visibleId === null) {
      // No menu open → open the new one immediately.
      setVisibleId(hoverId);
      setPhase('opening');
      const len = NAV_MODEL.find(l => l.id === hoverId)?.submenu?.length || 0;
      phaseTimer.current = setTimeout(() => setPhase('open'), D_FADE_IN + len * STAGGER);
      return;
    }

    // A different menu is currently visible. Close it fully, settle, then open the new one.
    if (phase !== 'closing') {
      setPhase('closing');
    }
    phaseTimer.current = setTimeout(() => {
      // After exit completes…
      if (hoverId === null) {
        setVisibleId(null);
        setPhase('idle');
      } else {
        // Brief settle hold so the user perceives a finished beat,
        // then open the new menu.
        setVisibleId(null);
        setPhase('idle');
        phaseTimer.current = setTimeout(() => {
          setVisibleId(hoverId);
          setPhase('opening');
          const len = NAV_MODEL.find(l => l.id === hoverId)?.submenu?.length || 0;
          phaseTimer.current = setTimeout(() => setPhase('open'), D_FADE_IN + len * STAGGER);
        }, SETTLE_HOLD);
      }
    }, Math.max(D_FADE_OUT, D_SLIDE_OUT));
    return () => clearTimeout(phaseTimer.current);
  }, [hoverId, visibleId]);

  // Update the traveling underline whenever hover (or active route) changes,
  // OR whenever the nav itself resizes / reflows (which would otherwise leave
  // the indicator stranded at a stale x).
  const measureIndicator = React.useCallback(() => {
    const targetId = hoverId || activeRoute;
    const el = itemRefs.current[targetId];
    const navEl = navRef.current;
    if (!el || !navEl) {
      setIndicator(s => ({
        ...s,
        opacity: 0
      }));
      return;
    }
    const er = el.getBoundingClientRect();
    const nr = navEl.getBoundingClientRect();
    setIndicator({
      left: er.left - nr.left,
      width: er.width,
      opacity: 1
    });
  }, [hoverId, activeRoute]);
  React.useEffect(() => {
    measureIndicator();
  }, [measureIndicator, narrow]);
  React.useEffect(() => {
    if (!navRef.current) return;
    const ro = new ResizeObserver(() => measureIndicator());
    ro.observe(navRef.current);
    window.addEventListener('resize', measureIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureIndicator);
    };
  }, [measureIndicator]);
  const open = id => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setHoverId(id);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setHoverId(null), 180);
  };
  const visible = NAV_MODEL.find(l => l.id === visibleId);
  const showSubmenu = !!(visible && visible.submenu && (phase === 'opening' || phase === 'open'));
  const lockupSub = visible?.sub || null;

  // Reserve a fixed bottom slot equal to the tallest possible submenu so
  // the chrome doesn't bounce as different menus open. Submenu is now a
  // horizontal row that wraps at most twice (height ~ 2 rows).
  const SUBMENU_ROW_H = 22;
  const SUBMENU_MAX_ROWS = 2;
  const submenuSlotH = SUBMENU_ROW_H * SUBMENU_MAX_ROWS + 28;
  if (!narrow) {
    return /*#__PURE__*/React.createElement("header", {
      onMouseLeave: scheduleClose,
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        paddingBottom: showSubmenu ? submenuSlotH : 0,
        transition: `padding-bottom ${D_CHROME}ms ${EASE_SOFT}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'start',
        padding: '0 32px',
        gap: 32,
        position: 'relative',
        zIndex: 2,
        minHeight: 64
      }
    }, /*#__PURE__*/React.createElement("a", {
      onClick: () => onNavigate('home'),
      style: {
        display: 'flex',
        cursor: 'pointer',
        textDecoration: 'none',
        alignSelf: 'center',
        height: 64,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Lockup, {
      size: 20,
      animated: true,
      sub: lockupSub
    })), /*#__PURE__*/React.createElement("nav", {
      ref: navRef,
      style: {
        display: 'flex',
        justifyContent: 'center',
        gap: 36,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": true,
      style: {
        position: 'absolute',
        top: 32,
        height: 1,
        background: 'var(--accent-primary)',
        left: indicator.left,
        width: indicator.width,
        opacity: indicator.opacity,
        transition: `left ${D_INDICATOR}ms ${EASE}, width ${D_INDICATOR}ms ${EASE}, opacity ${D_FADE_OUT}ms ${EASE}`,
        willChange: 'left, width, opacity',
        pointerEvents: 'none'
      }
    }), NAV_MODEL.map(l => {
      const isHover = hoverId === l.id;
      const isActive = activeRoute === l.id;
      const owns = visibleId === l.id && (phase === 'opening' || phase === 'open');
      const isVisible = visibleId === l.id;
      const isShowing = isVisible && (phase === 'opening' || phase === 'open');
      return /*#__PURE__*/React.createElement("div", {
        key: l.id,
        onMouseEnter: () => open(l.id),
        style: {
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          height: 64
        }
      }, /*#__PURE__*/React.createElement("a", {
        ref: el => {
          itemRefs.current[l.id] = el;
        },
        onClick: () => onNavigate(l.id),
        style: {
          cursor: 'pointer',
          textDecoration: 'none',
          position: 'relative',
          fontFamily: 'var(--font-body)',
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: isActive || owns || isHover ? 'var(--accent-primary)' : 'var(--fg)',
          transition: `color ${D_FADE_OUT}ms ${EASE}`,
          display: 'inline-block'
        }
      }, l.label), l.submenu && isVisible && /*#__PURE__*/React.createElement(Submenu, {
        items: l.submenu,
        isShowing: isShowing,
        navRef: navRef,
        cellLeft: itemRefs.current[l.id],
        onMouseEnter: () => open(l.id),
        onMouseLeave: scheduleClose
      }));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        alignSelf: 'center',
        height: 64,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary"
    }, "Client portal \u2197"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: () => onNavigate('contact')
    }, "Start a conversation"))));
  }

  // Narrow layout (unchanged).
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => {
      onNavigate('home');
      setDrawerOpen(false);
    },
    style: {
      display: 'flex',
      cursor: 'pointer',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => setDrawerOpen(o => !o),
    "aria-label": "Menu",
    style: {
      width: 36,
      height: 36,
      border: '1px solid var(--border-strong)',
      background: 'transparent',
      borderRadius: 4,
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 1,
      background: 'var(--fg)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 1,
      background: 'var(--fg)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 1,
      background: 'var(--fg)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: drawerOpen ? 600 : 0,
      overflow: 'hidden',
      transition: `max-height ${D_FADE_IN}ms ${EASE}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 20px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, NAV_MODEL.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.id,
    style: {
      borderTop: '1px solid var(--border)',
      padding: '14px 4px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => {
      onNavigate(l.id);
      setDrawerOpen(false);
    },
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      cursor: 'pointer',
      textDecoration: 'none',
      color: 'var(--fg)',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: '0.18em',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("span", null, l.label), l.sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 500,
      fontSize: 10,
      letterSpacing: '0.18em',
      color: 'var(--fg-muted)'
    }
  }, "WRLD \xB7 ", l.sub)), l.submenu && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 300,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--accent-primary)'
    }
  }, l.submenu.map(item => /*#__PURE__*/React.createElement("a", {
    key: item,
    style: {
      cursor: 'pointer'
    }
  }, item))))))));
}
window.Header = Header;

// ─── Submenu ──────────────────────────────────────────────────────────
// Horizontal row of links matching the top-nav type spec.
// Anchoring rules:
//   1. Try to fit starting at the parent link's left edge → nav's right edge.
//   2. If intrinsic width exceeds that gap but fits between nav's left edge
//      and the parent link's right edge → right-align (last item ends at
//      parent link's right edge).
//   3. Otherwise, set width to max-available and let flex-wrap drop to a
//      second row.
function Submenu({
  items,
  isShowing,
  navRef,
  cellLeft,
  onMouseEnter,
  onMouseLeave
}) {
  const ref = React.useRef(null);
  const [anchor, setAnchor] = React.useState({
    side: 'left',
    width: null
  });
  React.useLayoutEffect(() => {
    if (!ref.current || !navRef.current || !cellLeft) return;
    const el = ref.current;
    const navR = navRef.current.getBoundingClientRect();
    const parentR = cellLeft.getBoundingClientRect();

    // Measure intrinsic width by temporarily releasing the wrap constraint.
    const prevWidth = el.style.width;
    const prevFlexWrap = el.style.flexWrap;
    el.style.width = 'max-content';
    el.style.flexWrap = 'nowrap';
    const intrinsic = el.scrollWidth;
    el.style.width = prevWidth;
    el.style.flexWrap = prevFlexWrap;
    const availLeft = navR.right - parentR.left; // L→R from parent
    const availRight = parentR.right - navR.left; // R→L from parent

    if (intrinsic <= availLeft) {
      setAnchor({
        side: 'left',
        width: null
      });
    } else if (intrinsic <= availRight) {
      setAnchor({
        side: 'right',
        width: null
      });
    } else {
      // Wraps. Choose the side with more room and cap width to that side.
      if (availLeft >= availRight) setAnchor({
        side: 'left',
        width: availLeft
      });else setAnchor({
        side: 'right',
        width: availRight
      });
    }
  }, [items, isShowing, navRef, cellLeft]);
  const posStyle = anchor.side === 'right' ? {
    right: 0,
    left: 'auto'
  } : {
    left: 0,
    right: 'auto'
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onMouseEnter: onMouseEnter,
    onMouseLeave: onMouseLeave,
    "aria-hidden": !isShowing,
    style: {
      position: 'absolute',
      top: '100%',
      ...posStyle,
      paddingTop: 14,
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: anchor.side === 'right' ? 'flex-end' : 'flex-start',
      gap: 36,
      rowGap: 10,
      width: anchor.width || undefined,
      maxWidth: navRef.current ? navRef.current.getBoundingClientRect().width : undefined,
      pointerEvents: isShowing ? 'auto' : 'none'
    }
  }, items.map((item, i) => {
    const itemFadeDelay = isShowing ? 60 + i * STAGGER : 0;
    const itemSlideDelay = isShowing ? 40 + i * STAGGER : 0;
    return /*#__PURE__*/React.createElement("a", {
      key: item,
      style: {
        cursor: 'pointer',
        textDecoration: 'none',
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'var(--accent-primary)',
        opacity: isShowing ? 1 : 0,
        transform: `translateY(${isShowing ? 0 : -6}px)`,
        transition: `opacity ${isShowing ? D_FADE_IN : D_FADE_OUT}ms ${EASE_SOFT} ${itemFadeDelay}ms,` + `transform ${isShowing ? D_SLIDE_IN : D_SLIDE_OUT}ms ${EASE} ${itemSlideDelay}ms,` + `color ${D_FADE_OUT}ms ${EASE}`,
        willChange: 'transform, opacity',
        whiteSpace: 'nowrap',
        lineHeight: '22px'
      },
      onMouseEnter: e => e.currentTarget.style.color = 'var(--fg)',
      onMouseLeave: e => e.currentTarget.style.color = 'var(--accent-primary)'
    }, item);
  }));
}
Object.assign(__ds_scope, { Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/Hero.jsx
try { (() => {
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '120px 32px 80px',
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "WRLD \xB7 Tech \xB7 Design \xB7 Support"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      fontSize: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)',
      lineHeight: 1.05,
      margin: '20px 0 24px',
      maxWidth: 900,
      textWrap: 'balance'
    }
  }, "Your strategic partner in technology and business growth."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: 1.55,
      color: 'var(--fg-muted)',
      maxWidth: 640,
      margin: '0 0 36px',
      textWrap: 'pretty'
    }
  }, "We're the technology arm of your business \u2014 hosting to hardware to AI, under one roof. Built for SMBs that move fast and expect their tech to keep up."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Start a conversation \u2192"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "See if we're a fit")));
}
window.Hero = Hero;
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/ServicesGrid.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ServiceCard({
  sub,
  body,
  href
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'block',
      padding: 24,
      borderRadius: 8,
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      textDecoration: 'none',
      color: 'var(--fg)',
      transition: 'all 200ms cubic-bezier(.2,.8,.2,1)',
      boxShadow: hover ? 'var(--shadow-md), var(--shadow-accent-primary)' : 'none',
      transform: hover ? 'translateY(-2px)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Lockup, {
    sub: sub,
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55,
      color: 'var(--fg-muted)'
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: hover ? 'var(--accent-primary)' : 'var(--fg-subtle)',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, href.replace('https://', '')), /*#__PURE__*/React.createElement("span", null, "\u2197")));
}
function ServicesGrid() {
  const services = [{
    sub: 'HOST',
    body: 'Clustered, ethically-operated hosting. Reserved for clients and approved partners.',
    href: 'https://wrld.host'
  }, {
    sub: 'DESIGN',
    body: 'Design that ships. We build the sites we design, and we build them to work.',
    href: 'https://wrld.design'
  }, {
    sub: 'AI',
    body: 'Tailored agents tuned by humans who know your operations.',
    href: 'https://wrld.ai'
  }, {
    sub: 'SERVICES',
    body: '24/7 monitoring, patching, and proactive infrastructure care.',
    href: 'https://services.wrld.tech'
  }, {
    sub: 'SUPPORT',
    body: 'Real humans on the other end of every ticket. SLA-backed.',
    href: 'https://support.wrld.tech'
  }, {
    sub: 'PRESS',
    body: 'Premium WordPress hosting with WRLD-tuned plugins.',
    href: 'https://wrld.press'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '64px 32px',
      maxWidth: 1280,
      margin: '0 auto',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "What we do"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--fg-muted)'
    }
  }, "Six service branches. One partner.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16
    }
  }, services.map(s => /*#__PURE__*/React.createElement(ServiceCard, _extends({
    key: s.sub
  }, s)))));
}
window.ServicesGrid = ServicesGrid;
window.ServiceCard = ServiceCard;
Object.assign(__ds_scope, { ServicesGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/ServicesGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wrld-tech/ValuesStrip.jsx
try { (() => {
function ValuesStrip() {
  const values = [{
    num: '01',
    title: 'Move with urgency',
    body: 'Responsiveness is a feature, not a favor.'
  }, {
    num: '02',
    title: 'Innovation at the edge',
    body: 'Adopt new tools early — but ship, don\u2019t experiment.'
  }, {
    num: '03',
    title: 'Foundational integrity',
    body: 'Transparency is non-negotiable.'
  }, {
    num: '04',
    title: 'Excellence by action',
    body: 'Quality is proved by outcomes, not promises.'
  }, {
    num: '05',
    title: 'Collaboration & humility',
    body: 'Over-communicate. Stay approachable.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 32px',
      maxWidth: 1280,
      margin: '0 auto',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "How we work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      fontSize: 40,
      lineHeight: 1.1,
      margin: '16px 0 40px',
      maxWidth: 720
    }
  }, "Five values, equally weighted. They shape every design and copy decision."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 24
    }
  }, values.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.num,
    style: {
      borderTop: '1px solid var(--fg)',
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      color: 'var(--fg-muted)',
      marginBottom: 8
    }
  }, v.num), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 16,
      letterSpacing: '-0.02em',
      marginBottom: 6
    }
  }, v.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55,
      color: 'var(--fg-muted)'
    }
  }, v.body)))));
}
window.ValuesStrip = ValuesStrip;
Object.assign(__ds_scope, { ValuesStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wrld-tech/ValuesStrip.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Lockup = __ds_scope.Lockup;

__ds_ns.AgentDetail = __ds_scope.AgentDetail;

__ds_ns.AgentList = __ds_scope.AgentList;

__ds_ns.RunHistory = __ds_scope.RunHistory;

__ds_ns.Sidebar = __ds_scope.Sidebar;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.TopBar = __ds_scope.TopBar;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CTA = __ds_scope.CTA;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.ServicesGrid = __ds_scope.ServicesGrid;

__ds_ns.ValuesStrip = __ds_scope.ValuesStrip;

})();
