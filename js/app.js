const THEME_KEY = "terrain_theme_v1";
const TAB_KEY = "terrain_active_tab_v1";
const SEARCH_KEY = "terrain_search_query_v1";
const PATIENTS_KEY = "terrain_patients_v1";

const VALID_TABS = ["protocols", "garde", "homecare", "calc"];

/**
 * @typedef {Object} PatientRecord
 * @property {string} id
 * @property {string} dossierNumber
 * @property {string} fullName
 * @property {string} room
 * @property {string} vitals
 * @property {string} notes
 */

const state = {
  lang: localStorage.getItem("terrain_lang_v1") || "fr",
  theme: localStorage.getItem(THEME_KEY) || "light",
  activeTab: VALID_TABS.includes(localStorage.getItem(TAB_KEY) || "")
    ? /** @type {string} */ (localStorage.getItem(TAB_KEY))
    : "protocols",
  searchQuery: localStorage.getItem(SEARCH_KEY) || "",
  patients: loadPatients(),
  deferredPrompt: /** @type {any} */ (null),
  timerRemaining: 0,
  timerInterval: /** @type {number | null} */ (null)
};

function isStandaloneMode() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    /** @type {any} */ (window.navigator).standalone === true
  );
}

/** @returns {PatientRecord} */
function createEmptyPatient() {
  return {
    id: `pat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    dossierNumber: "",
    fullName: "",
    room: "",
    vitals: "",
    notes: ""
  };
}

/** @returns {PatientRecord[]} */
function loadPatients() {
  try {
    const raw = localStorage.getItem(PATIENTS_KEY);
    if (!raw) return [createEmptyPatient()];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [createEmptyPatient()];
    return parsed.map((p) => ({
      id: p.id || `pat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      dossierNumber: p.dossierNumber || "",
      fullName: p.fullName || "",
      room: p.room || "",
      vitals: p.vitals || "",
      notes: p.notes || ""
    }));
  } catch (_) {
    return [createEmptyPatient()];
  }
}

function savePatients() {
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(state.patients));
}
/** @param {string} theme */
function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem(THEME_KEY, state.theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = state.theme === "dark" ? "Light" : "Dark";
  }
}

function applyInstallGate() {
  const standalone = isStandaloneMode();
  const gate = document.getElementById("install-gate");
  document.body.classList.toggle("pre-install", !standalone);
  if (gate) {
    /** @type {HTMLElement} */ (gate).hidden = standalone;
  }
}

/** @param {string} tab */
function setActiveTab(tab) {
  if (!VALID_TABS.includes(tab)) return;
  state.activeTab = tab;
  localStorage.setItem(TAB_KEY, tab);
  renderApp();
}

function bindGlobalEvents() {
  document.querySelectorAll(".lang-controls button[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (!lang) return;
      state.lang = lang;
      localStorage.setItem("terrain_lang_v1", lang);
      const i18n = /** @type {any} */ (window).I18N;
      if (i18n && typeof i18n.setLanguage === "function") {
        i18n.setLanguage(lang);
      }
      renderApp();
    });
  });

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  document.querySelectorAll(".bottom-nav button[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      if (tab) setActiveTab(tab);
    });
  });

  const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("global-search"));
  if (searchInput) {
    searchInput.value = state.searchQuery;
    searchInput.addEventListener("input", (e) => {
      const target = /** @type {HTMLInputElement | null} */ (e.target);
      state.searchQuery = target ? target.value || "" : "";
      localStorage.setItem(SEARCH_KEY, state.searchQuery);
      if (state.activeTab === "garde") {
        renderGardeView();
      }
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    const installBtn = /** @type {HTMLElement | null} */ (document.getElementById("install-btn"));
    if (installBtn) installBtn.hidden = false;
  });

  const triggerInstall = async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    applyInstallGate();
  };

  const installBtn = document.getElementById("install-btn");
  const gateBtn = document.getElementById("gate-install-btn");
  if (installBtn) installBtn.addEventListener("click", triggerInstall);
  if (gateBtn) gateBtn.addEventListener("click", triggerInstall);

  window.addEventListener("appinstalled", () => {
    state.deferredPrompt = null;
    applyInstallGate();
  });
}
/** @param {unknown} value */
function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** @returns {PatientRecord[]} */
function getFilteredPatients() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return state.patients;
  return state.patients.filter((p) => {
    const dossier = (p.dossierNumber || "").toLowerCase();
    const name = (p.fullName || "").toLowerCase();
    const room = (p.room || "").toLowerCase();
    return dossier.includes(q) || name.includes(q) || room.includes(q);
  });
}

/** @param {string} title */
function renderEmptyTab(title) {
  return `
    <section class="card">
      <h2>${escapeHtml(title)}</h2>
    </section>
  `;
}

function renderGardeView() {
  const container = document.getElementById("app-view");
  if (!container) return;

  const filtered = getFilteredPatients();
  const cardsHtml = filtered
    .map((p) => {
      const label = p.dossierNumber || p.fullName || "Patient";
      return `
        <section class="card patient-card" data-id="${escapeHtml(p.id)}">
          <div class="patient-header">
            <span class="patient-badge">${escapeHtml(label)}</span>
            <button type="button" class="btn-secondary delete-patient-btn" data-id="${escapeHtml(p.id)}">Supprimer</button>
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Numéro de dossier</label>
              <input type="text" class="pat-dossier" value="${escapeHtml(p.dossierNumber)}" placeholder="Ex: DOS-2026-014" />
            </div>
            <div class="field">
              <label>Nom complet</label>
              <input type="text" class="pat-name" value="${escapeHtml(p.fullName)}" placeholder="Nom & Prénom" />
            </div>
          </div>
          <div class="grid-2" style="margin-top: 10px;">
            <div class="field">
              <label>Chambre / Lit</label>
              <input type="text" class="pat-room" value="${escapeHtml(p.room)}" placeholder="Ex: Ch. 4 - Lit B" />
            </div>
            <div class="field">
              <label>Constantes</label>
              <input type="text" class="pat-vitals" value="${escapeHtml(p.vitals)}" placeholder="TA, FC, SpO2, T°" />
            </div>
          </div>
          <div class="field" style="margin-top: 10px;">
            <label>Observations / Relève</label>
            <textarea class="pat-notes" rows="2" placeholder="Notes de surveillance...">${escapeHtml(p.notes)}</textarea>
          </div>
        </section>
      `;
    })
    .join("");

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
      <strong>Patients (${filtered.length}/${state.patients.length})</strong>
      <button type="button" id="add-patient-btn" class="btn-primary">+ Patient</button>
    </div>
    ${cardsHtml || '<section class="card"><p>Aucun dossier correspondant.</p></section>'}
  `;

  const addBtn = document.getElementById("add-patient-btn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      state.patients.unshift(createEmptyPatient());
      savePatients();
      renderGardeView();
    });
  }

  container.querySelectorAll(".patient-card").forEach((card) => {
    const id = card.getAttribute("data-id");
    const patient = state.patients.find((item) => item.id === id);
    if (!patient) return;

    /**
     * @param {string} selector
     * @param {"dossierNumber" | "fullName" | "room" | "vitals" | "notes"} prop
     */
    const bindField = (selector, prop) => {
      const el = /** @type {HTMLInputElement | HTMLTextAreaElement | null} */ (card.querySelector(selector));
      if (!el) return;
      el.addEventListener("input", /** @param {Event} e */ (e) => {
        const target = /** @type {HTMLInputElement | HTMLTextAreaElement | null} */ (e.target);
        patient[prop] = target ? target.value : "";
        savePatients();
        const badge = card.querySelector(".patient-badge");
        if (badge) {
          badge.textContent = patient.dossierNumber || patient.fullName || "Patient";
        }
      });
    };

    bindField(".pat-dossier", "dossierNumber");
    bindField(".pat-name", "fullName");
    bindField(".pat-room", "room");
    bindField(".pat-vitals", "vitals");
    bindField(".pat-notes", "notes");

    const delBtn = card.querySelector(".delete-patient-btn");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        state.patients = state.patients.filter((item) => item.id !== id);
        if (state.patients.length === 0) {
          state.patients.push(createEmptyPatient());
        }
        savePatients();
        renderGardeView();
      });
    }
  });
}
function renderCalcView() {
  const container = document.getElementById("app-view");
  if (!container) return;

  container.innerHTML = `
    <section class="card">
      <h2>Calcul de débit (Gouttes / min)</h2>
      <div class="grid-2">
        <div class="field">
          <label>Volume (mL)</label>
          <input id="calc-vol" type="number" min="1" value="500" />
        </div>
        <div class="field">
          <label>Durée (heures)</label>
          <input id="calc-hrs" type="number" min="0.1" step="0.5" value="4" />
        </div>
      </div>
      <div class="grid-2" style="margin-top: 10px;">
        <div class="field">
          <label>Facteur goutte (20 = standard)</label>
          <input id="calc-factor" type="number" min="1" value="20" />
        </div>
        <div class="kpi">
          <small>Débit estimé</small>
          <strong id="calc-result">42 gtt/min</strong>
        </div>
      </div>
    </section>
  `;

  const compute = () => {
    const volEl = /** @type {HTMLInputElement | null} */ (document.getElementById("calc-vol"));
    const hrsEl = /** @type {HTMLInputElement | null} */ (document.getElementById("calc-hrs"));
    const factorEl = /** @type {HTMLInputElement | null} */ (document.getElementById("calc-factor"));
    const vol = parseFloat(volEl ? volEl.value : "0");
    const hrs = parseFloat(hrsEl ? hrsEl.value : "0");
    const factor = parseFloat(factorEl ? factorEl.value : "20");
    const out = document.getElementById("calc-result");
    if (!out) return;
    if (vol > 0 && hrs > 0 && factor > 0) {
      const gtt = Math.round((vol * factor) / (hrs * 60));
      out.textContent = `${gtt} gtt/min`;
    } else {
      out.textContent = "0 gtt/min";
    }
  };

  ["calc-vol", "calc-hrs", "calc-factor"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", compute);
  });
  compute();
}

function renderApp() {
  applyInstallGate();

  document.querySelectorAll(".lang-controls button[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
  });

  document.querySelectorAll(".bottom-nav button[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === state.activeTab);
  });

  const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("global-search"));
  if (searchInput && searchInput.value !== state.searchQuery) {
    searchInput.value = state.searchQuery;
  }

  const container = document.getElementById("app-view");
  if (!container) return;

  if (state.activeTab === "protocols") {
    container.innerHTML = renderEmptyTab("Protocoles");
    return;
  }
  if (state.activeTab === "homecare") {
    container.innerHTML = renderEmptyTab("Soins à domicile");
    return;
  }
  if (state.activeTab === "garde") {
    renderGardeView();
    return;
  }
  renderCalcView();
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  const i18n = /** @type {any} */ (window).I18N;
  if (i18n && typeof i18n.setLanguage === "function") {
    i18n.setLanguage(state.lang);
  }
  bindGlobalEvents();
  registerServiceWorker();
  renderApp();
});
