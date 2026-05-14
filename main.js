/* global CARS, WA */

(function () {
  function $(sel, root = document) {
    return root.querySelector(sel);
  }
  function $all(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  function safeCars() {
    return Array.isArray(window.CARS) ? window.CARS : [];
  }

  function renderCarGrid() {
    const grid = $("#carGrid");
    if (!grid) return;

    const cars = safeCars();
    if (!cars.length) {
      grid.innerHTML = `<div class="card">Katalog belum tersedia.</div>`;
      return;
    }

    grid.innerHTML = cars
      .map((car) => {
        const alt = `Mobil Daihatsu ${car.name}`;
        const webp = `${car.imageBase}.webp`;
        const png = `${car.imageBase}.png`;
        return `
          <article class="carCard">
            <a class="carCard__media" href="${car.officialUrl}" target="_blank" rel="noopener" aria-label="Lihat detail resmi ${car.name}">
              <picture>
                <source srcset="${webp}" type="image/webp" />
                <img src="${png}" alt="${alt}" width="480" height="270" loading="lazy" decoding="async" />
              </picture>
            </a>
            <div class="carCard__body">
              <h3 class="carCard__name">${car.name}</h3>
              <p class="carCard__desc">${car.shortDesc || ""}</p>
              <div class="carCard__actions">
                <a class="btn btn--wa" href="#" data-wa-car="${car.id}">WhatsApp</a>
                <a class="btn btn--outline" href="${car.officialUrl}" target="_blank" rel="noopener">Lihat Detail</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function fillModelSelects() {
    const cars = safeCars();
    const opts = cars
      .map((c) => `<option value="${c.name}">${c.name}</option>`)
      .join("");

    const s1 = $("#modelSelect");
    const s2 = $("#modelSelect2");
    if (s1) s1.innerHTML = opts;
    if (s2) s2.innerHTML = opts;
  }

  function setupNav() {
    const toggle = $(".navToggle");
    const panel = $(".mobileNav");
    if (!toggle || !panel) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      document.documentElement.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    });

    $all(".mobileNav a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });

    // close on hashchange
    window.addEventListener("hashchange", () => setOpen(false));
  }

  function bindWaButtons() {
    // Generic WA buttons using data-wa="promo|testdrive|sales|..."
    $all("[data-wa]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const ctx = el.getAttribute("data-wa") || "sales";
        WA.openWa(WA.contextMessage(ctx, { refTag: "REF=CTA_" + ctx.toUpperCase() }));
      });
    });

    // Per-car WA buttons
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-wa-car]");
      if (!target) return;
      e.preventDefault();
      const id = target.getAttribute("data-wa-car");
      const car = safeCars().find((c) => c.id === id);
      if (!car) return;
      WA.openWa(WA.contextMessage("car", { model: car.name, refTag: car.waPrefillTag }));
    });
  }

  function bindForms() {
    const leadForm = $("#leadForm");
    if (leadForm) {
      leadForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = new FormData(leadForm);
        const name = String(form.get("name") || "");
        const phone = String(form.get("phone") || "");
        const need = String(form.get("need") || "Konsultasi");
        const model = String(form.get("model") || "");
        const note = String(form.get("note") || "");

        let ctx = "sales";
        if (/test drive/i.test(need)) ctx = "testdrive";
        else if (/simulasi/i.test(need)) ctx = "simulasi";
        else ctx = "sales";

        WA.openWa(
          WA.contextMessage(ctx, {
            name,
            phone,
            model,
            note,
            refTag: "REF=FORM_" + need.toUpperCase().replace(/\s+/g, "_")
          })
        );
      });
    }

    const creditForm = $("#creditForm");
    if (creditForm) {
      creditForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = new FormData(creditForm);
        const model = String(form.get("model") || "");
        const dp = String(form.get("dp") || "");
        const tenor = String(form.get("tenor") || "");
        const budget = String(form.get("budget") || "");

        WA.openWa(
          WA.contextMessage("simulasi", {
            model,
            dp,
            tenor,
            budget,
            refTag: "REF=SIMULASI_SECTION"
          })
        );
      });
    }
  }

  function setYear() {
    const el = $("#year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function init() {
    renderCarGrid();
    fillModelSelects();
    setupNav();
    bindWaButtons();
    bindForms();
    setYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

