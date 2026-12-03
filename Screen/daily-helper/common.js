/* =========================================================
   Aptivo Daily Helper — common.js
   Store (v1), helpers, seed. 6 helper categories.
   ========================================================= */
(function () {
  "use strict";

  /* ================= THEME ================= */
  const Theme = {
    colors: {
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
    },
    radius: { xs: 4, sm: 9, md: 13, lg: 17, pill: 9999 },
    spacing: { xs: 4, sm: 9, md: 17, lg: 26, xl: 34, xxl: 52 },
  };

  /* ================= CATEGORIES (locked) ================= */
  const CATEGORIES = [
    { id: "maid", label: "Maid", icon: "🧹", accent: "#007AFF" },
    { id: "cook", label: "Cook", icon: "🍳", accent: "#FF9500" },
    { id: "milkman", label: "Milkman", icon: "🥛", accent: "#34C759" },
    { id: "paperboy", label: "Paperboy", icon: "📰", accent: "#6b6b6b" },
    { id: "plumber", label: "Plumber", icon: "🔧", accent: "#FF3B30" },
    { id: "house-help", label: "House Helps", icon: "🏠", accent: "#AF52DE" },
  ];

  /* ================= STORE ================= */
  const KEY = "aptivo_daily_helper_v1";

  const todayISO = () => new Date().toISOString().slice(0, 10);
  const thisMonth = () => new Date().toISOString().slice(0, 7);

  /* Seed: build a realistic dataset with deterministic pseudo-random values */
  const seed = () => {
    const now = new Date();
    const iso = (d) => d.toISOString().slice(0, 10);

    /* ---- Helpers ---- */
    const helpers = [
      /* Maids (5) */
      {
        id: "h_m1",
        category: "maid",
        name: "Sunita Devi",
        maidCode: "MD-2024-0042",
        phone: "+91 98765 43210",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 4,
        timeSlots: ["07:00-10:00", "17:00-19:00"],
        rating: { overall: 4.6, count: 12 },
        attendance: {
          present: 28,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: ["A-101"],
      },
      {
        id: "h_m2",
        category: "maid",
        name: "Lakshmi Rao",
        maidCode: "MD-2024-0051",
        phone: "+91 98765 43211",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 6,
        timeSlots: ["06:30-09:30", "18:00-20:00"],
        rating: { overall: 4.2, count: 8 },
        attendance: {
          present: 26,
          total: 30,
          lastDate: iso(new Date(Date.now() - 864e5)),
          lastStatus: "present",
        },
        inside: false,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_m3",
        category: "maid",
        name: "Meena Kumari",
        maidCode: "MD-2024-0068",
        phone: "+91 98765 43212",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 2,
        timeSlots: ["08:00-11:00"],
        rating: { overall: 4.8, count: 5 },
        attendance: {
          present: 27,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: true,
        associatedWith: [],
      },
      {
        id: "h_m4",
        category: "maid",
        name: "Rekha Sharma",
        maidCode: "MD-2024-0073",
        phone: "+91 98765 43213",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 3,
        timeSlots: ["07:30-10:30", "16:30-18:30"],
        rating: { overall: 3.9, count: 4 },
        attendance: {
          present: 24,
          total: 30,
          lastDate: iso(new Date(Date.now() - 2 * 864e5)),
          lastStatus: "absent",
        },
        inside: true,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_m5",
        category: "maid",
        name: "Anita Singh",
        maidCode: "MD-2024-0081",
        phone: "+91 98765 43214",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 1,
        timeSlots: ["09:00-12:00"],
        rating: { overall: 0, count: 0 },
        attendance: {
          present: 0,
          total: 0,
          lastDate: null,
          lastStatus: "not-marked",
        },
        inside: false,
        isNew: true,
        associatedWith: [],
      },
      /* Cooks (3) */
      {
        id: "h_c1",
        category: "cook",
        name: "Kamla Bai",
        maidCode: "CK-2024-0011",
        phone: "+91 98765 43310",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 7,
        timeSlots: ["06:00-09:00", "17:00-20:00"],
        rating: { overall: 4.7, count: 9 },
        attendance: {
          present: 29,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: ["B-204"],
      },
      {
        id: "h_c2",
        category: "cook",
        name: "Radha Kumari",
        maidCode: "CK-2024-0023",
        phone: "+91 98765 43311",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 3,
        timeSlots: ["07:00-10:00"],
        rating: { overall: 4.1, count: 6 },
        attendance: {
          present: 22,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_c3",
        category: "cook",
        name: "Shanti Devi",
        maidCode: "CK-2024-0034",
        phone: "+91 98765 43312",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 5,
        timeSlots: ["18:00-21:00"],
        rating: { overall: 4.5, count: 3 },
        attendance: {
          present: 25,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: false,
        isNew: true,
        associatedWith: [],
      },
      /* Milkmen (2) */
      {
        id: "h_mi1",
        category: "milkman",
        name: "Ramesh Yadav",
        maidCode: "MK-2024-0008",
        phone: "+91 98765 43410",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 8,
        timeSlots: ["05:00-07:00"],
        rating: { overall: 4.8, count: 15 },
        attendance: {
          present: 30,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: ["A-101"],
      },
      {
        id: "h_mi2",
        category: "milkman",
        name: "Suresh Patel",
        maidCode: "MK-2024-0015",
        phone: "+91 98765 43411",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 2,
        timeSlots: ["05:30-07:30"],
        rating: { overall: 4.0, count: 4 },
        attendance: {
          present: 24,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: false,
        isNew: true,
        associatedWith: [],
      },
      /* Paperboys (2) */
      {
        id: "h_p1",
        category: "paperboy",
        name: "Ajay Kumar",
        maidCode: "PB-2024-0011",
        phone: "+91 98765 43510",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 3,
        timeSlots: ["05:00-06:30"],
        rating: { overall: 4.3, count: 7 },
        attendance: {
          present: 28,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_p2",
        category: "paperboy",
        name: "Vijay Singh",
        maidCode: "PB-2024-0018",
        phone: "+91 98765 43511",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 1,
        timeSlots: ["06:00-07:00"],
        rating: { overall: 0, count: 0 },
        attendance: {
          present: 0,
          total: 0,
          lastDate: null,
          lastStatus: "not-marked",
        },
        inside: false,
        isNew: true,
        associatedWith: [],
      },
      /* Plumbers (2) */
      {
        id: "h_pl1",
        category: "plumber",
        name: "Mohan Lal",
        maidCode: "PL-2024-0005",
        phone: "+91 98765 43610",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 10,
        timeSlots: ["09:00-18:00"],
        rating: { overall: 4.6, count: 11 },
        attendance: {
          present: 0,
          total: 0,
          lastDate: null,
          lastStatus: "on-demand",
        },
        inside: true,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_pl2",
        category: "plumber",
        name: "Dinesh Verma",
        maidCode: "PL-2024-0012",
        phone: "+91 98765 43611",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 5,
        timeSlots: ["10:00-19:00"],
        rating: { overall: 4.1, count: 3 },
        attendance: {
          present: 0,
          total: 0,
          lastDate: null,
          lastStatus: "on-demand",
        },
        inside: false,
        isNew: false,
        associatedWith: [],
      },
      /* House Helps (2) */
      {
        id: "h_hh1",
        category: "house-help",
        name: "Geeta Bai",
        maidCode: "HH-2024-0007",
        phone: "+91 98765 43710",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 5,
        timeSlots: ["08:00-13:00"],
        rating: { overall: 4.4, count: 10 },
        attendance: {
          present: 27,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: true,
        isNew: false,
        associatedWith: [],
      },
      {
        id: "h_hh2",
        category: "house-help",
        name: "Savita Rani",
        maidCode: "HH-2024-0014",
        phone: "+91 98765 43711",
        photoUrl: null,
        society: "Aptivo Green Meadows",
        workExperienceYears: 2,
        timeSlots: ["14:00-18:00"],
        rating: { overall: 4.2, count: 5 },
        attendance: {
          present: 25,
          total: 30,
          lastDate: iso(now),
          lastStatus: "present",
        },
        inside: false,
        isNew: true,
        associatedWith: [],
      },
    ];

    /* ---- Attendance (last 60 days for every helper) ---- */
    const attendance = [];
    for (let dayOffset = 0; dayOffset < 60; dayOffset++) {
      const d = new Date(now);
      d.setDate(d.getDate() - dayOffset);
      const date = iso(d);
      const dow = d.getDay();
      helpers.forEach((h, idx) => {
        const seedVal = (idx * 7 + dayOffset * 13) % 20;
        let status = "present";
        if (dow === 0) status = "weekly-off";
        else if (seedVal === 0) status = "absent";
        else if (seedVal === 1) status = "half-day";
        else if (seedVal === 2) status = "leave";
        attendance.push({ helperId: h.id, date, status });
      });
    }

    /* ---- Reviews ---- */
    const reviews = [
      {
        id: "rv1",
        helperId: "h_m1",
        reviewerFlat: "A-101",
        reviewerName: "Sharma Family",
        rating: 5,
        feedback: "Sunita is very punctual and thorough. Highly recommended!",
        at: iso(new Date(Date.now() - 3 * 864e5)) + "T10:00:00",
      },
      {
        id: "rv2",
        helperId: "h_m1",
        reviewerFlat: "B-204",
        reviewerName: "Gupta Family",
        rating: 4,
        feedback:
          "Good work overall. Sometimes runs a bit late in the evenings.",
        at: iso(new Date(Date.now() - 8 * 864e5)) + "T18:00:00",
      },
      {
        id: "rv3",
        helperId: "h_m1",
        reviewerFlat: "C-101",
        reviewerName: "Iyer Family",
        rating: 5,
        feedback: "Trustworthy and polite. She's been with us for 2 years.",
        at: iso(new Date(Date.now() - 12 * 864e5)) + "T09:00:00",
      },
      {
        id: "rv4",
        helperId: "h_m2",
        reviewerFlat: "A-103",
        reviewerName: "Kapoor Family",
        rating: 4,
        feedback: "Reliable and does deep cleaning well.",
        at: iso(new Date(Date.now() - 5 * 864e5)) + "T11:00:00",
      },
      {
        id: "rv5",
        helperId: "h_m3",
        reviewerFlat: "B-101",
        reviewerName: "Rao Family",
        rating: 5,
        feedback: "Excellent cook as well! Very hardworking.",
        at: iso(new Date(Date.now() - 2 * 864e5)) + "T08:30:00",
      },
      {
        id: "rv6",
        helperId: "h_c1",
        reviewerFlat: "B-204",
        reviewerName: "Nair Family",
        rating: 5,
        feedback: "Best cook in the society. Food is delicious and on time.",
        at: iso(new Date(Date.now() - 6 * 864e5)) + "T19:00:00",
      },
    ];

    return {
      helpers,
      attendance,
      reviews,
      currentFlat: "A-101",
      currentRole: "resident",
      seededAt: Date.now(),
      schemaVersion: 1,
    };
  };

  const read = () => {
    let raw = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch (e) {}
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.helpers) && parsed.helpers.length)
          return parsed;
      } catch (e) {}
    }
    const s = seed();
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {}
    return s;
  };
  const write = (data) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {}
    window.dispatchEvent(new Event("aptivo:store"));
  };

  /* ================= STORE API ================= */
  const Store = {
    get: () => read(),
    set: (data) => write(data),
    reset: () => {
      try {
        localStorage.removeItem(KEY);
      } catch (e) {}
      return read();
    },

    /* Helpers */
    getHelpers: (category) => {
      const s = read();
      return category
        ? s.helpers.filter((h) => h.category === category)
        : s.helpers;
    },
    getHelper: (id) => read().helpers.find((h) => h.id === id),
    updateHelper: (id, patch) => {
      const s = read();
      const idx = s.helpers.findIndex((h) => h.id === id);
      if (idx < 0) return null;
      s.helpers[idx] = { ...s.helpers[idx], ...patch };
      write(s);
      return s.helpers[idx];
    },

    /* Attendance */
    getAttendanceForMonth: (helperId, month) => {
      const s = read();
      return s.attendance.filter(
        (a) => a.helperId === helperId && a.date.startsWith(month),
      );
    },
    getAttendanceForDay: (helperId, date) => {
      const s = read();
      return s.attendance.find(
        (a) => a.helperId === helperId && a.date === date,
      );
    },

    /* Reviews */
    getReviewsForHelper: (helperId) => {
      const s = read();
      return s.reviews
        .filter((r) => r.helperId === helperId)
        .sort((a, b) => (a.at < b.at ? 1 : -1));
    },
    addReview: (payload) => {
      const s = read();
      const rev = {
        id: "rv_" + Date.now(),
        helperId: payload.helperId,
        reviewerFlat: payload.reviewerFlat || s.currentFlat,
        reviewerName: payload.reviewerName || "You",
        rating: payload.rating,
        feedback: payload.feedback || "",
        at: new Date().toISOString(),
      };
      s.reviews.push(rev);
      /* recompute aggregate */
      const all = s.reviews.filter((r) => r.helperId === payload.helperId);
      if (all.length) {
        const avg = all.reduce((t, r) => t + r.rating, 0) / all.length;
        const h = s.helpers.find((x) => x.id === payload.helperId);
        if (h) h.rating = { overall: +avg.toFixed(2), count: all.length };
      }
      write(s);
      return rev;
    },

    /* Household */
    addToHousehold: (helperId) => {
      const s = read();
      const h = s.helpers.find((x) => x.id === helperId);
      if (!h) return null;
      if (!h.associatedWith.includes(s.currentFlat)) {
        h.associatedWith.push(s.currentFlat);
        write(s);
      }
      return h;
    },
    removeFromHousehold: (helperId) => {
      const s = read();
      const h = s.helpers.find((x) => x.id === helperId);
      if (!h) return null;
      h.associatedWith = h.associatedWith.filter((f) => f !== s.currentFlat);
      write(s);
      return h;
    },
    isInHousehold: (helperId) => {
      const s = read();
      const h = s.helpers.find((x) => x.id === helperId);
      return h ? h.associatedWith.includes(s.currentFlat) : false;
    },
  };

  /* ================= HELPERS ================= */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const getParam = (name) => new URLSearchParams(location.search).get(name);
  const escapeHtml = (str) =>
    String(str).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const initials = (name) =>
    String(name)
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const fmtDate = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      weekday: "short",
    });
  };
  const fmtMonth = (m) => {
    const d = new Date(m + "-01T00:00:00");
    return d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  };
  const fmtDateTime = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusPill = (status) => {
    const map = {
      present: { cls: "pill-success", label: "Present" },
      absent: { cls: "pill-danger", label: "Absent" },
      "half-day": { cls: "pill-warning", label: "Half-Day" },
      leave: { cls: "pill-neutral", label: "Leave" },
      "weekly-off": { cls: "pill-neutral", label: "Weekly Off" },
      "not-marked": { cls: "pill-neutral", label: "No Record" },
      "on-demand": { cls: "pill-primary", label: "On-Demand" },
    };
    const m = map[status] || map["not-marked"];
    return `<span class="pill ${m.cls}">${m.label}</span>`;
  };

  const starsHtml = (value, size = "16px") => {
    let out = `<span class="stars" style="font-size:${size}">`;
    for (let i = 1; i <= 5; i++) {
      out += `<span class="${i <= Math.round(value) ? "" : "empty"}">★</span>`;
    }
    return out + "</span>";
  };

  const categoryInfo = (id) =>
    CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];

  /* ================= TOAST ================= */
  let toastTimer = null;
  const toast = (msg) => {
    let el = qs(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  };

  /* ================= SHEET ================= */
  const openSheet = (title, bodyHtml, onMount) => {
    closeSheet();
    const backdrop = document.createElement("div");
    backdrop.className = "sheet-backdrop";
    backdrop.onclick = closeSheet;
    const sheet = document.createElement("div");
    sheet.className = "sheet";
    sheet.innerHTML = `<div class="sheet-handle"></div><h3>${escapeHtml(title)}</h3>${bodyHtml}`;
    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      sheet.classList.add("open");
    });
    if (typeof onMount === "function") onMount(sheet);
  };

  const closeSheet = () => {
    qsa(".sheet-backdrop, .sheet").forEach((el) => {
      el.classList.remove("open");
      setTimeout(() => el.remove(), 260);
    });
  };

  /* ================= CONFIRM ================= */
  const confirm = (opts) => {
    return new Promise((resolve) => {
      const backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `
        <div class="modal">
          <h3>${escapeHtml(opts.title || "Are you sure?")}</h3>
          <p>${escapeHtml(opts.message || "")}</p>
          <div class="modal-actions">
            <button class="btn btn-secondary" data-act="cancel">${escapeHtml(opts.cancelText || "Cancel")}</button>
            <button class="btn ${opts.danger ? "btn-danger" : "btn-primary"}" data-act="ok">${escapeHtml(opts.okText || "Confirm")}</button>
          </div>
        </div>`;
      document.body.appendChild(backdrop);
      requestAnimationFrame(() => backdrop.classList.add("open"));
      const done = (val) => {
        backdrop.classList.remove("open");
        setTimeout(() => backdrop.remove(), 220);
        resolve(val);
      };
      backdrop.querySelector('[data-act="cancel"]').onclick = () => done(false);
      backdrop.querySelector('[data-act="ok"]').onclick = () => done(true);
      backdrop.onclick = (e) => {
        if (e.target === backdrop) done(false);
      };
    });
  };

  /* ================= ROLE SWITCH (dev aid) ================= */
  const mountRoleSwitch = () => {
    if (qs(".role-switch")) return;
    const wrap = document.createElement("div");
    wrap.className = "role-switch";
    wrap.style.cssText =
      "position:fixed;top:8px;right:8px;background:rgba(26,26,26,.85);color:#fff;font-size:11px;font-weight:600;padding:5px 9px;border-radius:9999px;z-index:999;display:flex;gap:6px;align-items:center;";
    wrap.innerHTML = `
      <span>Flat:</span>
      <select id="__flatSel" style="background:transparent;color:#fff;border:none;font-size:11px;font-weight:600;outline:none;cursor:pointer;">
        <option>A-101</option><option>B-204</option><option>C-101</option><option>A-103</option><option>B-101</option>
      </select>`;
    document.body.appendChild(wrap);
    const sel = wrap.querySelector("#__flatSel");
    sel.value = Store.get().currentFlat;
    sel.onchange = () => {
      const s = Store.get();
      s.currentFlat = sel.value;
      Store.set(s);
      toast("Flat → " + sel.value);
      setTimeout(() => location.reload(), 300);
    };
  };

  /* ================= DOM ready ================= */
  const onReady = (fn) => {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  };

  /* ================= EXPORTS ================= */
  window.Aptivo = {
    Theme,
    CATEGORIES,
    Store,
    qs,
    qsa,
    getParam,
    escapeHtml,
    initials,
    fmtDate,
    fmtMonth,
    fmtDateTime,
    todayISO,
    thisMonth,
    statusPill,
    starsHtml,
    categoryInfo,
    toast,
    openSheet,
    closeSheet,
    confirm,
    onReady,
    mountRoleSwitch,
  };

  window.Aptivo.selfTest = function () {
    const s = Store.get();
    const out = {
      schema: s.schemaVersion,
      helpers: s.helpers.length,
      maids: s.helpers.filter((h) => h.category === "maid").length,
      cooks: s.helpers.filter((h) => h.category === "cook").length,
      milkmen: s.helpers.filter((h) => h.category === "milkman").length,
      paperboys: s.helpers.filter((h) => h.category === "paperboy").length,
      plumbers: s.helpers.filter((h) => h.category === "plumber").length,
      houseHelps: s.helpers.filter((h) => h.category === "house-help").length,
      attendance: s.attendance.length,
      reviews: s.reviews.length,
      flat: s.currentFlat,
    };
    console.table(out);
    return out;
  };
})();
