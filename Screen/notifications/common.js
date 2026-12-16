/* ==========================================================================
   Aptivo — User App · Notification Centre
   common.js  ·  exposes window.Aptivo
   No framework, no build step, no network. Data mocked in localStorage.
   Storage key: aptivo_notifications_v1
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_KEY = "aptivo_notifications_v1";

  /* ------------------------------------------------------------------ */
  /*  Theme                                                              */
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
  /*  Category metadata                                                  */
  /* ------------------------------------------------------------------ */
  var CAT = {
    finance: { label: "Finance", icon: "\u20B9", color: "#007AFF" },
    security: { label: "Security", icon: "\uD83D\uDD12", color: "#FF3B30" },
    general: { label: "General", icon: "\uD83D\uDCE2", color: "#6b6b6b" },
    community: { label: "Community", icon: "\uD83D\uDC65", color: "#34C759" },
    service: { label: "Service", icon: "\uD83D\uDEE0\uFE0F", color: "#FF9500" },
    promotional: {
      label: "Promotional",
      icon: "\uD83C\uDF81",
      color: "#AF52DE",
    },
  };

  var CAT_ORDER = [
    "finance",
    "security",
    "general",
    "community",
    "service",
    "promotional",
  ];

  /* ------------------------------------------------------------------ */
  /*  Small helpers                                                      */
  /* ------------------------------------------------------------------ */
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function minAgo(n) {
    return new Date(Date.now() - n * 60 * 1000).toISOString();
  }

  function hexToRgb(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return { r: 107, g: 107, b: 107 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgba(hex, a) {
    var c = hexToRgb(hex);
    return "rgba(" + c.r + "," + c.g + "," + c.b + "," + a + ")";
  }

  /* ------------------------------------------------------------------ */
  /*  Attachment SVGs (inline data URLs — no network)                    */
  /* ------------------------------------------------------------------ */
  var AGM_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">' +
    '<rect width="640" height="360" fill="#007AFF"/>' +
    '<rect x="24" y="24" width="592" height="312" rx="20" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="4"/>' +
    '<text x="320" y="150" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#ffffff">AGM 2027</text>' +
    '<text x="320" y="200" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#dbe8ff">Annual General Meeting</text>' +
    '<text x="320" y="252" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#dbe8ff">25 February 2027 \u00B7 Clubhouse</text>' +
    '<text x="320" y="300" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#9fc0ff">The Royal Heritage Society</text>' +
    "</svg>";

  var HOLI_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">' +
    "<defs>" +
    '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#FF3B30"/>' +
    '<stop offset="0.33" stop-color="#FF9500"/>' +
    '<stop offset="0.66" stop-color="#34C759"/>' +
    '<stop offset="1" stop-color="#007AFF"/>' +
    "</linearGradient>" +
    "</defs>" +
    '<rect width="640" height="360" fill="url(#g)"/>' +
    '<circle cx="120" cy="80" r="90" fill="#ffffff" fill-opacity="0.15"/>' +
    '<circle cx="520" cy="280" r="130" fill="#ffffff" fill-opacity="0.12"/>' +
    '<text x="320" y="170" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#ffffff">HOLI</text>' +
    '<text x="320" y="220" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#ffffff" fill-opacity="0.92">Celebration \u00B7 5 March 2027</text>' +
    '<text x="320" y="270" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#ffffff" fill-opacity="0.82">Join us at the central lawn</text>' +
    "</svg>";

  function svgDataUrl(svg) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  /* ------------------------------------------------------------------ */
  /*  Seed — 12 notifications, 8 unread                                  */
  /* ------------------------------------------------------------------ */
  function seedState() {
    var notifications = [
      {
        id: "n01",
        category: "finance",
        title: "Payment received \u2014 \u20B922,145",
        preview:
          "Your payment for November 2026 was successful via Google Pay.",
        body:
          "We have received \u20B922,145 towards invoice INV-33-2610-0007 (November 2026).\n\n" +
          "Payment method: UPI \u00B7 Google Pay\n" +
          "Reference: UPI/402312345678\n" +
          "Receipt number: RCPT-33-2610-0042\n\n" +
          "Your invoice balance is now zero. You can view the receipt in your Finance section at any time.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo Finance",
        senderRole: "Automated",
        senderInitials: "AF",
        createdAt: minAgo(30),
        read: true,
        deepLink: "../finance/invoice-details.html?id=INV-33-2610-0007",
        deepLinkLabel: "View invoice",
        priority: "normal",
      },
      {
        id: "n02",
        category: "finance",
        title: "Invoice overdue \u2014 INV-33-2612-0009",
        preview:
          "January 2027 invoice of \u20B937,300 is 26 days overdue. Please settle soon.",
        body:
          "Your January 2027 invoice INV-33-2612-0009 is now overdue.\n\n" +
          "Invoice total: \u20B937,300\n" +
          "Due date: 15 January 2027\n" +
          "Days overdue: 26\n\n" +
          "To avoid late-payment interest, please settle this invoice through the Finance section or at the society office.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo Finance",
        senderRole: "Automated",
        senderInitials: "AF",
        createdAt: minAgo(120),
        read: false,
        deepLink: "../finance/invoice-details.html?id=INV-33-2612-0009",
        deepLinkLabel: "Open invoice",
        priority: "high",
      },
      {
        id: "n03",
        category: "finance",
        title: "Payment failed \u2014 card declined",
        preview:
          "Your attempt to pay \u20B936,800 failed. Reason: insufficient funds.",
        body:
          "A payment attempt of \u20B936,800 for invoice INV-33-2611-0008 did not go through.\n\n" +
          "Reason: Insufficient funds\n" +
          "Method: Card \u00B7 Visa \u2022\u2022\u2022\u2022 4821\n\n" +
          "No amount was deducted. You can retry the payment using a different card or UPI.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo Finance",
        senderRole: "Automated",
        senderInitials: "AF",
        createdAt: minAgo(180),
        read: false,
        deepLink: "../finance/pay-invoice.html?id=INV-33-2611-0008",
        deepLinkLabel: "Retry payment",
        priority: "high",
      },
      {
        id: "n04",
        category: "security",
        title: "New login detected",
        preview:
          "A new sign-in was made to your Aptivo account from Chrome on Android.",
        body:
          "We noticed a new sign-in to your Aptivo account.\n\n" +
          "Device: Android \u00B7 Chrome\n" +
          "Location: Bengaluru, India\n" +
          "Time: just now\n\n" +
          "If this was you, no action is needed. If not, please change your password immediately from Settings \u2192 Security.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo Security",
        senderRole: "Automated",
        senderInitials: "AS",
        createdAt: minAgo(240),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "high",
      },
      {
        id: "n05",
        category: "security",
        title: "Password changed",
        preview: "Your Aptivo account password was updated successfully.",
        body:
          "Your account password was changed on 10 Feb 2027.\n\n" +
          "If you did not make this change, contact the society administrator immediately so they can lock the account.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo Security",
        senderRole: "Automated",
        senderInitials: "AS",
        createdAt: minAgo(60 * 24 + 30),
        read: true,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n06",
        category: "general",
        title: "Society AGM on 25 February",
        preview:
          "Annual General Meeting at the clubhouse. All residents invited.",
        body:
          "The Annual General Meeting of The Royal Heritage Society will be held on:\n\n" +
          "Date: 25 February 2027\n" +
          "Time: 6:30 PM\n" +
          "Venue: Clubhouse, Ground Floor\n\n" +
          "Agenda includes budget review for FY 2027-28, election of committee members, and updates on upcoming projects. Residents are encouraged to attend.",
        imageDataUrl: svgDataUrl(AGM_SVG),
        imageCaption: "AGM 2027 \u00B7 The Royal Heritage Society",
        senderName: "Society Office",
        senderRole: "Secretary",
        senderInitials: "SO",
        createdAt: minAgo(60 * 5),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n07",
        category: "community",
        title: "Holi celebration \u2014 5 March",
        preview:
          "Join the Holi celebrations at the central lawn. Music, colours, snacks.",
        body:
          "Let's celebrate Holi together!\n\n" +
          "Date: 5 March 2027\n" +
          "Time: 10:00 AM onwards\n" +
          "Venue: Central Lawn\n\n" +
          "There will be music, organic colours, and snacks for everyone. Please bring a change of clothes and stay hydrated. Children must be accompanied by an adult.",
        imageDataUrl: svgDataUrl(HOLI_SVG),
        imageCaption: "Holi 2027 \u00B7 Central Lawn",
        senderName: "Cultural Committee",
        senderRole: "Chairperson",
        senderInitials: "CC",
        createdAt: minAgo(60 * 7),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n08",
        category: "community",
        title: "New gym opening soon",
        preview:
          "The upgraded gym at Tower B will open on 1 March. Free trial for residents.",
        body:
          "The society gym at Tower B is being upgraded with new equipment.\n\n" +
          "Opening date: 1 March 2027\n" +
          "Trial: Free for all residents during the first week\n\n" +
          "An induction session will be scheduled \u2014 look out for a follow-up notification.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Society Office",
        senderRole: "Facility Manager",
        senderInitials: "SO",
        createdAt: minAgo(60 * 24 * 2),
        read: true,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n09",
        category: "service",
        title: "Water supply maintenance",
        preview:
          "Water supply will be paused from 10 AM to 2 PM on 14 February.",
        body:
          "Scheduled maintenance on the main water line will affect supply across the society.\n\n" +
          "Date: 14 February 2027\n" +
          "Time: 10:00 AM \u2013 2:00 PM\n\n" +
          "Please store water in advance. We apologise for the inconvenience.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Facility Team",
        senderRole: "Maintenance",
        senderInitials: "FT",
        createdAt: minAgo(60 * 24 * 3),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n10",
        category: "service",
        title: "Lift servicing \u2014 Block A",
        preview:
          "Lift in Block A will be under maintenance on 12 February, 9 AM to 12 PM.",
        body:
          "The lift in Block A will be serviced on 12 February 2027 from 9:00 AM to 12:00 PM.\n\n" +
          "During this window, please use the service lift in Block B. We thank you for your cooperation.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Facility Team",
        senderRole: "Maintenance",
        senderInitials: "FT",
        createdAt: minAgo(60 * 24 * 4),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "normal",
      },
      {
        id: "n11",
        category: "promotional",
        title: "Aptivo Premium \u2014 20% off",
        preview:
          "Upgrade to Aptivo Premium and save 20% on annual plans this month.",
        body:
          "Aptivo Premium gives you priority support, advanced visitor management, and enhanced security alerts.\n\n" +
          "Use code APTIVO20 at checkout to get 20% off on annual plans. Offer valid until 28 February 2027.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Aptivo",
        senderRole: "Marketing",
        senderInitials: "AP",
        createdAt: minAgo(60 * 24 * 5),
        read: true,
        deepLink: null,
        deepLinkLabel: "",
        priority: "low",
      },
      {
        id: "n12",
        category: "general",
        title: "Monthly newsletter \u2014 February",
        preview:
          "Highlights from January: new parking rules, water meter readings, events.",
        body:
          "Here is your February newsletter.\n\n" +
          "\u2022 New parking rules effective 1 March\n" +
          "\u2022 Water meter readings were completed on 5 February\n" +
          "\u2022 Upcoming events: Holi (5 March), AGM (25 February)\n\n" +
          "Read the full newsletter at the society notice board or contact the office.",
        imageDataUrl: null,
        imageCaption: "",
        senderName: "Society Office",
        senderRole: "Secretary",
        senderInitials: "SO",
        createdAt: minAgo(60 * 24 * 6),
        read: false,
        deepLink: null,
        deepLinkLabel: "",
        priority: "low",
      },
    ];

    return {
      notifications: notifications,
      settings: {
        push: true,
        categories: {
          general: true,
          community: true,
          service: true,
          promotional: false,
        },
        sound: true,
        vibration: true,
      },
      seededAt: Date.now(),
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
      Array.isArray(s.notifications) &&
      s.settings &&
      typeof s.settings === "object"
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

  function fmtDate(iso) {
    if (!iso) return "\u2014";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.getDate() + " " + MON_SHORT[d.getMonth()] + " " + d.getFullYear();
  }

  function fmtDateTime(iso) {
    if (!iso) return "\u2014";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    var hh = d.getHours();
    var mm = pad2(d.getMinutes());
    var ap = hh >= 12 ? "PM" : "AM";
    var hh12 = hh % 12 || 12;
    return (
      d.getDate() +
      " " +
      MON_SHORT[d.getMonth()] +
      " " +
      d.getFullYear() +
      " \u00B7 " +
      hh12 +
      ":" +
      mm +
      " " +
      ap
    );
  }

  function fmtTimeAgo(iso) {
    if (!iso) return "\u2014";
    var t = new Date(iso).getTime();
    if (isNaN(t)) return String(iso);
    var diff = Date.now() - t;
    if (diff < 0) diff = 0;
    var sec = Math.floor(diff / 1000);
    if (sec < 45) return "just now";
    var min = Math.floor(sec / 60);
    if (min < 60) return min + "m ago";
    var hr = Math.floor(min / 60);
    if (hr < 24) return hr + "h ago";
    var day = Math.floor(hr / 24);
    if (day === 1) return "yesterday";
    if (day < 7) return day + "d ago";
    return fmtDate(iso);
  }

  function todayISO() {
    var d = new Date();
    return (
      d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate())
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Category helpers                                                   */
  /* ------------------------------------------------------------------ */
  function categoryMeta(cat) {
    return CAT[cat] || CAT.general;
  }
  function categoryLabel(cat) {
    return categoryMeta(cat).label;
  }
  function categoryIcon(cat) {
    return categoryMeta(cat).icon;
  }
  function categoryColor(cat) {
    return categoryMeta(cat).color;
  }

  function categoryPill(cat) {
    var c = categoryMeta(cat);
    return (
      '<span class="pill" style="background:' +
      rgba(c.color, 0.14) +
      ";color:" +
      c.color +
      '">' +
      escapeHtml(c.label) +
      "</span>"
    );
  }

  function categoryTileStyle(cat) {
    var c = categoryMeta(cat);
    return "background:" + rgba(c.color, 0.14) + ";color:" + c.color + ";";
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

    /* Filtered, newest-first */
    getNotifications: function (opts) {
      opts = opts || {};
      load();
      var list = state.notifications.slice();
      list.sort(function (a, b) {
        return String(b.createdAt).localeCompare(String(a.createdAt));
      });

      if (opts.tab === "unread") {
        list = list.filter(function (n) {
          return !n.read;
        });
      }

      if (opts.category && opts.category !== "all") {
        list = list.filter(function (n) {
          return n.category === opts.category;
        });
      }

      return list;
    },

    getNotification: function (id) {
      load();
      for (var i = 0; i < state.notifications.length; i++) {
        if (state.notifications[i].id === id) return state.notifications[i];
      }
      return null;
    },

    markRead: function (id) {
      var s = load();
      for (var i = 0; i < s.notifications.length; i++) {
        if (s.notifications[i].id === id) {
          s.notifications[i].read = true;
          break;
        }
      }
      save(s);
    },

    markUnread: function (id) {
      var s = load();
      for (var i = 0; i < s.notifications.length; i++) {
        if (s.notifications[i].id === id) {
          s.notifications[i].read = false;
          break;
        }
      }
      save(s);
    },

    toggleRead: function (id) {
      var n = this.getNotification(id);
      if (!n) return;
      if (n.read) this.markUnread(id);
      else this.markRead(id);
    },

    markAllRead: function () {
      var s = load();
      s.notifications.forEach(function (n) {
        n.read = true;
      });
      save(s);
    },

    deleteNotification: function (id) {
      var s = load();
      s.notifications = s.notifications.filter(function (n) {
        return n.id !== id;
      });
      save(s);
    },

    clearAll: function () {
      var s = load();
      s.notifications = [];
      save(s);
    },

    unreadCount: function () {
      load();
      return state.notifications.filter(function (n) {
        return !n.read;
      }).length;
    },

    counts: function () {
      load();
      var byCategory = {};
      CAT_ORDER.forEach(function (k) {
        byCategory[k] = 0;
      });
      var unread = 0;
      state.notifications.forEach(function (n) {
        if (byCategory[n.category] === undefined) byCategory[n.category] = 0;
        byCategory[n.category]++;
        if (!n.read) unread++;
      });
      return {
        total: state.notifications.length,
        unread: unread,
        read: state.notifications.length - unread,
        byCategory: byCategory,
      };
    },

    /* ---- settings ---- */
    getSettings: function () {
      load();
      return state.settings;
    },

    updateSettings: function (patch) {
      var s = load();
      s.settings = s.settings || {};
      if (patch && typeof patch === "object") {
        Object.keys(patch).forEach(function (k) {
          if (
            k === "categories" &&
            patch.categories &&
            typeof patch.categories === "object"
          ) {
            s.settings.categories = s.settings.categories || {};
            Object.keys(patch.categories).forEach(function (ck) {
              s.settings.categories[ck] = !!patch.categories[ck];
            });
          } else {
            s.settings[k] = patch[k];
          }
        });
      }
      save(s);
      return s.settings;
    },

    resetSettings: function () {
      var s = load();
      s.settings = {
        push: true,
        categories: {
          general: true,
          community: true,
          service: true,
          promotional: false,
        },
        sound: true,
        vibration: true,
      };
      save(s);
      return s.settings;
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

      openSheet(title, body, function (root) {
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

      if (_sheetEls && _sheetEls.overlay) {
        _sheetEls.overlay.addEventListener("click", function () {
          finish(false);
        });
      }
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
    var rows = state.notifications.map(function (n) {
      return {
        id: n.id,
        category: n.category,
        title: n.title,
        read: n.read,
        createdAt: n.createdAt,
      };
    });
    if (global.console && console.table) console.table(rows);

    var c = Store.counts();
    var out = {
      storageKey: STORAGE_KEY,
      total: c.total,
      unread: c.unread,
      read: c.read,
      byCategory: c.byCategory,
      settings: state.settings,
    };
    if (global.console && console.log)
      console.log("Aptivo Notifications — selfTest", out);
    return out;
  }

  /* ------------------------------------------------------------------ */
  /*  Public API                                                         */
  /* ------------------------------------------------------------------ */
  global.Aptivo = {
    Theme: Theme,
    Store: Store,
    qs: qs,
    qsa: qsa,
    getParam: getParam,
    escapeHtml: escapeHtml,
    fmtDate: fmtDate,
    fmtDateTime: fmtDateTime,
    fmtTimeAgo: fmtTimeAgo,
    todayISO: todayISO,
    categoryLabel: categoryLabel,
    categoryIcon: categoryIcon,
    categoryColor: categoryColor,
    categoryPill: categoryPill,
    categoryTileStyle: categoryTileStyle,
    rgba: rgba,
    CAT: CAT,
    CAT_ORDER: CAT_ORDER,
    toast: toast,
    openSheet: openSheet,
    closeSheet: closeSheet,
    confirm: confirm,
    onReady: onReady,
    selfTest: selfTest,
  };
})(window);
