/* ==========================================================================
   Aptivo — User App · Finance Module
   common.js  ·  exposes window.Aptivo
   No framework, no build step, no network. Data mocked in localStorage.
   Storage key: aptivo_finance_v1
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_KEY = "aptivo_finance_v1";

  /* Mock "today" — fixed so the Jan-2027 invoice deterministically reads
     Overdue (26 days) and the Dec-2026 invoice Overdue (57 days). */
  var TODAY = "2027-02-10";

  /* ------------------------------------------------------------------ */
  /*  Theme (tokens mirrored from CSS :root)                             */
  /* ------------------------------------------------------------------ */
  var Theme = {
    primary: "#007AFF",
    primaryDark: "#0055b3",
    bg: "#ffffff",
    surface: "#f5f5f5",
    surfaceAlt: "#ececec",
    pageBg: "#e9edf3",
    text: "#1a1a1a",
    text2: "#6b6b6b",
    success: "#34C759",
    warning: "#FF9500",
    danger: "#FF3B30",
    border: "#e0e0e0",
    overlay: "rgba(0,0,0,0.4)",
    radiusXs: 4,
    radiusSm: 9,
    radiusMd: 13,
    radiusLg: 17,
    radiusPill: 9999,
    spaceXs: 4,
    spaceSm: 9,
    spaceMd: 17,
    spaceLg: 26,
    spaceXl: 34,
    spaceXxl: 52,
    font: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
    shadowShell: "0 0 35px rgba(0,0,0,.08)",
    shadowCard: "0 3px 12px rgba(0,0,0,.06)",
    shadowFab: "0 5px 16px rgba(0,122,255,.3)",
  };

  /* ------------------------------------------------------------------ */
  /*  Seed                                                               */
  /*  totals:  invoiced 1,13,545 · paid 39,445 · due 74,100 · 2 pending  */
  /* ------------------------------------------------------------------ */
  function seedState() {
    return {
      meta: {
        seededAt: Date.now(),
        apiDelayMs: 420,
        simulateError: false,
      },

      flat: {
        society: "The Royal Heritage Society",
        block: "Block A",
        flatNumber: "102",
        billToName: "Syam Sundar Mishra",
        unitCategory: "3 BHK",
        occupancyStatus: "Occupied",
      },

      /* ---- 4 invoices ---- */
      invoices: [
        {
          invoiceNumber: "INV-33-2612-0009",
          billingPeriod: "2027-01",
          billingPeriodLabel: "January 2027",
          invoiceDate: "2027-01-01",
          dueDate: "2027-01-15",
          paid: 0,
          items: [
            {
              description: "Maintenance Charges",
              qty: 1,
              rate: 18000,
              taxPct: 0,
            },
            { description: "Water Charges", qty: 1, rate: 1200, taxPct: 0 },
            {
              description: "Electricity (Common Area)",
              qty: 1,
              rate: 2400,
              taxPct: 0,
            },
            { description: "Sinking Fund", qty: 1, rate: 2000, taxPct: 0 },
            { description: "Property Tax", qty: 1, rate: 6000, taxPct: 0 },
            {
              description: "Clubhouse Charges",
              qty: 1,
              rate: 3500,
              taxPct: 18,
            },
            { description: "Parking Charges", qty: 1, rate: 1500, taxPct: 18 },
            {
              description: "Late Payment Interest",
              qty: 1,
              rate: 1800,
              taxPct: 0,
            },
          ],
        },
        {
          invoiceNumber: "INV-33-2611-0008",
          billingPeriod: "2026-12",
          billingPeriodLabel: "December 2026",
          invoiceDate: "2026-12-01",
          dueDate: "2026-12-15",
          paid: 0,
          items: [
            {
              description: "Maintenance Charges",
              qty: 1,
              rate: 18000,
              taxPct: 0,
            },
            { description: "Water Charges", qty: 1, rate: 1200, taxPct: 0 },
            {
              description: "Electricity (Common Area)",
              qty: 1,
              rate: 2400,
              taxPct: 0,
            },
            { description: "Sinking Fund", qty: 1, rate: 2000, taxPct: 0 },
            { description: "Property Tax", qty: 1, rate: 6000, taxPct: 0 },
            {
              description: "Clubhouse Charges",
              qty: 1,
              rate: 3500,
              taxPct: 18,
            },
            { description: "Parking Charges", qty: 1, rate: 1500, taxPct: 18 },
            {
              description: "Late Payment Interest",
              qty: 1,
              rate: 1300,
              taxPct: 0,
            },
          ],
        },
        {
          invoiceNumber: "INV-33-2610-0007",
          billingPeriod: "2026-11",
          billingPeriodLabel: "November 2026",
          invoiceDate: "2026-11-01",
          dueDate: "2026-11-15",
          paid: 22145,
          items: [
            {
              description: "Maintenance Charges",
              qty: 1,
              rate: 16500,
              taxPct: 0,
            },
            { description: "Water Charges", qty: 1, rate: 1100, taxPct: 0 },
            {
              description: "Electricity (Common Area)",
              qty: 1,
              rate: 1765,
              taxPct: 0,
            },
            { description: "Sinking Fund", qty: 1, rate: 1600, taxPct: 0 },
            { description: "Clubhouse Charges", qty: 1, rate: 500, taxPct: 18 },
            { description: "Parking Charges", qty: 1, rate: 500, taxPct: 18 },
          ],
        },
        {
          invoiceNumber: "INV-33-2609-0006",
          billingPeriod: "2026-10",
          billingPeriodLabel: "October 2026",
          invoiceDate: "2026-10-01",
          dueDate: "2026-10-15",
          paid: 17300,
          items: [
            {
              description: "Maintenance Charges",
              qty: 1,
              rate: 13000,
              taxPct: 0,
            },
            { description: "Water Charges", qty: 1, rate: 900, taxPct: 0 },
            {
              description: "Electricity (Common Area)",
              qty: 1,
              rate: 1220,
              taxPct: 0,
            },
            { description: "Sinking Fund", qty: 1, rate: 1000, taxPct: 0 },
            { description: "Clubhouse Charges", qty: 1, rate: 500, taxPct: 18 },
            { description: "Parking Charges", qty: 1, rate: 500, taxPct: 18 },
          ],
        },
      ],

      /* ---- 2 receipts ---- */
      receipts: [
        {
          receiptNumber: "RCPT-33-2610-0042",
          collectionDate: "2026-11-10",
          amount: 22145,
          mode: "UPI",
          reference: "UPI/402312345678",
          status: "Success",
          invoiceNumber: "INV-33-2610-0007",
        },
        {
          receiptNumber: "RCPT-33-2609-0039",
          collectionDate: "2026-10-08",
          amount: 17300,
          mode: "Net Banking",
          reference: "NEFT/HDFC/8891234",
          status: "Success",
          invoiceNumber: "INV-33-2609-0006",
        },
      ],

      unbilledUtilities: [],
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Safe storage                                                       */
  /* ------------------------------------------------------------------ */
  var state = null;

  function safeParse(raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function isValid(s) {
    return (
      s &&
      typeof s === "object" &&
      s.flat &&
      Array.isArray(s.invoices) &&
      Array.isArray(s.receipts) &&
      Array.isArray(s.unbilledUtilities)
    );
  }

  function load() {
    var raw = null;
    try {
      raw = global.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      raw = null;
    }
    var s = safeParse(raw);
    if (!isValid(s)) {
      s = seedState();
      save(s);
    }
    state = s;
    return state;
  }

  function save(s) {
    state = s || state;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /*  Domain helpers                                                     */
  /* ------------------------------------------------------------------ */
  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function diffDays(a, b) {
    var da = new Date(a + "T00:00:00");
    var db = new Date(b + "T00:00:00");
    return Math.round((da - db) / 86400000);
  }

  function daysOverdue(dueISO) {
    if (!dueISO) return 0;
    var d = diffDays(TODAY, dueISO);
    return d > 0 ? d : 0;
  }

  /* Derive totals + status from an invoice's line items */
  function enrichInvoice(inv) {
    var subtotal = 0,
      taxTotal = 0;
    var items = (inv.items || []).map(function (it) {
      var base = round2(it.qty * it.rate);
      var tax = round2(base * (it.taxPct / 100));
      subtotal = round2(subtotal + base);
      taxTotal = round2(taxTotal + tax);
      return {
        description: it.description,
        qty: it.qty,
        rate: it.rate,
        taxPct: it.taxPct,
        base: base,
        taxAmount: tax,
        amount: round2(base + tax),
      };
    });

    var total = round2(subtotal + taxTotal);
    var paid = round2(inv.paid || 0);
    var balance = round2(total - paid);

    var status;
    if (balance <= 0) status = "paid";
    else if (paid > 0) status = "partial";
    else if (inv.dueDate < TODAY) status = "overdue";
    else status = "pending";

    return {
      invoiceNumber: inv.invoiceNumber,
      billingPeriod: inv.billingPeriod,
      billingPeriodLabel: inv.billingPeriodLabel,
      invoiceDate: inv.invoiceDate,
      dueDate: inv.dueDate,
      items: items,
      subtotal: subtotal,
      taxTotal: taxTotal,
      total: total,
      paid: paid,
      balance: balance,
      status: status,
      overdueDays: balance > 0 ? daysOverdue(inv.dueDate) : 0,
    };
  }

  function enrichAll() {
    return (state.invoices || []).map(enrichInvoice);
  }

  /* ------------------------------------------------------------------ */
  /*  Store                                                              */
  /* ------------------------------------------------------------------ */
  var Store = {
    get: function () {
      return load();
    },

    set: function (patch) {
      var s = load();
      if (patch && typeof patch === "object") {
        Object.keys(patch).forEach(function (k) {
          s[k] = patch[k];
        });
      }
      save(s);
      return state;
    },

    reset: function () {
      state = seedState();
      save(state);
      return state;
    },

    getFlat: function () {
      return load().flat;
    },

    getInvoices: function () {
      load();
      return enrichAll();
    },

    getInvoice: function (no) {
      load();
      for (var i = 0; i < state.invoices.length; i++) {
        if (state.invoices[i].invoiceNumber === no)
          return enrichInvoice(state.invoices[i]);
      }
      return null;
    },

    getReceipt: function (no) {
      load();
      for (var i = 0; i < state.receipts.length; i++) {
        if (state.receipts[i].receiptNumber === no) return state.receipts[i];
      }
      return null;
    },

    getReceipts: function () {
      load();
      return state.receipts.slice().sort(function (a, b) {
        return a.collectionDate < b.collectionDate ? 1 : -1;
      });
    },

    /* Aggregate billing position (mirrors the API billing_summary) */
    summary: function () {
      load();
      var invs = enrichAll();

      var totalInvoiced = 0,
        totalPaid = 0,
        totalDue = 0,
        pendingCount = 0;
      var nextDue = null;

      invs.forEach(function (v) {
        totalInvoiced = round2(totalInvoiced + v.total);
        totalPaid = round2(totalPaid + v.paid);
        totalDue = round2(totalDue + v.balance);
        if (v.balance > 0) {
          pendingCount++;
          if (!nextDue || v.dueDate < nextDue) nextDue = v.dueDate;
        }
      });

      var od = nextDue ? daysOverdue(nextDue) : 0;

      return {
        totalDue: totalDue,
        totalInvoiced: totalInvoiced,
        totalPaid: totalPaid,
        advance: 0,
        pendingBillCount: pendingCount,
        dueDate: nextDue,
        overdueDays: od,
        isOverdue: od > 0,
        billingStatus: totalDue <= 0 ? "paid" : od > 0 ? "overdue" : "pending",
      };
    },

    /* Newest invoice that still has a balance, else the newest invoice */
    currentInvoice: function () {
      load();
      var invs = enrichAll().sort(function (a, b) {
        return a.invoiceDate < b.invoiceDate ? 1 : -1;
      });
      for (var i = 0; i < invs.length; i++)
        if (invs[i].balance > 0) return invs[i];
      return invs[0] || null;
    },

    pendingInvoices: function () {
      load();
      return enrichAll()
        .filter(function (v) {
          return v.balance > 0;
        })
        .sort(function (a, b) {
          return a.dueDate > b.dueDate ? 1 : -1;
        });
    },
  };

  /* ------------------------------------------------------------------ */
  /*  Mock API — shaped like the supplied flat-billing response          */
  /* ------------------------------------------------------------------ */
  var Api = {
    fetchBilling: function () {
      return new Promise(function (resolve, reject) {
        var s = load();
        var delay = (s.meta && s.meta.apiDelayMs) || 400;
        var fail = !!(s.meta && s.meta.simulateError);

        setTimeout(function () {
          if (fail) {
            reject(new Error("Unable to reach the billing service."));
            return;
          }

          var cur = Store.currentInvoice();
          var sum = Store.summary();

          resolve({
            flat: s.flat,
            billingSummary: {
              totalDue: sum.totalDue,
              totalInvoiced: sum.totalInvoiced,
              totalPaid: sum.totalPaid,
              advance: sum.advance,
              billingStatus: sum.billingStatus,
              dueDate: sum.dueDate,
              isOverdue: sum.isOverdue,
              overdueDays: sum.overdueDays,
              pendingBillCount: sum.pendingBillCount,
            },
            currentBill: cur
              ? {
                  invoiceNumber: cur.invoiceNumber,
                  billingPeriod: cur.billingPeriodLabel,
                  invoiceDate: cur.invoiceDate,
                  dueDate: cur.dueDate,
                  total: cur.total,
                  paid: cur.paid,
                  balanceDue: cur.balance,
                  status: cur.status,
                  items: cur.items,
                }
              : null,
            pendingBills: Store.pendingInvoices().map(function (v) {
              return {
                invoiceNumber: v.invoiceNumber,
                billingPeriod: v.billingPeriodLabel,
                invoiceDate: v.invoiceDate,
                dueDate: v.dueDate,
                total: v.total,
                balanceDue: v.balance,
                status: v.status,
              };
            }),
            recentPayments: Store.getReceipts().map(function (r) {
              return {
                receiptNumber: r.receiptNumber,
                collectionDate: r.collectionDate,
                amount: r.amount,
                mode: r.mode,
                reference: r.reference,
                status: r.status,
              };
            }),
            unbilledUtilities: s.unbilledUtilities || [],
          });
        }, delay);
      });
    },

    setSimulateError: function (on) {
      var s = load();
      s.meta.simulateError = !!on;
      save(s);
      return s.meta.simulateError;
    },
  };

  /* ------------------------------------------------------------------ */
  /*  DOM helpers                                                        */
  /* ------------------------------------------------------------------ */
  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function getParam(name) {
    try {
      return new URLSearchParams(global.location.search).get(name);
    } catch (e) {
      var m = new RegExp("[?&]" + name + "=([^&]*)").exec(
        global.location.search,
      );
      return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
    }
  }

  function escapeHtml(v) {
    return String(v === null || v === undefined ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------ */
  /*  Formatting                                                         */
  /* ------------------------------------------------------------------ */
  var MON_SHORT = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  var MON_LONG = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function fmtINR(n) {
    var num = Number(n) || 0;
    var sign = num < 0 ? "-" : "";
    var abs = Math.abs(num);
    var str;
    try {
      str = abs.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    } catch (e) {
      str = String(abs);
    }
    return sign + "\u20B9" + str;
  }

  function fmtDate(iso) {
    if (!iso) return "—";
    var p = String(iso).split("-");
    if (p.length !== 3) return iso;
    var d = parseInt(p[2], 10);
    var m = parseInt(p[1], 10);
    return d + " " + (MON_SHORT[m - 1] || "") + " " + p[0];
  }

  function fmtMonth(iso) {
    if (!iso) return "—";
    var p = String(iso).split("-");
    if (p.length < 2) return iso;
    var m = parseInt(p[1], 10);
    return (MON_LONG[m - 1] || "") + " " + p[0];
  }

  function todayISO() {
    return TODAY;
  }

  /* ------------------------------------------------------------------ */
  /*  Pills                                                              */
  /* ------------------------------------------------------------------ */
  function invoicePill(status) {
    var s = String(status || "").toLowerCase();
    if (s === "paid") return '<span class="pill pill--success">Paid</span>';
    if (s === "overdue")
      return '<span class="pill pill--danger">Overdue</span>';
    if (s === "partial")
      return '<span class="pill pill--warning">Partially paid</span>';
    if (s === "pending")
      return '<span class="pill pill--warning">Pending</span>';
    return (
      '<span class="pill pill--neutral">' +
      escapeHtml(status || "—") +
      "</span>"
    );
  }

  function receiptPill(status) {
    var s = String(status || "").toLowerCase();
    if (s === "success")
      return '<span class="pill pill--success">Success</span>';
    if (s === "pending")
      return '<span class="pill pill--warning">Pending</span>';
    if (s === "failed") return '<span class="pill pill--danger">Failed</span>';
    return (
      '<span class="pill pill--neutral">' +
      escapeHtml(status || "—") +
      "</span>"
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Toast                                                              */
  /* ------------------------------------------------------------------ */
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = String(msg);
    document.body.appendChild(t);
    global.requestAnimationFrame(function () {
      t.classList.add("toast--show");
    });
    setTimeout(function () {
      t.classList.remove("toast--show");
      setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
      }, 250);
    }, 2200);
  }

  /* ------------------------------------------------------------------ */
  /*  Bottom sheet                                                       */
  /* ------------------------------------------------------------------ */
  var _sheetEls = null;

  function closeSheet() {
    if (!_sheetEls) return;
    var els = _sheetEls;
    _sheetEls = null;
    els.overlay.classList.remove("overlay--show");
    els.sheet.classList.remove("sheet--show");
    setTimeout(function () {
      if (els.overlay.parentNode)
        els.overlay.parentNode.removeChild(els.overlay);
      if (els.sheet.parentNode) els.sheet.parentNode.removeChild(els.sheet);
    }, 260);
  }

  function openSheet(title, bodyHtml, onMount) {
    closeSheet();

    var overlay = document.createElement("div");
    overlay.className = "overlay";

    var sheet = document.createElement("div");
    sheet.className = "sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");

    sheet.innerHTML =
      '<div class="sheet-head">' +
      '<h3 class="sheet-title">' +
      escapeHtml(title || "") +
      "</h3>" +
      '<button class="sheet-close" type="button" aria-label="Close">\u2715</button>' +
      "</div>" +
      '<div class="sheet-body">' +
      (bodyHtml || "") +
      "</div>";

    document.body.appendChild(overlay);
    document.body.appendChild(sheet);

    overlay.addEventListener("click", closeSheet);
    sheet.querySelector(".sheet-close").addEventListener("click", closeSheet);

    _sheetEls = { overlay: overlay, sheet: sheet };

    global.requestAnimationFrame(function () {
      overlay.classList.add("overlay--show");
      sheet.classList.add("sheet--show");
    });

    if (typeof onMount === "function") onMount(sheet);

    return sheet;
  }

  /* ------------------------------------------------------------------ */
  /*  Confirm                                                            */
  /* ------------------------------------------------------------------ */
  function confirm(opts) {
    opts = opts || {};
    var title = opts.title || "Are you sure?";
    var message = opts.message || "";
    var okText = opts.okText || "Confirm";
    var cancelText = opts.cancelText || "Cancel";
    var danger = !!opts.danger;

    return new Promise(function (resolve) {
      var settled = false;
      function finish(v) {
        if (settled) return;
        settled = true;
        closeSheet();
        resolve(v);
      }

      var body =
        '<p class="t-body1" style="margin:0 0 18px">' +
        escapeHtml(message) +
        "</p>" +
        '<div class="sheet-actions" style="padding:0">' +
        '<button class="btn btn--ghost" data-act="cancel" type="button">' +
        escapeHtml(cancelText) +
        "</button>" +
        '<button class="btn ' +
        (danger ? "btn--danger" : "btn--primary") +
        '" data-act="ok" type="button">' +
        escapeHtml(okText) +
        "</button>" +
        "</div>";

      var sheet = openSheet(title, body, function (root) {
        root
          .querySelector('[data-act="cancel"]')
          .addEventListener("click", function () {
            finish(false);
          });
        root
          .querySelector('[data-act="ok"]')
          .addEventListener("click", function () {
            finish(true);
          });
      });

      // tapping the overlay cancels
      if (_sheetEls && _sheetEls.overlay) {
        _sheetEls.overlay.addEventListener("click", function () {
          finish(false);
        });
      }
      // keep a reference so the unused warning stays quiet
      void sheet;
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Boot                                                               */
  /* ------------------------------------------------------------------ */
  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        try {
          fn();
        } catch (e) {
          console.error(e);
        }
      });
    } else {
      try {
        fn();
      } catch (e) {
        console.error(e);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  selfTest                                                           */
  /* ------------------------------------------------------------------ */
  function selfTest() {
    load();
    var rows = enrichAll().map(function (v) {
      return {
        Invoice: v.invoiceNumber,
        Period: v.billingPeriodLabel,
        Total: fmtINR(v.total),
        Paid: fmtINR(v.paid),
        Balance: fmtINR(v.balance),
        Status: v.status,
        OverdueDays: v.overdueDays,
      };
    });
    if (global.console && console.table) console.table(rows);
    var s = Store.summary();
    var out = {
      storageKey: STORAGE_KEY,
      mockToday: TODAY,
      invoices: state.invoices.length,
      receipts: state.receipts.length,
      unbilledUtilities: state.unbilledUtilities.length,
      totalInvoiced: fmtINR(s.totalInvoiced),
      totalPaid: fmtINR(s.totalPaid),
      totalDue: fmtINR(s.totalDue),
      pendingBills: s.pendingBillCount,
      billingStatus: s.billingStatus,
      simulateError: !!(state.meta && state.meta.simulateError),
    };
    if (global.console && console.log)
      console.log("Aptivo Finance — selfTest", out);
    return out;
  }

  /* ------------------------------------------------------------------ */
  /*  Public API                                                         */
  /* ------------------------------------------------------------------ */
  global.Aptivo = {
    Theme: Theme,
    Api: Api,
    Store: Store,
    qs: qs,
    qsa: qsa,
    getParam: getParam,
    escapeHtml: escapeHtml,
    fmtINR: fmtINR,
    fmtDate: fmtDate,
    fmtMonth: fmtMonth,
    todayISO: todayISO,
    daysOverdue: daysOverdue,
    invoicePill: invoicePill,
    receiptPill: receiptPill,
    toast: toast,
    openSheet: openSheet,
    closeSheet: closeSheet,
    confirm: confirm,
    onReady: onReady,
    selfTest: selfTest,
  };
})(window);
