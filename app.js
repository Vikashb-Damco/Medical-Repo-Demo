const MEDICINES = [
  { id: 1, name: "Dolo 650 Tablet (15s)", salt: "Paracetamol 650 mg", category: "Tablets & Capsules", status: "in_stock", qty: 48, mrp: 33.76 },
  { id: 2, name: "Pan-D Capsule (15s)", salt: "Pantoprazole 40 mg + Domperidone 30 mg", category: "Tablets & Capsules", status: "in_stock", qty: 32, mrp: 218.00 },
  { id: 3, name: "Augmentin 625 Duo (10s)", salt: "Amoxycillin 500 mg + Clavulanic Acid 125 mg", category: "Tablets & Capsules", status: "in_stock", qty: 24, mrp: 223.15 },
  { id: 4, name: "Aciloc 150 Tablet (30s)", salt: "Ranitidine 150 mg", category: "Tablets & Capsules", status: "in_stock", qty: 40, mrp: 44.50 },
  { id: 5, name: "Telma 40 Tablet (15s)", salt: "Telmisartan 40 mg", category: "Tablets & Capsules", status: "in_stock", qty: 29, mrp: 224.00 },
  { id: 6, name: "Azithral 500 Tablet (5s)", salt: "Azithromycin 500 mg", category: "Tablets & Capsules", status: "limited", qty: 6, mrp: 131.90 },
  { id: 7, name: "Glycomet-GP 1 (15s)", salt: "Glimepiride 1 mg + Metformin 500 mg", category: "Tablets & Capsules", status: "in_stock", qty: 22, mrp: 162.50 },
  { id: 8, name: "Ecosprin 75 Tablet (14s)", salt: "Aspirin 75 mg", category: "Tablets & Capsules", status: "in_stock", qty: 55, mrp: 5.49 },
  { id: 9, name: "Benadryl Cough Syrup (150 ml)", salt: "Diphenhydramine + Ammonium Chloride", category: "Syrups & Suspensions", status: "in_stock", qty: 18, mrp: 142.00 },
  { id: 10, name: "Digene Gel Mint (200 ml)", salt: "Magnesium Hydroxide + Simethicone", category: "Syrups & Suspensions", status: "in_stock", qty: 15, mrp: 168.00 },
  { id: 11, name: "Ascoril LS Syrup (100 ml)", salt: "Ambroxol + Levosalbutamol + Guaiphenesin", category: "Syrups & Suspensions", status: "limited", qty: 4, mrp: 129.00 },
  { id: 12, name: "Calpol Paediatric Drops (15 ml)", salt: "Paracetamol 100 mg/ml", category: "Syrups & Suspensions", status: "out_of_stock", qty: 0, mrp: 31.20 },
  { id: 13, name: "Mixtard 30/70 Penfill (3 ml)", salt: "Human Insulin (Cold-Chain 2°C–8°C)", category: "Injections & Drops", status: "in_stock", qty: 12, mrp: 274.50 },
  { id: 14, name: "Monocef 1g Injection", salt: "Ceftriaxone 1000 mg", category: "Injections & Drops", status: "in_stock", qty: 20, mrp: 68.40 },
  { id: 15, name: "Ciplox Eye/Ear Drops (10 ml)", salt: "Ciprofloxacin 0.3% w/v", category: "Injections & Drops", status: "limited", qty: 5, mrp: 19.80 },
  { id: 16, name: "Accu-Chek Active Strips (50s)", salt: "Blood Glucose Test Strips", category: "Surgical & Wellness", status: "in_stock", qty: 14, mrp: 1049.00 },
  { id: 17, name: "Surgical 3-Ply Mask (Pack of 10)", salt: "Melt-blown Non-Woven", category: "Surgical & Wellness", status: "in_stock", qty: 60, mrp: 50.00 },
  { id: 18, name: "Hansaplast Crepe Bandage (6 cm)", salt: "Cotton Elastic Compression Bandage", category: "Surgical & Wellness", status: "limited", qty: 3, mrp: 115.00 }
];

const LICENSES = {
  form20: {
    title: "Form 20 — Retail Drug License Verification",
    rows: [
      ["Pharmacy Name", "Arogya Care Medical Store"],
      ["License Number", "RLF20UP2026009182"],
      ["License Holder", "Mrs. Ananya Verma"],
      ["Issuing Authority", "UP FSDA — Regional Licensing Authority"],
      ["Validity", "01 Apr 2026 to 31 Mar 2031 (Active)"],
      ["Scope", "Retail sale of non-Schedule C/C(1) allopathic drugs"]
    ]
  },
  form21: {
    title: "Form 21 — Schedule C & C(1) License Verification",
    rows: [
      ["Pharmacy Name", "Arogya Care Medical Store"],
      ["License Number", "RLF21UP2026009183"],
      ["License Holder", "Mrs. Ananya Verma"],
      ["Issuing Authority", "UP FSDA — Regional Licensing Authority"],
      ["Validity", "01 Apr 2026 to 31 Mar 2031 (Active)"],
      ["Scope", "Biologicals, Insulin & Cold-Chain (2°C–8°C verified)"]
    ]
  }
};

const els = {
  navToggle: document.getElementById("navToggle"),
  primaryNav: document.getElementById("primaryNav"),
  heroSearchForm: document.getElementById("heroSearchForm"),
  heroSearchInput: document.getElementById("heroSearchInput"),
  medSearch: document.getElementById("medSearch"),
  medAvailability: document.getElementById("medAvailability"),
  medCategory: document.getElementById("medCategory"),
  medSort: document.getElementById("medSort"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  medTableBody: document.getElementById("medTableBody"),
  medEmptyState: document.getElementById("medEmptyState"),
  resultCountChip: document.getElementById("resultCountChip"),
  enquiryForm: document.getElementById("enquiryForm"),
  enquiryStatus: document.getElementById("enquiryStatus"),
  dialog: document.getElementById("detailDialog"),
  dialogTitle: document.getElementById("dialogTitle"),
  dialogBody: document.getElementById("dialogBody"),
  dialogFoot: document.getElementById("dialogFoot"),
  dialogCloseBtn: document.getElementById("dialogCloseBtn")
};

function statusMeta(status) {
  if (status === "in_stock") return { label: "In Stock", cls: "badge--green" };
  if (status === "limited") return { label: "Limited Stock", cls: "badge--amber" };
  return { label: "Out of Stock", cls: "badge--red" };
}

function renderMedicines() {
  const query = els.medSearch.value.trim().toLowerCase();
  const availability = els.medAvailability.value;
  const category = els.medCategory.value;
  const sort = els.medSort.value;

  let filtered = MEDICINES.filter((item) => {
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.salt.toLowerCase().includes(query);
    const matchesAvail = availability === "all" || item.status === availability;
    const matchesCat = category === "all" || item.category === category;
    return matchesQuery && matchesAvail && matchesCat;
  });

  filtered.sort((a, b) => {
    if (sort === "mrp_asc") return a.mrp - b.mrp;
    if (sort === "mrp_desc") return b.mrp - a.mrp;
    if (sort === "qty_desc") return b.qty - a.qty;
    return a.name.localeCompare(b.name);
  });

  els.resultCountChip.textContent = `Showing ${filtered.length} of ${MEDICINES.length} medicines`;

  if (filtered.length === 0) {
    els.medTableBody.innerHTML = "";
    els.medEmptyState.hidden = false;
    return;
  }

  els.medEmptyState.hidden = true;
  els.medTableBody.innerHTML = filtered
    .map((item) => {
      const st = statusMeta(item.status);
      const waText = encodeURIComponent(
        `Hello Arogya Care Medical Store, I want to enquire about ${item.name} (MRP ₹${item.mrp.toFixed(2)}).`
      );
      return `
        <tr>
          <td>
            <span class="med-name">${item.name}</span>
            <span class="med-salt">${item.salt}</span>
          </td>
          <td>${item.category}</td>
          <td><span class="badge ${st.cls}">${st.label}</span></td>
          <td class="num">${item.qty}</td>
          <td class="num">₹${item.mrp.toFixed(2)}</td>
          <td class="action-col">
            <a class="btn btn-outline btn-sm" href="https://wa.me/919876543210?text=${waText}" target="_blank" rel="noopener noreferrer">
              Enquire
            </a>
          </td>
        </tr>
      `;
    })
    .join("");
}

function resetFilters() {
  els.medSearch.value = "";
  els.heroSearchInput.value = "";
  els.medAvailability.value = "all";
  els.medCategory.value = "all";
  els.medSort.value = "name_asc";
  renderMedicines();
}

function openLicenseModal(key) {
  const data = LICENSES[key];
  if (!data) return;
  els.dialogTitle.textContent = data.title;
  els.dialogBody.innerHTML = data.rows
    .map(
      ([label, val]) => `
        <div style="display:flex;justify-content:space-between;gap:1rem;padding:0.5rem 0;border-bottom:1px solid #e1e7ef;">
          <span style="color:#5e6c84;">${label}</span>
          <strong style="text-align:right;">${val}</strong>
        </div>
      `
    )
    .join("");
  els.dialogFoot.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="modalDoneBtn">Close</button>`;
  document.getElementById("modalDoneBtn").addEventListener("click", () => els.dialog.close());
  els.dialog.showModal();
}

// Mobile nav toggle
els.navToggle.addEventListener("click", () => {
  const isOpen = els.primaryNav.classList.toggle("is-open");
  els.navToggle.setAttribute("aria-expanded", String(isOpen));
});

els.primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    els.primaryNav.classList.remove("is-open");
    els.navToggle.setAttribute("aria-expanded", "false");
  });
});

// Hero search -> scroll to #medicines and filter live
els.heroSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  els.medSearch.value = els.heroSearchInput.value;
  renderMedicines();
  document.getElementById("medicines").scrollIntoView({ behavior: "smooth" });
});

// Live filters
[els.medSearch, els.medAvailability, els.medCategory, els.medSort].forEach((control) => {
  control.addEventListener("input", renderMedicines);
  control.addEventListener("change", renderMedicines);
});

els.resetFiltersBtn.addEventListener("click", resetFilters);
els.emptyResetBtn.addEventListener("click", resetFilters);

// License modal triggers
document.querySelectorAll("[data-license]").forEach((btn) => {
  btn.addEventListener("click", () => openLicenseModal(btn.dataset.license));
});

els.dialogCloseBtn.addEventListener("click", () => els.dialog.close());
els.dialog.addEventListener("click", (e) => {
  if (e.target === els.dialog) els.dialog.close();
});

// Quick Enquiry Form (Demo)
els.enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!els.enquiryForm.checkValidity()) {
    els.enquiryForm.reportValidity();
    return;
  }
  const name = document.getElementById("enqName").value.trim();
  els.enquiryStatus.textContent = `Thank you, ${name}! Your demo enquiry has been recorded.`;
  els.enquiryForm.reset();
});

// Initial render
renderMedicines();
