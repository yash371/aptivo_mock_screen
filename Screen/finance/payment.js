/* ==========================================================================
   Aptivo — User App · Finance Module
   payment.js  ·  Razorpay-style mock checkout
   Extends window.Aptivo → adds Aptivo.Pay
   Load AFTER common.js
   ========================================================================== */
(function (global) {
  "use strict";

  var A = global.Aptivo;
  if (!A) {
    if (global.console)
      global.console.error("payment.js: common.js must load first");
    return;
  }

  var TODAY = A.todayISO(); // "2027-02-10"

  /* ------------------------------------------------------------------ */
  /*  Static option lists                                                */
  /* ------------------------------------------------------------------ */
  var METHODS = [
    {
      id: "upi",
      label: "UPI",
      sub: "Google Pay, PhonePe, Paytm",
      icon: "\u20B9",
      recommended: true,
    },
    {
      id: "card",
      label: "Credit / Debit Card",
      sub: "Visa, Mastercard, RuPay",
      icon: "\u25AD",
    },
    {
      id: "netbanking",
      label: "Net Banking",
      sub: "All major banks",
      icon: "\uD83C\uDFE6",
    },
    {
      id: "wallet",
      label: "Wallets",
      sub: "Paytm, Amazon Pay",
      icon: "\uD83D\uDC5B",
    },
  ];

  var UPI_APPS = [
    { id: "gpay", label: "Google Pay", detail: "syam@okhdfcbank" },
    { id: "phonepe", label: "PhonePe", detail: "syam@ybl" },
    { id: "paytm", label: "Paytm", detail: "syam@paytm" },
  ];

  var BANKS = [
    "HDFC Bank",
    "ICICI Bank",
    "State Bank of India",
    "Axis Bank",
    "Kotak Mahindra Bank",
  ];

  var WALLETS = ["Paytm Wallet", "Amazon Pay", "Mobikwik"];

  var FAILURE_REASONS = [
    "Insufficient funds",
    "Transaction declined by bank",
    "Payment timed out",
    "Incorrect card details",
  ];

  /* ------------------------------------------------------------------ */
  /*  Seeded transaction history                                         */
  /* ------------------------------------------------------------------ */
  var SEED_TXNS = [
    {
      id: "txn_9f2a1c7b3d",
      orderId: "order_9f2a1c7b3d4e",
      paymentId: "pay_9f2a1c7b3d4e5f",
      invoiceNumber: "INV-33-2610-0007",
      amount: 22145,
      currency: "INR",
      method: "upi",
      methodDetail: "Google Pay \u00B7 syam@okhdfcbank",
      status: "captured",
      failureReason: null,
      receiptNumber: "RCPT-33-2610-0042",
      createdAt: "2026-11-10T10:42:00",
      capturedAt: "2026-11-10T10:42:19",
      by: "Syam Sundar Mishra",
    },
    {
      id: "txn_7c4d2e11a5",
      orderId: "order_7c4d2e11a5b6",
      paymentId: "pay_7c4d2e11a5b6c7",
      invoiceNumber: "INV-33-2609-0006",
      amount: 17300,
      currency: "INR",
      method: "netbanking",
      methodDetail: "HDFC Bank",
      status: "captured",
      failureReason: null,
      receiptNumber: "RCPT-33-2609-0039",
      createdAt: "2026-10-08T09:15:00",
      capturedAt: "2026-10-08T09:15:24",
      by: "Syam Sundar Mishra",
    },
    {
      id: "txn_5b8e3f90c2",
      orderId: "order_5b8e3f90c2d3",
      paymentId: null,
      invoiceNumber: "INV-33-2611-0008",
      amount: 36800,
      currency: "INR",
      method: "card",
      methodDetail: "Visa \u2022\u2022\u2022\u2022 4821",
      status: "failed",
      failureReason: "Insufficient funds",
      receiptNumber: null,
      createdAt: "2026-12-14T18:20:00",
      capturedAt: null,
      by: "Syam Sundar Mishra",
    },
  ];

  /* ------------------------------------------------------------------ */
  /*  Small helpers                                                      */
  /* ------------------------------------------------------------------ */
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function hhmm() {
    var d = new Date();
    return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }

  function rid(prefix, len) {
    var chars = "abcdef0123456789";
    var s = "";
    for (var i = 0; i < len; i++)
      s += chars[Math.floor(Math.random() * chars.length)];
    return prefix + s;
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  /* ------------------------------------------------------------------ */
  /*  Transaction store (state.transactions)                             */
  /* ------------------------------------------------------------------ */
  function getTxns() {
    var s = A.Store.get();
    if (!Array.isArray(s.transactions)) {
      s.transactions = SEED_TXNS.map(function (t) {
        return Object.assign({}, t);
      });
      A.Store.set({ transactions: s.transactions });
    }
    return s.transactions;
  }

  function saveTxns(list) {
    A.Store.set({ transactions: list });
  }

  function getTxn(id) {
    var list = getTxns();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function listTxns(filter) {
    var list = getTxns().slice();
    list.sort(function (a, b) {
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
    if (!filter || filter === "all") return list;
    if (filter === "success")
      return list.filter(function (t) {
        return t.status === "captured";
      });
    if (filter === "failed")
      return list.filter(function (t) {
        return t.status === "failed";
      });
    if (filter === "pending")
      return list.filter(function (t) {
        return t.status === "pending" || t.status === "created";
      });
    return list;
  }

  function capturedTotal() {
    return getTxns().reduce(function (s, t) {
      return s + (t.status === "captured" ? Number(t.amount) || 0 : 0);
    }, 0);
  }

  /* ------------------------------------------------------------------ */
  /*  Outcome flag (meta.paymentOutcome)                                 */
  /* ------------------------------------------------------------------ */
  function getOutcome() {
    var s = A.Store.get();
    return (s.meta && s.meta.paymentOutcome) || "success";
  }

  function setOutcome(o) {
    var s = A.Store.get();
    s.meta = s.meta || {};
    s.meta.paymentOutcome = o === "failure" || o === "pending" ? o : "success";
    A.Store.set({ meta: s.meta });
    return s.meta.paymentOutcome;
  }

  /* ------------------------------------------------------------------ */
  /*  Labels / pills                                                     */
  /* ------------------------------------------------------------------ */
  function methodLabel(method) {
    var m = String(method || "").toLowerCase();
    if (m === "upi") return "UPI";
    if (m === "card") return "Credit / Debit Card";
    if (m === "netbanking") return "Net Banking";
    if (m === "wallet") return "Wallets";
    return method || "\u2014";
  }

  function methodLabelShort(method) {
    var m = String(method || "").toLowerCase();
    if (m === "upi") return "UPI";
    if (m === "card") return "Card";
    if (m === "netbanking") return "Net Banking";
    if (m === "wallet") return "Wallet";
    return method || "\u2014";
  }

  function txnPill(status) {
    var s = String(status || "").toLowerCase();
    if (s === "captured" || s === "success")
      return '<span class="pill pill--success">Successful</span>';
    if (s === "failed") return '<span class="pill pill--danger">Failed</span>';
    if (s === "pending" || s === "processing" || s === "created")
      return '<span class="pill pill--warning">Pending</span>';
    if (s === "refunded")
      return '<span class="pill pill--info">Refunded</span>';
    return (
      '<span class="pill pill--neutral">' +
      A.escapeHtml(status || "\u2014") +
      "</span>"
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Receipt number + invoice mutation on capture                       */
  /* ------------------------------------------------------------------ */
  function nextReceiptNumber(state) {
    var max = 0;
    (state.receipts || []).forEach(function (r) {
      var m = /-(\d+)$/.exec(r.receiptNumber || "");
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    var seq = String(max + 1);
    while (seq.length < 4) seq = "0" + seq;
    var yymm = TODAY.slice(2, 4) + TODAY.slice(5, 7); // "2702"
    return "RCPT-33-" + yymm + "-" + seq;
  }

  function applyToInvoice(txn) {
    var s = A.Store.get();
    var invs = s.invoices || [];
    var inv = null;
    for (var i = 0; i < invs.length; i++) {
      if (invs[i].invoiceNumber === txn.invoiceNumber) {
        inv = invs[i];
        break;
      }
    }
    if (!inv) return;

    inv.paid = round2((Number(inv.paid) || 0) + Number(txn.amount));

    var receiptNo = nextReceiptNumber(s);
    txn.receiptNumber = receiptNo;

    s.receipts = s.receipts || [];
    s.receipts.push({
      receiptNumber: receiptNo,
      collectionDate: TODAY,
      amount: txn.amount,
      mode: methodLabelShort(txn.method),
      reference: txn.paymentId || txn.orderId,
      status: "Success",
      invoiceNumber: txn.invoiceNumber,
    });

    A.Store.set({ invoices: s.invoices, receipts: s.receipts });
  }

  /* ------------------------------------------------------------------ */
  /*  createOrder                                                        */
  /* ------------------------------------------------------------------ */
  function createOrder(opts) {
    opts = opts || {};
    var flat = A.Store.getFlat();
    var list = getTxns();

    var txn = {
      id: rid("txn_", 10),
      orderId: rid("order_", 12),
      paymentId: null,
      invoiceNumber: opts.invoiceNumber,
      amount: round2(opts.amount || 0),
      currency: "INR",
      method: opts.method || "upi",
      methodDetail: opts.methodDetail || "",
      status: "created",
      failureReason: null,
      receiptNumber: null,
      createdAt: TODAY + "T" + hhmm() + ":00",
      capturedAt: null,
      by: flat.billToName || "Resident",
    };

    list.push(txn);
    saveTxns(list);
    return txn;
  }

  /* ------------------------------------------------------------------ */
  /*  process(txnId, outcome)                                            */
  /*    outcome: "success" | "failure" | "pending"                       */
  /* ------------------------------------------------------------------ */
  function process(txnId, outcome) {
    outcome = outcome || "success";

    var list = getTxns();
    var txn = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === txnId) {
        txn = list[i];
        break;
      }
    }
    if (!txn) return null;

    if (outcome === "success") {
      txn.status = "captured";
      txn.paymentId = rid("pay_", 14);
      txn.capturedAt = TODAY + "T" + hhmm() + ":00";
      txn.failureReason = null;
      applyToInvoice(txn);
    } else if (outcome === "failure") {
      txn.status = "failed";
      txn.paymentId = null;
      txn.failureReason =
        FAILURE_REASONS[Math.floor(Math.random() * FAILURE_REASONS.length)];
    } else {
      txn.status = "pending";
    }

    saveTxns(list);
    return txn;
  }

  /* ------------------------------------------------------------------ */
  /*  Public API                                                         */
  /* ------------------------------------------------------------------ */
  A.Pay = {
    METHODS: METHODS,
    UPI_APPS: UPI_APPS,
    BANKS: BANKS,
    WALLETS: WALLETS,
    FAILURE_REASONS: FAILURE_REASONS,

    getTxns: getTxns,
    getTxn: getTxn,
    listTxns: listTxns,
    capturedTotal: capturedTotal,

    createOrder: createOrder,
    process: process,

    getOutcome: getOutcome,
    setOutcome: setOutcome,

    methodLabel: methodLabel,
    methodLabelShort: methodLabelShort,
    txnPill: txnPill,
  };
})(window);
