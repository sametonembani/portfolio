/* ============================================================
   CALCULATEUR DE DEVIS EXPRESS — page d'accueil (#services)
   Utilise les variables globales `lang` et l'événement `langchange`
   définis par js/i18n.js.
   ============================================================ */

(function () {
  const calc = document.getElementById("quoteCalc");
  if (!calc) return;

  const state = { price: 7500, packLabel: "", opts: new Set() };

  /* options : id → { pct: +30 % du pack } ou { add: montant fixe } */
  const OPTS = {
    urgent: { pct: 0.3 },
    english: { add: 3000 },
    source: { add: 5000 },
  };

  const fmt = (n) =>
    new Intl.NumberFormat(lang === "en" ? "en-US" : "fr-FR").format(n);

  const packName = () => t(state.packLabel);

  function total() {
    let t_ = state.price;
    state.opts.forEach((id) => {
      const o = OPTS[id];
      if (!o) return;
      t_ += o.pct ? Math.round(state.price * o.pct) : o.add;
    });
    return t_;
  }

  function waText() {
    if (lang === "en") {
      const lines = [
        "Hello Sametone, I would like a quote:",
        `- ${packName()} (${fmt(state.price)} FCFA)`,
      ];
      state.opts.forEach((id) => lines.push(`- ${t("q." + id)}`));
      lines.push(`Estimated total: ${fmt(total())} FCFA`);
      lines.push("(Estimate made on your portfolio website)");
      return encodeURIComponent(lines.join("\n"));
    }
    const lines = [
      "Bonjour Sametone, je souhaite un devis :",
      `- ${packName()} (${fmt(state.price)} FCFA)`,
    ];
    state.opts.forEach((id) => lines.push(`- ${t("q." + id)}`));
    lines.push(`Total estimé : ${fmt(total())} FCFA`);
    lines.push("(Estimation faite depuis votre site portfolio)");
    return encodeURIComponent(lines.join("\n"));
  }

  function render() {
    calc.querySelectorAll(".chip[data-price]").forEach((chip) => {
      const active = chip.classList.contains("is-active");
      state.price = active ? Number(chip.dataset.price) : state.price;
      if (active) state.packLabel = chip.dataset.i18n;
    });

    document.getElementById("quoteTotal").textContent = fmt(total());
    document.getElementById("quoteWa").href =
      "https://wa.me/242064207628?text=" + waText();
  }

  calc.querySelectorAll(".chip[data-price]").forEach((chip) => {
    chip.addEventListener("click", () => {
      calc.querySelectorAll(".chip[data-price]").forEach((c) =>
        c.classList.remove("is-active")
      );
      chip.classList.add("is-active");
      render();
    });
  });

  calc.querySelectorAll(".chip[data-opt]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const id = chip.dataset.opt;
      const on = chip.classList.toggle("is-active");
      if (on) state.opts.add(id);
      else state.opts.delete(id);
      render();
    });
  });

  document.addEventListener("langchange", render);
  render();
})();
