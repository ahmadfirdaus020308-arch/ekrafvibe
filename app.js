(function () {
  "use strict";

  const state = {
    step: 1,
    animPaused: false,
    clubName: "GARUDA MUDA",
    playerNum: "07",
    jerseyColor: "#15803d",
    shortsColor: "#0f172a",
    bootModel: "Veloce Sprint Pro",
    bootPrice: 490000,
    bootColor: "#16a34a",
    studType: "FG",
    bootSize: "EU 41",
    qty: 1,
    shipping: 20000,
    buyerName: "",
    buyerCity: "",
    recommendedStud: "FG"
  };

  const JERSEY_SET_PRICE = 165000;

  const els = {
    heroSvg: document.getElementById("stadiumHeroSvg"),
    toggleAnimBtn: document.getElementById("toggleAnimBtn"),
    kickBallBtn: document.getElementById("kickBallBtn"),
    stepBtns: Array.from(document.querySelectorAll("[data-step-btn]")),
    stepPanels: Array.from(document.querySelectorAll(".step-panel")),
    clubNameInput: document.getElementById("clubNameInput"),
    playerNumInput: document.getElementById("playerNumInput"),
    jerseyColorSelect: document.getElementById("jerseyColorSelect"),
    shortsColorSelect: document.getElementById("shortsColorSelect"),
    bootModelSelect: document.getElementById("bootModelSelect"),
    studTypeSelect: document.getElementById("studTypeSelect"),
    bootSizeSelect: document.getElementById("bootSizeSelect"),
    svgJerseyBody: document.getElementById("svgJerseyBody"),
    svgShortsBody: document.getElementById("svgShortsBody"),
    svgBootLeft: document.getElementById("svgBootLeft"),
    svgBootRight: document.getElementById("svgBootRight"),
    svgStudsLeft: document.getElementById("svgStudsLeft"),
    svgStudsRight: document.getElementById("svgStudsRight"),
    svgClubLabel: document.getElementById("svgClubLabel"),
    svgJerseyNum: document.getElementById("svgJerseyNum"),
    svgShortsNum: document.getElementById("svgShortsNum"),
    previewStudBadge: document.getElementById("previewStudBadge"),
    summaryBootName: document.getElementById("summaryBootName"),
    summaryBootPrice: document.getElementById("summaryBootPrice"),
    summaryUnitTotal: document.getElementById("summaryUnitTotal"),
    roleSelect: document.getElementById("roleSelect"),
    fieldSelect: document.getElementById("fieldSelect"),
    weatherSelect: document.getElementById("weatherSelect"),
    expertTitle: document.getElementById("expertTitle"),
    expertDesc: document.getElementById("expertDesc"),
    applyExpertBtn: document.getElementById("applyExpertBtn"),
    buyerNameInput: document.getElementById("buyerNameInput"),
    buyerCityInput: document.getElementById("buyerCityInput"),
    qtyInput: document.getElementById("qtyInput"),
    shippingSelect: document.getElementById("shippingSelect"),
    formErrorMsg: document.getElementById("formErrorMsg"),
    calcUnitPrice: document.getElementById("calcUnitPrice"),
    calcQty: document.getElementById("calcQty"),
    calcDiscount: document.getElementById("calcDiscount"),
    calcShipping: document.getElementById("calcShipping"),
    calcGrandTotal: document.getElementById("calcGrandTotal"),
    submitOrderBtn: document.getElementById("submitOrderBtn"),
    confBuyer: document.getElementById("confBuyer"),
    confClub: document.getElementById("confClub"),
    confBoot: document.getElementById("confBoot"),
    confTotal: document.getElementById("confTotal"),
    openConfirmDialogBtn: document.getElementById("openConfirmDialogBtn"),
    orderModal: document.getElementById("orderModal"),
    modalBodyText: document.getElementById("modalBodyText"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    toastBanner: document.getElementById("toastBanner")
  };

  function formatRupiah(amount) {
    return "Rp" + Math.max(0, Math.round(amount)).toLocaleString("id-ID");
  }

  function showToast(message) {
    els.toastBanner.textContent = message;
    els.toastBanner.classList.remove("hidden");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      els.toastBanner.classList.add("hidden");
    }, 2600);
  }

  function setStep(nextStep) {
    const parsed = Number(nextStep);
    if (parsed < 1 || parsed > 4) return;
    state.step = parsed;

    els.stepPanels.forEach(function (panel) {
      panel.classList.toggle("hidden", panel.id !== "step-" + state.step);
    });

    els.stepBtns.forEach(function (btn) {
      const active = Number(btn.getAttribute("data-step-btn")) === state.step;
      btn.className = active
        ? "step-pill rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition"
        : "step-pill rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition";
    });
  }

  function renderStuds(container, studType) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    const ns = "http://www.w3.org/2000/svg";
    if (studType === "TF") {
      for (let x = 8; x <= 76; x += 8) {
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(x));
        rect.setAttribute("y", "28");
        rect.setAttribute("width", "4");
        rect.setAttribute("height", "3");
        rect.setAttribute("rx", "1");
        rect.setAttribute("fill", "#0f172a");
        container.appendChild(rect);
      }
      return;
    }

    const positions = [14, 34, 54, 74];
    const radius = studType === "AG" ? "2.4" : "3";
    positions.forEach(function (cx) {
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", String(cx));
      circle.setAttribute("cy", "30");
      circle.setAttribute("r", radius);
      circle.setAttribute("fill", "#0f172a");
      container.appendChild(circle);
    });
  }

  function updateKitPreview() {
    const cleanClub = (els.clubNameInput.value || "GARUDA MUDA").trim().slice(0, 24) || "GARUDA MUDA";
    const cleanNum = (els.playerNumInput.value || "07").replace(/[^0-9]/g, "").slice(0, 3) || "07";
    const selectedBootOpt = els.bootModelSelect.options[els.bootModelSelect.selectedIndex];

    state.clubName = cleanClub;
    state.playerNum = cleanNum;
    state.jerseyColor = els.jerseyColorSelect.value;
    state.shortsColor = els.shortsColorSelect.value;
    state.bootModel = selectedBootOpt ? selectedBootOpt.value : "Veloce Sprint Pro";
    state.bootPrice = selectedBootOpt ? Number(selectedBootOpt.getAttribute("data-price")) || 490000 : 490000;
    state.bootColor = selectedBootOpt ? selectedBootOpt.getAttribute("data-color") || "#16a34a" : "#16a34a";
    state.studType = els.studTypeSelect.value;
    state.bootSize = els.bootSizeSelect.value;

    els.svgJerseyBody.setAttribute("fill", state.jerseyColor);
    els.svgShortsBody.setAttribute("fill", state.shortsColor);
    els.svgBootLeft.setAttribute("fill", state.bootColor);
    els.svgBootRight.setAttribute("fill", state.bootColor);

    const lightJersey = state.jerseyColor === "#f8fafc";
    const jerseyTextColor = lightJersey ? "#0f172a" : "#ffffff";
    els.svgClubLabel.setAttribute("fill", jerseyTextColor);
    els.svgJerseyNum.setAttribute("fill", jerseyTextColor);
    els.svgShortsNum.setAttribute("fill", state.shortsColor === "#ffffff" ? "#0f172a" : "#ffffff");

    els.svgClubLabel.textContent = state.clubName;
    els.svgJerseyNum.textContent = state.playerNum;
    els.svgShortsNum.textContent = state.playerNum;
    els.previewStudBadge.textContent = "Pul " + state.studType;

    renderStuds(els.svgStudsLeft, state.studType);
    renderStuds(els.svgStudsRight, state.studType);

    const unitTotal = JERSEY_SET_PRICE + state.bootPrice;
    els.summaryBootName.textContent = state.bootModel;
    els.summaryBootPrice.textContent = formatRupiah(state.bootPrice);
    els.summaryUnitTotal.textContent = formatRupiah(unitTotal);

    updatePriceCalculation();
  }

  function updateExpertRecommendation() {
    const role = els.roleSelect.value;
    const field = els.fieldSelect.value;
    const weather = els.weatherSelect.value;

    state.recommendedStud = field;

    let fabricTip = "micro-mesh breathable untuk sirkulasi udara cepat";
    let shortTip = "potongan celana elastis dengan belahan paha bebas sprint";
    if (weather === "rain") {
      fabricTip = "rajutan cepat kering anti-menempel saat hujan";
      shortTip = "potongan celana pas dengan grip pinggang anti-geser";
    } else if (weather === "cool") {
      fabricTip = "kain interlock seimbang hangat dan ringan";
    }

    let roleTip = "upper ringan untuk akselerasi";
    if (role === "midfielder") {
      roleTip = "tekstur kontrol bola di bagian punggung kaki dan kenyamanan jelajah";
    } else if (role === "defender") {
      roleTip = "struktur stabil untuk duel udara dan blok bola";
    }

    els.expertTitle.textContent = "Rekomendasi Pakar: Pul " + field + " & " + state.bootModel;
    els.expertDesc.textContent =
      "Gunakan jersey berbahan " + fabricTip + ", celana bola dengan " + shortTip +
      ", serta sepatu bertipe pul " + field + " yang mengutamakan " + roleTip + ".";
  }

  function updatePriceCalculation() {
    const rawQty = Number(els.qtyInput.value);
    const qty = Number.isFinite(rawQty) && rawQty >= 1 ? Math.min(100, Math.floor(rawQty)) : 1;
    const shipping = Number(els.shippingSelect.value) || 20000;
    const unitPrice = JERSEY_SET_PRICE + state.bootPrice;
    const subtotal = unitPrice * qty;
    const discount = qty >= 5 ? Math.round(subtotal * 0.1) : 0;
    const grandTotal = subtotal - discount + shipping;

    state.qty = qty;
    state.shipping = shipping;

    els.calcUnitPrice.textContent = formatRupiah(unitPrice);
    els.calcQty.textContent = String(qty);
    els.calcDiscount.textContent = "-" + formatRupiah(discount);
    els.calcShipping.textContent = formatRupiah(shipping);
    els.calcGrandTotal.textContent = formatRupiah(grandTotal);

    return { unitPrice, qty, discount, shipping, grandTotal };
  }

  function bindEvents() {
    els.toggleAnimBtn.addEventListener("click", function () {
      state.animPaused = !state.animPaused;
      els.heroSvg.classList.toggle("anim-paused", state.animPaused);
      els.toggleAnimBtn.textContent = state.animPaused ? "Putar Animasi" : "Jeda Animasi";
    });

    els.kickBallBtn.addEventListener("click", function () {
      els.heroSvg.classList.remove("anim-paused");
      els.toggleAnimBtn.textContent = "Jeda Animasi";
      state.animPaused = false;
      els.heroSvg.classList.remove("kick-burst");
      void els.heroSvg.offsetWidth;
      els.heroSvg.classList.add("kick-burst");
      showToast("Tendangan bola terpicu di lapangan!");
      window.setTimeout(function () {
        els.heroSvg.classList.remove("kick-burst");
      }, 650);
    });

    els.stepBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStep(btn.getAttribute("data-step-btn"));
      });
    });

    document.querySelectorAll("[data-next-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStep(btn.getAttribute("data-next-step"));
      });
    });

    document.querySelectorAll("[data-prev-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStep(btn.getAttribute("data-prev-step"));
      });
    });

    [
      els.clubNameInput,
      els.playerNumInput,
      els.jerseyColorSelect,
      els.shortsColorSelect,
      els.bootModelSelect,
      els.studTypeSelect,
      els.bootSizeSelect
    ].forEach(function (ctrl) {
      ctrl.addEventListener("input", updateKitPreview);
      ctrl.addEventListener("change", updateKitPreview);
    });

    [els.roleSelect, els.fieldSelect, els.weatherSelect].forEach(function (ctrl) {
      ctrl.addEventListener("change", updateExpertRecommendation);
    });

    els.applyExpertBtn.addEventListener("click", function () {
      els.studTypeSelect.value = state.recommendedStud;
      updateKitPreview();
      showToast("Rekomendasi Pakar Olah Raga (Pul " + state.recommendedStud + ") diterapkan.");
    });

    [els.qtyInput, els.shippingSelect].forEach(function (ctrl) {
      ctrl.addEventListener("input", updatePriceCalculation);
      ctrl.addEventListener("change", updatePriceCalculation);
    });

    els.submitOrderBtn.addEventListener("click", function () {
      const nameVal = els.buyerNameInput.value.trim();
      const cityVal = els.buyerCityInput.value.trim();

      if (!nameVal || !cityVal) {
        els.formErrorMsg.textContent = "Harap isi Nama Pemesan dan Kota Pengiriman terlebih dahulu.";
        els.formErrorMsg.classList.remove("hidden");
        return;
      }

      els.formErrorMsg.classList.add("hidden");
      state.buyerName = nameVal;
      state.buyerCity = cityVal;

      const calc = updatePriceCalculation();
      els.confBuyer.textContent = state.buyerName + " (" + state.buyerCity + ")";
      els.confClub.textContent = state.clubName + " • No. " + state.playerNum + " • " + calc.qty + " paket";
      els.confBoot.textContent = state.bootModel + " • Pul " + state.studType + " • " + state.bootSize;
      els.confTotal.textContent = formatRupiah(calc.grandTotal);

      setStep(4);
    });

    els.openConfirmDialogBtn.addEventListener("click", function () {
      const calc = updatePriceCalculation();
      els.modalBodyText.textContent =
        "Pesanan di Gen Z Sport atas nama " + (state.buyerName || "Pemesan") +
        " untuk tim " + state.clubName +
        " (" + calc.qty + " paket, total " + formatRupiah(calc.grandTotal) + ") telah siap diproses.";
      els.orderModal.classList.remove("hidden");
      els.orderModal.classList.add("flex");
    });

    els.closeModalBtn.addEventListener("click", function () {
      els.orderModal.classList.add("hidden");
      els.orderModal.classList.remove("flex");
    });
  }

  setStep(1);
  updateKitPreview();
  updateExpertRecommendation();
  bindEvents();
})();
