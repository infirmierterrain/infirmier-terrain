const THEME_KEY = "ait_theme";
const LANG_KEY = "ait_lang";
const PATIENTS_KEY = "ait_surveillance_patients_v1";

/**
 * @typedef {"ar" | "fr" | "en"} LangCode
 * @typedef {"protocols" | "garde" | "homecare"} TabKey
 * @typedef {{
 *   id: string,
 *   updatedAt: string,
 *   fullName: string,
 *   age: string,
 *   roomBed: string,
 *   diagnosis: string,
 *   temp: string,
 *   bp: string,
 *   pulse: string,
 *   rr: string,
 *   spo2: string,
 *   meds: string,
 *   dosesTimes: string,
 *   care: string,
 *   status: string,
 *   notes: string
 * }} PatientRecord
 * @typedef {{
 *   id: string,
 *   tab?: TabKey | string,
 *   severity?: "critical" | "urgent" | "normal" | string,
 *   title: Record<string, string>,
 *   summary: Record<string, string>,
 *   steps: Record<string, string[]>
 * }} ClinicalItem
 * @typedef {{
 *   app_name: string,
 *   tab_protocols: string,
 *   tab_garde: string,
 *   tab_homecare: string,
 *   search: string,
 *   calc_title: string,
 *   volume: string,
 *   duration: string,
 *   macro: string,
 *   micro: string,
 *   section_protocols: string,
 *   section_garde: string,
 *   section_homecare: string,
 *   close: string,
 *   steps_label: string,
 *   no_results: string,
 *   surv_list_title: string,
 *   surv_no_patients: string,
 *   surv_new: string,
 *   surv_save: string,
 *   surv_saved_msg: string,
 *   surv_delete: string,
 *   surv_copy: string,
 *   surv_copied: string,
 *   surv_unnamed: string,
 *   surv_room_prefix: string,
 *   surv_full_name: string,
 *   surv_age: string,
 *   surv_room_bed: string,
 *   surv_diagnosis: string,
 *   surv_temp: string,
 *   surv_bp: string,
 *   surv_pulse: string,
 *   surv_rr: string,
 *   surv_spo2: string,
 *   surv_meds: string,
 *   surv_doses_times: string,
 *   surv_care: string,
 *   surv_status: string,
 *   surv_notes: string,
 *   err_title: string,
 *   err_reload: string,
 *   install_btn: string,
 *   install_ios_hint: string
 * }} UiStrings
 */

/** @type {Record<LangCode, UiStrings>} */
const UI = {
  fr: {
    app_name: "Assistant Infirmier Terrain",
    tab_protocols: "Protocoles",
    tab_garde: "Garde & Relève",
    tab_homecare: "Soins à domicile",
    search: "Rechercher dans l'onglet actif...",
    calc_title: "Débit de perfusion",
    volume: "Volume (ml)",
    duration: "Durée (min)",
    macro: "20. Macro (gouttes/min)",
    micro: "60. Micro (ml/h)",
    section_protocols: "Protocoles thérapeutiques & urgences",
    section_garde: "Contenu de la feuille de surveillance du patient",
    section_homecare: "Soins à domicile",
    close: "Fermer",
    steps_label: "Étapes pratiques",
    no_results: "Aucun élément dans cette section.",
    surv_list_title: "Patients enregistrés",
    surv_no_patients: "Aucun patient enregistré pour le moment.",
    surv_new: "+ Nouveau patient",
    surv_save: "Enregistrer",
    surv_saved_msg: "Patient enregistré",
    surv_delete: "Supprimer",
    surv_copy: "Copier la fiche",
    surv_copied: "Copié",
    surv_unnamed: "Patient sans nom",
    surv_room_prefix: "Ch./Lit",
    surv_full_name: "Nom complet du patient",
    surv_age: "Âge du patient",
    surv_room_bed: "Numéro de chambre et numéro de lit",
    surv_diagnosis: "Diagnostic médical",
    surv_temp: "Température (°C)",
    surv_bp: "Tension artérielle (mmHg)",
    surv_pulse: "Pouls (bpm)",
    surv_rr: "Fréquence respiratoire (c/min)",
    surv_spo2: "Saturation en oxygène (%)",
    surv_meds: "Médicaments prescrits",
    surv_doses_times: "Doses et heures d'administration des médicaments",
    surv_care: "Soins infirmiers (injections, perfusions, pansements, prélèvements sanguins)",
    surv_status: "Surveillance de l'état du patient",
    surv_notes: "Observations et remarques",
    err_title: "Interruption d'affichage",
    err_reload: "Recharger l'application",
    install_btn: "Installer",
    install_ios_hint: "Sur iPhone/Safari : appuyez sur Partager puis « Sur l'écran d'accueil »."
  },
  ar: {
    app_name: "مساعد الممرض الميداني",
    tab_protocols: "البروتوكولات",
    tab_garde: "الحراسة والتسليم",
    tab_homecare: "العلاجات المنزلية",
    search: "ابحث داخل القسم الحالي...",
    calc_title: "حساب صبيب السيروم",
    volume: "الحجم (ml)",
    duration: "المدة (min)",
    macro: "Macro 20 (قطرة / دقيقة)",
    micro: "Micro 60 (ml/h)",
    section_protocols: "البروتوكولات العلاجية والمستعجلات",
    section_garde: "محتوى ورقة مراقبة المريض",
    section_homecare: "العلاجات المنزلية",
    close: "إغلاق",
    steps_label: "الخطوات العملية",
    no_results: "لا توجد عناصر في هذا القسم.",
    surv_list_title: "المرضى المسجلون",
    surv_no_patients: "لا يوجد مرضى مسجلون حالياً.",
    surv_new: "+ مريض جديد",
    surv_save: "Enregistrer / حفظ",
    surv_saved_msg: "تم الحفظ",
    surv_delete: "مسح",
    surv_copy: "نسخ الورقة",
    surv_copied: "تم النسخ",
    surv_unnamed: "مريض بدون اسم",
    surv_room_prefix: "غرفة/سرير",
    surv_full_name: "الاسم الكامل للمريض",
    surv_age: "عمر المريض",
    surv_room_bed: "رقم الغرفة ورقم السرير",
    surv_diagnosis: "التشخيص الطبي",
    surv_temp: "الحرارة (°C)",
    surv_bp: "الضغط الشرياني (mmHg)",
    surv_pulse: "النبض (bpm)",
    surv_rr: "التنفس (c/min)",
    surv_spo2: "تشبع الأكسجين (%)",
    surv_meds: "الأدوية الموصوفة",
    surv_doses_times: "الجرعات وساعات إعطاء الأدوية",
    surv_care: "العلاجات التمريضية (حقن، سيرومات، ضمادات، تحاليل دموية)",
    surv_status: "مراقبة حالة المريض",
    surv_notes: "الملاحظات والتعليقات",
    err_title: "توقف مؤقت في العرض",
    err_reload: "إعادة تحميل التطبيق",
    install_btn: "تثبيت",
    install_ios_hint: "في iPhone/Safari: اضغط على مشاركة ثم «إضافة إلى الشاشة الرئيسية»."
  },
  en: {
    app_name: "Field Nurse Assistant",
    tab_protocols: "Protocols",
    tab_garde: "Handover",
    tab_homecare: "Home Care",
    search: "Search in current section...",
    calc_title: "Infusion Rate",
    volume: "Volume (ml)",
    duration: "Duration (min)",
    macro: "20. Macro (drops/min)",
    micro: "60. Micro (ml/h)",
    section_protocols: "Clinical Protocols & Emergencies",
    section_garde: "Patient Surveillance Sheet",
    section_homecare: "Home Care",
    close: "Close",
    steps_label: "Action steps",
    no_results: "No items in this section.",
    surv_list_title: "Saved patients",
    surv_no_patients: "No patients saved yet.",
    surv_new: "+ New patient",
    surv_save: "Save",
    surv_saved_msg: "Patient saved",
    surv_delete: "Delete",
    surv_copy: "Copy sheet",
    surv_copied: "Copied",
    surv_unnamed: "Unnamed patient",
    surv_room_prefix: "Room/Bed",
    surv_full_name: "Patient full name",
    surv_age: "Patient age",
    surv_room_bed: "Room number and bed number",
    surv_diagnosis: "Medical diagnosis",
    surv_temp: "Temperature (°C)",
    surv_bp: "Blood pressure (mmHg)",
    surv_pulse: "Pulse (bpm)",
    surv_rr: "Respiratory rate (breaths/min)",
    surv_spo2: "Oxygen saturation (%)",
    surv_meds: "Prescribed medications",
    surv_doses_times: "Medication doses and administration times",
    surv_care: "Nursing care (injections, infusions, dressings, blood draws)",
    surv_status: "Patient status monitoring",
    surv_notes: "Observations and remarks",
    err_title: "Display interrupted",
    err_reload: "Reload app",
    install_btn: "Install",
    install_ios_hint: "On iPhone/Safari: tap Share then 'Add to Home Screen'."
  }
};

const view = /** @type {HTMLElement | null} */ (document.getElementById("app-view"));
const themeBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("theme-toggle"));
const installBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("install-app-btn"));

/** @type {any} */
let deferredInstallPrompt = null;

/** @type {LangCode} */
const savedLang = /** @type {LangCode} */ (localStorage.getItem(LANG_KEY) || "fr");
/** @type {LangCode} */
let currentLang = savedLang === "ar" || savedLang === "en" || savedLang === "fr" ? savedLang : "fr";

/** @type {TabKey} */
let currentTab = "protocols";
let searchQuery = "";
let volValue = "500";
let durValue = "240";
/** @type {ClinicalItem[]} */
let allItems = [];
/** @type {string | null} */
let openItemId = null;

/** @returns {PatientRecord} */
function createEmptyPatient() {
  return {
    id: `pat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    updatedAt: new Date().toISOString(),
    fullName: "",
    age: "",
    roomBed: "",
    diagnosis: "",
    temp: "",
    bp: "",
    pulse: "",
    rr: "",
    spo2: "",
    meds: "",
    dosesTimes: "",
    care: "",
    status: "",
    notes: ""
  };
}

/** @returns {PatientRecord[]} */
function loadPatients() {
  try {
    const raw = localStorage.getItem(PATIENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({ ...createEmptyPatient(), ...item }));
  } catch (_) {
    return [];
  }
}

/** @param {PatientRecord[]} list */
function savePatients(list) {
  try {
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(list));
  } catch (_) {
    // Ignore storage quota errors
  }
}

/** @type {PatientRecord[]} */
let patients = loadPatients();
/** @type {PatientRecord} */
let draftPatient = patients.length ? { ...patients[0] } : createEmptyPatient();
let survFeedback = "";
function ensureThemeFixStyle() {
  if (document.getElementById("ait-theme-fix")) return;
  const style = document.createElement("style");
  style.id = "ait-theme-fix";
  style.textContent = `
    :root[data-theme="dark"] .protocol-item,
    :root[data-theme="dark"] .protocol-item *,
    :root[data-theme="dark"] .protocol-box,
    :root[data-theme="dark"] .protocol-box * {
      color: #e8eef8 !important;
    }
    :root[data-theme="dark"] .protocol-item {
      background: rgba(255, 255, 255, 0.05) !important;
      border-color: rgba(255, 255, 255, 0.16) !important;
    }
    :root[data-theme="dark"] .protocol-item:hover {
      background: rgba(255, 255, 255, 0.1) !important;
    }
    :root[data-theme="dark"] .protocol-box button {
      color: #e8eef8 !important;
    }
    .search-wrap {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border: 1px solid rgba(128, 128, 128, 0.35);
      border-radius: 12px;
      background: transparent;
    }
    .search-icon {
      flex: 0 0 auto;
      opacity: 0.72;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    .search-wrap .search-input {
      flex: 1 1 auto;
      width: 100%;
      border: 0 !important;
      outline: none !important;
      background: transparent !important;
      padding: 4px 2px !important;
      margin: 0 !important;
      color: inherit;
    }
    .search-clear-btn {
      border: 1px solid rgba(128, 128, 128, 0.35);
      border-radius: 8px;
      padding: 4px 9px;
      cursor: pointer;
      background: transparent;
      color: inherit;
      font-weight: 700;
      line-height: 1.2;
    }
    .search-clear-btn[hidden] {
      display: none !important;
    }
    .patient-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 12px;
    }
    .patient-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid var(--border, rgba(128, 128, 128, 0.3));
      background: var(--surface-2, rgba(128, 128, 128, 0.08));
    }
    .patient-row.active {
      border-color: var(--accent, #1569c7);
      background: var(--accent-soft, rgba(21, 105, 199, 0.12));
    }
    .patient-select-btn {
      flex: 1 1 auto;
      border: 0;
      background: transparent;
      color: inherit;
      text-align: start;
      cursor: pointer;
      padding: 0;
    }
    .patient-select-btn strong {
      display: block;
      font-size: 0.92rem;
    }
    .patient-select-btn small {
      display: block;
      opacity: 0.78;
      font-size: 0.78rem;
    }
    .surv-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .surv-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    @media (max-width: 520px) {
      .surv-grid-2,
      .surv-grid-3 {
        grid-template-columns: 1fr;
      }
    }
    .surv-field {
      background: var(--surface-2, rgba(128, 128, 128, 0.08));
      border: 1px solid var(--border, rgba(128, 128, 128, 0.3));
      border-radius: 12px;
      padding: 10px 12px;
      margin-bottom: 10px;
    }
    .surv-field label {
      display: block;
      font-size: 0.78rem;
      font-weight: 700;
      opacity: 0.85;
      margin-bottom: 6px;
    }
    .surv-field input,
    .surv-field textarea {
      width: 100%;
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      font-size: 0.92rem;
      font-family: inherit;
      resize: vertical;
    }
    .surv-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
    }
    .surv-btn {
      border: 1px solid var(--border, rgba(128, 128, 128, 0.35));
      background: var(--surface-2, rgba(128, 128, 128, 0.12));
      color: inherit;
      border-radius: 10px;
      padding: 8px 12px;
      font-size: 0.85rem;
      font-weight: 700;
      cursor: pointer;
    }
    .surv-btn-primary {
      background: var(--accent, #1569c7);
      border-color: var(--accent, #1569c7);
      color: #ffffff;
    }
    .surv-btn-danger {
      border-color: rgba(190, 18, 60, 0.45);
      color: #be123c;
      background: transparent;
    }
    html[data-theme="dark"] .surv-btn-danger {
      color: #fda4af;
    }
    .surv-status-note {
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--accent, #1569c7);
    }
  `;
  document.head.appendChild(style);
}

function isStandaloneMode() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    /** @type {any} */ (navigator).standalone === true
  );
}

function isIosSafari() {
  const ua = navigator.userAgent || "";
  return /iPad|iPhone|iPod/.test(ua) && !isStandaloneMode();
}

function syncInstallButton() {
  if (!installBtn) return;
  const s = UI[currentLang] || UI.fr;
  installBtn.textContent = s.install_btn;
  if (isStandaloneMode()) {
    installBtn.hidden = true;
    return;
  }
  installBtn.hidden = !(deferredInstallPrompt || isIosSafari());
}

function bindInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    syncInstallButton();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    syncInstallButton();
  });

  installBtn?.addEventListener("click", async () => {
    const s = UI[currentLang] || UI.fr;
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_) {}
      deferredInstallPrompt = null;
      syncInstallButton();
      return;
    }
    if (isIosSafari()) {
      alert(s.install_ios_hint);
    }
  });
}

/** @param {string} theme */
function applyTheme(theme) {
  ensureThemeFixStyle();
  const safeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = safeTheme;
  try { localStorage.setItem(THEME_KEY, safeTheme); } catch (_) {}
  if (themeBtn) themeBtn.textContent = safeTheme === "dark" ? "Light" : "Dark";
}

/** @param {string} lang */
function applyLang(lang) {
  currentLang = lang === "ar" || lang === "en" || lang === "fr" ? lang : "fr";
  try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const s = UI[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const htmlEl = /** @type {HTMLElement} */ (el);
    const key = /** @type {keyof UiStrings | undefined} */ (htmlEl.dataset.i18n);
    if (key && typeof s[key] === "string") htmlEl.textContent = s[key];
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const htmlBtn = /** @type {HTMLElement} */ (btn);
    htmlBtn.classList.toggle("active", htmlBtn.dataset.lang === currentLang);
  });

  syncInstallButton();
}

/** @param {string} volStr @param {string} durStr */
function computeDebits(volStr, durStr) {
  const vol = Math.max(0, Number(volStr) || 0);
  const dur = Math.max(1, Number(durStr) || 1);
  return {
    macro: Math.round((vol * 20) / dur),
    micro: Math.round((vol * 60) / dur)
  };
}

/** @param {string} val */
function escapeAttr(val) {
  return String(val || "").replace(/"/g, "&quot;");
}

/** @param {string} text */
function normalizeSearch(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** @param {Record<string, string> | undefined} map @param {string} [fallback] */
function pickText(map, fallback = "") {
  if (!map) return fallback;
  return map[currentLang] || map.fr || map.ar || map.en || fallback;
}

/** @param {Record<string, string[]> | undefined} map */
function pickSteps(map) {
  if (!map) return [];
  return map[currentLang] || map.fr || map.ar || map.en || [];
}

async function loadData() {
  const paths = ["./data/protocols.json", "../data/protocols.json"];
  for (const path of paths) {
    try {
      const res = await fetch(path, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && Array.isArray(data.protocols)) {
        allItems = data.protocols;
        return;
      }
    } catch (_) {}
  }
}

/** @param {TabKey} tab */
function itemsForTab(tab) {
  return allItems.filter((item) => (item.tab || "protocols") === tab);
}

function renderCalculatorSection() {
  const s = UI[currentLang] || UI.fr;
  const { macro, micro } = computeDebits(volValue, durValue);
  return `
    <section class="card" id="zone-calc" style="position:sticky;top:8px;z-index:10;">
      <h2>${s.calc_title}</h2>
      <div class="grid-2">
        <div class="field">
          <label for="vol-input">${s.volume}</label>
          <input id="vol-input" type="number" min="1" value="${escapeAttr(volValue)}" />
        </div>
        <div class="field">
          <label for="dur-input">${s.duration}</label>
          <input id="dur-input" type="number" min="1" value="${escapeAttr(durValue)}" />
        </div>
      </div>
      <div class="grid-2" style="margin-top: 10px;">
        <div class="kpi"><small>${s.macro}</small><strong id="macro-value">${macro}</strong></div>
        <div class="kpi"><small>${s.micro}</small><strong id="micro-value">${micro}</strong></div>
      </div>
    </section>
  `;
}

/** @param {PatientRecord} p */
function buildSurveillanceSummaryText(p) {
  const s = UI[currentLang] || UI.fr;
  return [
    `${s.section_garde}`,
    `${s.surv_full_name}: ${p.fullName || "-"}`,
    `${s.surv_age}: ${p.age || "-"}`,
    `${s.surv_room_bed}: ${p.roomBed || "-"}`,
    `${s.surv_diagnosis}: ${p.diagnosis || "-"}`,
    `${s.surv_temp}: ${p.temp || "-"} | ${s.surv_bp}: ${p.bp || "-"} | ${s.surv_pulse}: ${p.pulse || "-"} | ${s.surv_rr}: ${p.rr || "-"} | ${s.surv_spo2}: ${p.spo2 || "-"}`,
    `${s.surv_meds}: ${p.meds || "-"}`,
    `${s.surv_doses_times}: ${p.dosesTimes || "-"}`,
    `${s.surv_care}: ${p.care || "-"}`,
    `${s.surv_status}: ${p.status || "-"}`,
    `${s.surv_notes}: ${p.notes || "-"}`
  ].join("\n");
}

function renderPatientsListHtml() {
  const s = UI[currentLang] || UI.fr;
  if (!patients.length) {
    return `<div class="protocol-item"><span>${s.surv_no_patients}</span></div>`;
  }
  return `
    <div class="patient-list">
      ${patients
        .map((p) => {
          const isActive = p.id === draftPatient.id;
          const label = p.fullName.trim() || s.surv_unnamed;
          const meta = [p.roomBed ? `${s.surv_room_prefix}: ${p.roomBed}` : "", p.diagnosis || ""]
            .filter(Boolean)
            .join(" · ");
          return `
            <div class="patient-row ${isActive ? "active" : ""}">
              <button type="button" class="patient-select-btn" data-select-patient="${escapeAttr(p.id)}">
                <strong>${label}</strong>
                <small>${meta || "-"}</small>
              </button>
              <button type="button" class="surv-btn surv-btn-danger" data-delete-patient="${escapeAttr(p.id)}">${s.surv_delete}</button>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderSurveillanceSection() {
  const s = UI[currentLang] || UI.fr;
  const d = draftPatient;
  return `
    <section class="card" id="zone-garde-list">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <h2 style="margin:0;">${s.surv_list_title} (${patients.length})</h2>
        <button type="button" id="surv-new-btn" class="surv-btn">${s.surv_new}</button>
      </div>
      ${renderPatientsListHtml()}
    </section>

    <section class="card" id="zone-garde">
      <h2>${s.section_garde}</h2>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="surv-fullname">${s.surv_full_name}</label><input id="surv-fullname" type="text" data-surv="fullName" value="${escapeAttr(d.fullName)}" /></div>
        <div class="surv-field"><label for="surv-age">${s.surv_age}</label><input id="surv-age" type="text" data-surv="age" value="${escapeAttr(d.age)}" /></div>
      </div>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="surv-roombed">${s.surv_room_bed}</label><input id="surv-roombed" type="text" data-surv="roomBed" value="${escapeAttr(d.roomBed)}" /></div>
        <div class="surv-field"><label for="surv-diagnosis">${s.surv_diagnosis}</label><input id="surv-diagnosis" type="text" data-surv="diagnosis" value="${escapeAttr(d.diagnosis)}" /></div>
      </div>
      <div class="surv-grid-3">
        <div class="surv-field"><label for="surv-temp">${s.surv_temp}</label><input id="surv-temp" type="text" data-surv="temp" value="${escapeAttr(d.temp)}" /></div>
        <div class="surv-field"><label for="surv-bp">${s.surv_bp}</label><input id="surv-bp" type="text" data-surv="bp" value="${escapeAttr(d.bp)}" /></div>
        <div class="surv-field"><label for="surv-pulse">${s.surv_pulse}</label><input id="surv-pulse" type="text" data-surv="pulse" value="${escapeAttr(d.pulse)}" /></div>
      </div>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="surv-rr">${s.surv_rr}</label><input id="surv-rr" type="text" data-surv="rr" value="${escapeAttr(d.rr)}" /></div>
        <div class="surv-field"><label for="surv-spo2">${s.surv_spo2}</label><input id="surv-spo2" type="text" data-surv="spo2" value="${escapeAttr(d.spo2)}" /></div>
      </div>
      <div class="surv-field"><label for="surv-meds">${s.surv_meds}</label><textarea id="surv-meds" rows="2" data-surv="meds">${d.meds}</textarea></div>
      <div class="surv-field"><label for="surv-dosestimes">${s.surv_doses_times}</label><textarea id="surv-dosestimes" rows="2" data-surv="dosesTimes">${d.dosesTimes}</textarea></div>
      <div class="surv-field"><label for="surv-care">${s.surv_care}</label><textarea id="surv-care" rows="2" data-surv="care">${d.care}</textarea></div>
      <div class="surv-field"><label for="surv-status">${s.surv_status}</label><textarea id="surv-status" rows="2" data-surv="status">${d.status}</textarea></div>
      <div class="surv-field"><label for="surv-notes">${s.surv_notes}</label><textarea id="surv-notes" rows="2" data-surv="notes">${d.notes}</textarea></div>
      <div class="surv-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="surv-save-btn" class="surv-btn surv-btn-primary">${s.surv_save}</button>
          <button type="button" id="surv-copy-btn" class="surv-btn">${s.surv_copy}</button>
        </div>
        <span id="surv-status-note" class="surv-status-note">${survFeedback}</span>
      </div>
    </section>
  `;
}
/** @param {TabKey} tab */
function buildItemsHtml(tab) {
  const s = UI[currentLang] || UI.fr;
  const q = normalizeSearch(searchQuery);
  const base = itemsForTab(tab);
  const filtered = q
    ? base.filter((item) => {
        const title = normalizeSearch(pickText(item.title));
        const summary = normalizeSearch(pickText(item.summary));
        const steps = normalizeSearch(pickSteps(item.steps).join(" "));
        return title.includes(q) || summary.includes(q) || steps.includes(q);
      })
    : base;

  if (!filtered.length) return `<div class="protocol-item"><span>${s.no_results}</span></div>`;

  return filtered
    .map((item) => {
      const title = pickText(item.title, item.id);
      const summary = pickText(item.summary, "");
      const steps = pickSteps(item.steps);
      const isOpen = openItemId === item.id;
      const badge = item.severity === "critical" ? " [CRITICAL]" : item.severity === "urgent" ? " [URGENT]" : "";
      return `
        <div class="protocol-box" style="margin-bottom:10px;border:1px solid rgba(128,128,128,0.3);border-radius:10px;overflow:hidden;">
          <button type="button" class="protocol-item" data-toggle-id="${escapeAttr(item.id)}" aria-expanded="${isOpen ? "true" : "false"}" style="width:100%;text-align:start;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0;border-radius:0;">
            <span><strong>${title}</strong><small>${badge}</small><div style="font-size:0.9em;opacity:0.85;">${summary}</div></span>
            <span>${isOpen ? "−" : "›"}</span>
          </button>
          ${isOpen ? `<div style="padding:10px 14px;border-top:1px solid rgba(128,128,128,0.25);"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>${s.steps_label}</strong><button type="button" data-close-inline="1">${s.close}</button></div><ol style="padding-inline-start:20px;margin:0;">${steps.map((/** @type {string} */ step) => `<li style="margin-bottom:6px;">${step}</li>`).join("")}</ol></div>` : ""}
        </div>
      `;
    })
    .join("");
}

function bindListEvents() {
  document.querySelectorAll("[data-toggle-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlBtn = /** @type {HTMLElement} */ (btn);
      const id = htmlBtn.dataset.toggleId || null;
      openItemId = openItemId === id ? null : id;
      updateListOnly();
    });
  });
  document.querySelectorAll("[data-close-inline]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openItemId = null;
      updateListOnly();
    });
  });
}

function updateListOnly() {
  const listBody = document.getElementById("zone-list-body");
  if (!listBody) {
    renderApp();
    return;
  }
  listBody.innerHTML = buildItemsHtml(currentTab);
  bindListEvents();
}

function syncSearchClearButton() {
  const clearBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("search-clear-btn"));
  if (clearBtn) clearBtn.hidden = searchQuery.trim().length === 0;
}

/** @param {TabKey} tab @param {string} zoneId @param {string} heading */
function renderSectionZone(tab, zoneId, heading) {
  return `<section class="card" id="${zoneId}"><h2>${heading}</h2><div id="zone-list-body">${buildItemsHtml(tab)}</div></section>`;
}

function bindSurveillanceEvents() {
  const s = UI[currentLang] || UI.fr;
  document.querySelectorAll("[data-surv]").forEach((field) => {
    field.addEventListener("input", (e) => {
      const target = /** @type {HTMLInputElement | HTMLTextAreaElement} */ (e.target);
      const key = /** @type {keyof PatientRecord | undefined} */ (target.dataset.surv);
      if (!key || key === "id" || key === "updatedAt") return;
      draftPatient[key] = target.value;
    });
  });
  document.getElementById("surv-new-btn")?.addEventListener("click", () => {
    draftPatient = createEmptyPatient();
    survFeedback = "";
    renderApp();
  });
  document.getElementById("surv-save-btn")?.addEventListener("click", () => {
    draftPatient.updatedAt = new Date().toISOString();
    const idx = patients.findIndex((p) => p.id === draftPatient.id);
    if (idx >= 0) patients[idx] = { ...draftPatient };
    else patients.unshift({ ...draftPatient });
    savePatients(patients);
    survFeedback = s.surv_saved_msg;
    renderApp();
  });
  document.querySelectorAll("[data-select-patient]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = /** @type {HTMLElement} */ (btn).dataset.selectPatient;
      const found = patients.find((p) => p.id === id);
      if (found) {
        draftPatient = { ...found };
        survFeedback = "";
        renderApp();
      }
    });
  });
  document.querySelectorAll("[data-delete-patient]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = /** @type {HTMLElement} */ (btn).dataset.deletePatient;
      patients = patients.filter((p) => p.id !== id);
      savePatients(patients);
      if (draftPatient.id === id) {
        draftPatient = patients.length ? { ...patients[0] } : createEmptyPatient();
      }
      survFeedback = "";
      renderApp();
    });
  });
  document.getElementById("surv-copy-btn")?.addEventListener("click", async () => {
    const btn = document.getElementById("surv-copy-btn");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(buildSurveillanceSummaryText(draftPatient));
      }
      if (btn) {
        btn.textContent = s.surv_copied;
        setTimeout(() => { btn.textContent = s.surv_copy; }, 1500);
      }
    } catch (_) {}
  });
}

/** @param {string} [message] */
function renderRecoveryCard(message = "") {
  if (!view) return;
  const s = UI[currentLang] || UI.fr;
  view.innerHTML = `<section class="card"><h2>${s.err_title}</h2><p style="opacity:0.85;margin:0 0 12px;">${message || "—"}</p><button type="button" id="ait-recover-btn" class="surv-btn surv-btn-primary">${s.err_reload}</button></section>`;
  document.getElementById("ait-recover-btn")?.addEventListener("click", () => renderApp());
}

function renderApp() {
  if (!view) return;
  try {
    const s = UI[currentLang] || UI.fr;
    if (currentTab === "garde") {
      view.innerHTML = renderSurveillanceSection();
      bindSurveillanceEvents();
    } else {
      const zoneHtml = currentTab === "homecare"
        ? renderSectionZone("homecare", "zone-homecare", s.section_homecare)
        : renderSectionZone("protocols", "zone-protocols", s.section_protocols);
      view.innerHTML = `${currentTab === "protocols" ? renderCalculatorSection() : ""}<div class="card"><div class="search-wrap"><span class="search-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span><input id="protocol-search" class="search-input" type="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${escapeAttr(searchQuery)}" placeholder="${escapeAttr(s.search)}" /><button type="button" id="search-clear-btn" class="search-clear-btn" aria-label="Clear" ${searchQuery.trim().length ? "" : "hidden"}>×</button></div></div>${zoneHtml}`;
      const searchEl = /** @type {HTMLInputElement | null} */ (document.getElementById("protocol-search"));
      const clearBtn = document.getElementById("search-clear-btn");
      const volEl = /** @type {HTMLInputElement | null} */ (document.getElementById("vol-input"));
      const durEl = /** @type {HTMLInputElement | null} */ (document.getElementById("dur-input"));
      searchEl?.addEventListener("input", (e) => {
        searchQuery = /** @type {HTMLInputElement} */ (e.target).value;
        syncSearchClearButton();
        updateListOnly();
      });
      clearBtn?.addEventListener("click", () => {
        searchQuery = "";
        if (searchEl) {
          searchEl.value = "";
          searchEl.focus();
        }
        syncSearchClearButton();
        updateListOnly();
      });
      const updateCalc = () => {
        volValue = volEl ? volEl.value : "500";
        durValue = durEl ? durEl.value : "240";
        const res = computeDebits(volValue, durValue);
        const m = document.getElementById("macro-value");
        const h = document.getElementById("micro-value");
        if (m) m.textContent = String(res.macro);
        if (h) h.textContent = String(res.micro);
      };
      volEl?.addEventListener("input", updateCalc);
      durEl?.addEventListener("input", updateCalc);
      bindListEvents();
    }
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      const htmlBtn = /** @type {HTMLElement} */ (btn);
      htmlBtn.classList.toggle("active", htmlBtn.dataset.tab === currentTab);
    });
  } catch (err) {
    const error = /** @type {Error | undefined} */ (err);
    renderRecoveryCard(error?.message || "");
  }
}

function bindEvents() {
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlBtn = /** @type {HTMLElement} */ (btn);
      applyLang(htmlBtn.dataset.lang || "fr");
      renderApp();
    });
  });
  themeBtn?.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const htmlBtn = /** @type {HTMLElement} */ (btn);
      const t = htmlBtn.dataset.tab;
      currentTab = t === "garde" || t === "homecare" ? t : "protocols";
      openItemId = null;
      renderApp();
    });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && view && !view.innerHTML.trim()) {
      renderApp();
    }
  });
  window.addEventListener("error", (e) => {
    if (view && !view.innerHTML.trim()) renderRecoveryCard(e?.message || "");
  });
  window.addEventListener("unhandledrejection", (e) => {
    if (view && !view.innerHTML.trim()) renderRecoveryCard(String(e?.reason || ""));
  });
}

async function init() {
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  applyLang(currentLang);
  bindEvents();
  bindInstallPrompt();
  syncInstallButton();
  await loadData();
  renderApp();
}

init();
