/* ============================================================
   RENDEZ-VOUS — choix du créneau puis envoi
   · En ligne : POST vers FormSubmit (e-mail, sans serveur)
   · En local (file://) : bascule automatique sur WhatsApp pré-rempli
   ============================================================ */
(function () {
  "use strict";

  var form = document.getElementById("bookingForm");
  if (!form) return;

  var WA_NUMBER = "242064207628";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/sametonembani@gmail.com";
  var TIMES = ["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"];
  var DAY_COUNT = 12;

  var daysEl = document.getElementById("days");
  var timesEl = document.getElementById("times");
  var chipsEl = document.getElementById("packChips");
  var fPack = document.getElementById("fPack");
  var fDay = document.getElementById("fDay");
  var fTime = document.getElementById("fTime");
  var summarySlot = document.getElementById("summarySlot");
  var summaryNote = document.querySelector(".summary__note");
  var statusEl = document.getElementById("bookingStatus");
  var submitBtn = document.getElementById("bookingSubmit");
  var waLink = document.getElementById("waFallback");

  var state = { pack: "", date: null, time: "" };

  function locale() {
    return document.documentElement.lang === "en" ? "en-GB" : "fr-FR";
  }

  function tr(key) {
    return typeof t === "function" ? t(key) : key;
  }

  function fmtLong(date) {
    return date.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
  }

  function fmtShort(date) {
    return date.toLocaleDateString(locale(), { weekday: "short" }).replace(/\.$/, "");
  }

  function iso(date) {
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
  }

  /* ---------- jours disponibles ---------- */
  function buildDays() {
    daysEl.textContent = "";
    var cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    cursor.setDate(cursor.getDate() + 1);
    var made = 0;

    while (made < DAY_COUNT) {
      if (cursor.getDay() !== 0) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "day";
        btn.dataset.iso = iso(cursor);
        var num = document.createElement("b");
        num.textContent = String(cursor.getDate());
        var wd = document.createElement("span");
        wd.textContent = fmtShort(cursor);
        btn.appendChild(num);
        btn.appendChild(wd);
        btn.addEventListener("click", onDayClick);
        if (state.date && iso(state.date) === btn.dataset.iso) btn.classList.add("is-active");
        daysEl.appendChild(btn);
        made++;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  function onDayClick(e) {
    var btn = e.currentTarget;
    var parts = btn.dataset.iso.split("-");
    state.date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    Array.prototype.forEach.call(daysEl.children, function (el) {
      el.classList.toggle("is-active", el === btn);
    });
    updateSummary();
  }

  /* ---------- heures ---------- */
  function buildTimes() {
    timesEl.textContent = "";
    TIMES.forEach(function (time) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "time";
      btn.dataset.time = time;
      btn.textContent = time;
      btn.addEventListener("click", function () {
        state.time = time;
        Array.prototype.forEach.call(timesEl.children, function (el) {
          el.classList.toggle("is-active", el === btn);
        });
        updateSummary();
      });
      timesEl.appendChild(btn);
    });
  }

  /* ---------- prestation ---------- */
  function packLabel() {
    var chip = chipsEl.querySelector(".chip.is-active");
    if (!chip) return "";
    var key = chip.getAttribute("data-i18n");
    return (key && tr(key)) || chip.textContent.replace(/\s+/g, " ").trim();
  }

  function onChipClick(e) {
    var chip = e.currentTarget;
    state.pack = chip.dataset.pack;
    Array.prototype.forEach.call(chipsEl.children, function (el) {
      el.classList.toggle("is-active", el === chip);
    });
    updateSummary();
  }

  function preselectFromQuery() {
    var params = new URLSearchParams(location.search);
    var wanted = params.get("pack");
    if (!wanted) return;
    Array.prototype.forEach.call(chipsEl.children, function (chip) {
      if (chip.dataset.slug === wanted) chip.click();
    });
  }

  /* ---------- récapitulatif ---------- */
  function updateSummary() {
    var ok = state.date && state.time;
    summarySlot.textContent = ok ? fmtLong(state.date) + " · " + state.time : "—";
    if (summaryNote) summaryNote.hidden = !!ok;
    fPack.value = packLabel();
    fDay.value = state.date ? iso(state.date) : "";
    fTime.value = state.time || "";
    if (waLink) waLink.href = waUrl();
  }

  /* ---------- message WhatsApp ---------- */
  function waUrl() {
    var nom = (form.elements.nom && form.elements.nom.value || "").trim();
    var contact = (form.elements.contact && form.elements.contact.value || "").trim();
    var note = (form.elements.message && form.elements.message.value || "").trim();
    var txt = "Bonjour Sametone, je souhaite un rendez-vous.";
    var label = packLabel();
    if (label) txt += "\nPrestation : " + label;
    if (state.date && state.time) txt += "\nCréneau : " + fmtLong(state.date) + " à " + state.time + " (Brazzaville)";
    if (nom) txt += "\nNom : " + nom;
    if (contact) txt += "\nContact : " + contact;
    if (note) txt += "\nPrécisions : " + note;
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(txt);
  }

  function setStatus(kind, key) {
    if (!statusEl) return;
    statusEl.dataset.state = kind;
    statusEl.textContent = tr(key);
  }

  function resetSelection() {
    state = { pack: "", date: null, time: "" };
    Array.prototype.forEach.call(chipsEl.children, function (el) { el.classList.remove("is-active"); });
    Array.prototype.forEach.call(daysEl.children, function (el) { el.classList.remove("is-active"); });
    Array.prototype.forEach.call(timesEl.children, function (el) { el.classList.remove("is-active"); });
    updateSummary();
  }

  /* ---------- envoi ---------- */
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!state.date || !state.time) {
      setStatus("ko", "bk.none");
      return;
    }

    updateSummary();

    // Ouverture directe depuis le disque : aucun service d'envoi n'est disponible
    if (location.protocol === "file:") {
      setStatus("ko", "bk.fail");
      window.open(waUrl(), "_blank");
      return;
    }

    submitBtn.disabled = true;
    setStatus("pending", "form.sending");

    try {
      var payload = Object.fromEntries(new FormData(form));
      if (payload.contact && payload.contact.indexOf("@") > -1) payload._replyto = payload.contact;
      var res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok || String(data.success) !== "true") throw new Error("HTTP " + res.status);
      setStatus("ok", "bk.ok");
      form.reset();
      resetSelection();
    } catch (err) {
      setStatus("ko", "bk.fail");
    }
    submitBtn.disabled = false;
  });

  /* ---------- initialisation ---------- */
  buildDays();
  buildTimes();
  Array.prototype.forEach.call(chipsEl.children, function (chip) {
    chip.addEventListener("click", onChipClick);
  });
  preselectFromQuery();
  updateSummary();

  ["nom", "contact", "message"].forEach(function (name) {
    var field = form.elements[name];
    if (field) field.addEventListener("input", function () {
      if (waLink) waLink.href = waUrl();
    });
  });

  document.addEventListener("langchange", function () {
    buildDays();
    updateSummary();
    if (statusEl && statusEl.dataset.state) {
      var map = { ok: "bk.ok", ko: "bk.fail", pending: "form.sending" };
      var key = map[statusEl.dataset.state];
      if (key) statusEl.textContent = tr(key);
    }
  });
})();