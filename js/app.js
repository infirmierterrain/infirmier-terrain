const THEME_KEY = "ait_theme";
const LANG_KEY = "ait_lang";
const TAB_KEY = "ait_active_tab";
const SEARCH_KEY = "ait_search_query";
const PATIENTS_KEY = "ait_surveillance_patients_v1";
const TIMER_STATE_KEY = "ait_infusion_timer_v1";

const VALID_TABS = ["protocols", "garde", "homecare", "calc"];

/**
 * @typedef {"ar" | "fr" | "en"} LangCode
 * @typedef {"protocols" | "garde" | "homecare" | "calc"} TabKey
 * @typedef {{
 * id: string,
 * updatedAt: string,
 * dossierNumber: string,
 * fullName: string,
 * age: string,
 * roomBed: string,
 * diagnosis: string,
 * temp: string,
 * bp: string,
 * pulse: string,
 * rr: string,
 * spo2: string,
 * meds: string,
 * dosesTimes: string,
 * care: string,
 * status: string,
 * notes: string
 * }} PatientRecord
 * @typedef {{
 * id: string,
 * tab?: TabKey | string,
 * severity?: "critical" | "urgent" | "normal" | string,
 * title: Record<string, string>,
 * summary: Record<string, string>,
 * steps: Record<string, string[]>
 * }} ClinicalItem
 * @typedef {{
 * app_name: string,
 * tab_protocols: string,
 * tab_garde: string,
 * tab_homecare: string,
 * tab_calc: string,
 * search: string,
 * calc_title: string,
 * volume: string,
 * duration: string,
 * macro: string,
 * micro: string,
 * ml_per_hour: string,
 * send_dur_timer: string,
 * dose_title: string,
 * weight_kg: string,
 * dose_mgkg: string,
 * conc_mgml: string,
 * dose_direct: string,
 * vol_to_draw: string,
 * send_vol_debit: string,
 * timer_title: string,
 * timer_warn: string,
 * timer_ready: string,
 * timer_running: string,
 * timer_paused: string,
 * timer_warned: string,
 * timer_done: string,
 * timer_warn_body: string,
 * timer_done_body: string,
 * start: string,
 * pause: string,
 * resume: string,
 * reset: string,
 * section_protocols: string,
 * section_garde: string,
 * section_homecare: string,
 * close: string,
 * steps_label: string,
 * no_results: string,
 * surv_list_title: string,
 * surv_no_patients: string,
 * surv_new: string,
 * surv_save: string,
 * surv_saved_msg: string,
 * surv_delete: string,
 * surv_copy: string,
 * surv_copied: string,
 * surv_unnamed: string,
 * surv_room_prefix: string,
 * surv_dossier_number: string,
 * surv_full_name: string,
 * surv_age: string,
 * surv_room_bed: string,
 * surv_diagnosis: string,
 * surv_temp: string,
 * surv_bp: string,
 * surv_pulse: string,
 * surv_rr: string,
 * surv_spo2: string,
 * surv_meds: string,
 * surv_doses_times: string,
 * surv_care: string,
 * surv_status: string,
 * surv_notes: string,
 * err_title: string,
 * err_reload: string,
 * install_btn: string,
 * install_ios_hint: string
 * }} UiStrings
 */

/** @type {Record<LangCode, UiStrings>} */
const UI = (window.AIT_I18N && window.AIT_I18N.FALLBACK_DICT) || {
  fr: {
    app_name: "Assistant Infirmier Terrain",
    tab_protocols: "Protocoles",
    tab_garde: "Garde & Relève",
    tab_homecare: "Soins à domicile",
    tab_calc: "Calculs",
    search: "Rechercher dans l'onglet actif...",
    calc_title: "Débit de perfusion",
    volume: "Volume (ml)",
    duration: "Durée (min)",
    macro: "20. Macro (gouttes/min)",
    micro: "60. Micro (ml/h)",
    ml_per_hour: "Débit horaire (mL/h)",
    send_dur_timer: "Importer durée",
    dose_title: "Calcul de dose",
    weight_kg: "Poids (kg)",
    dose_mgkg: "Dose (mg/kg)",
    conc_mgml: "Concentration (mg/mL)",
    dose_direct: "Dose directe (mg)",
    vol_to_draw: "Volume à prélever (mL)",
    send_vol_debit: "Envoyer au débit",
    timer_title: "Minuteur de perfusion",
    timer_warn: "Alerte avant fin (min)",
    timer_ready: "Prêt",
    timer_running: "En cours",
    timer_paused: "En pause",
    timer_warned: "Fin proche",
    timer_done: "Terminé",
    timer_warn_body: "Il reste peu de temps avant la fin de la perfusion.",
    timer_done_body: "La durée de perfusion est terminée.",
    start: "Démarrer",
    pause: "Pause",
    resume: "Reprendre",
    reset: "Réinitialiser",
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
    surv_dossier_number: "Numéro de dossier",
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
    install_ios_hint: "Installez l'application pour accéder au contenu clinique."
  },
  ar: {
    app_name: "مساعد الممرض الميداني",
    tab_protocols: "البروتوكولات",
    tab_garde: "الحراسة والتسليم",
    tab_homecare: "العلاجات المنزلية",
    tab_calc: "الحسابات",
    search: "ابحث داخل القسم الحالي...",
    calc_title: "حساب صبيب السيروم",
    volume: "الحجم (ml)",
    duration: "المدة (min)",
    macro: "Macro 20 (قطرة / دقيقة)",
    micro: "Micro 60 (ml/h)",
    ml_per_hour: "الصبيب الساعي (mL/h)",
    send_dur_timer: "جلب المدة",
    dose_title: "حساب الجرعات",
    weight_kg: "الوزن (kg)",
    dose_mgkg: "الجرعة (mg/kg)",
    conc_mgml: "التركيز (mg/mL)",
    dose_direct: "جرعة مباشرة (mg)",
    vol_to_draw: "حجم السحب (mL)",
    send_vol_debit: "إرسال للديبي",
    timer_title: "مؤقت السيروم",
    timer_warn: "تنبيه قبل النهاية (د)",
    timer_ready: "جاهز",
    timer_running: "قيد التشغيل",
    timer_paused: "متوقف مؤقتاً",
    timer_warned: "قرب الانتهاء",
    timer_done: "انتهى الوقت",
    timer_warn_body: "بقي القليل قبل نهاية السيروم.",
    timer_done_body: "انتهت مدة السيروم.",
    start: "بدء",
    pause: "إيقاف مؤقت",
    resume: "استئناف",
    reset: "إعادة الضبط",
    section_protocols: "البروتوكولات العلاجية والمستعجلات",
    section_garde: "محتوى ورقة مراقبة المريض",
    section_homecare: "العلاجات المنزلية",
    close: "إغلاق",
    steps_label: "الخطوات العملية",
    no_results: "لا توجد عناصر في هذا القسم.",
    surv_list_title: "المرضى المسجلون",
    surv_no_patients: "لا يوجد مرضى مسجلون حالياً.",
    surv_new: "+ مريض جديد",
    surv_save: "حفظ",
    surv_saved_msg: "تم الحفظ",
    surv_delete: "مسح",
    surv_copy: "نسخ الورقة",
    surv_copied: "تم النسخ",
    surv_unnamed: "مريض بدون اسم",
    surv_room_prefix: "غرفة/سرير",
    surv_dossier_number: "رقم الملف",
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
    install_ios_hint: "ثبّت التطبيق أولاً للوصول إلى المحتوى والخدمات."
  },
  en: {
    app_name: "Field Nurse Assistant",
    tab_protocols: "Protocols",
    tab_garde: "Handover",
    tab_homecare: "Home Care",
    tab_calc: "Calculations",
    search: "Search in current section...",
    calc_title: "Infusion Rate",
    volume: "Volume (ml)",
    duration: "Duration (min)",
    macro: "20. Macro (drops/min)",
    micro: "60. Micro (ml/h)",
    ml_per_hour: "Hourly rate (mL/h)",
    send_dur_timer: "Import duration",
    dose_title: "Dose Calculation",
    weight_kg: "Weight (kg)",
    dose_mgkg: "Dose (mg/kg)",
    conc_mgml: "Concentration (mg/mL)",
    dose_direct: "Direct dose (mg)",
    vol_to_draw: "Volume to draw (mL)",
    send_vol_debit: "Send to rate",
    timer_title: "Infusion Timer",
    timer_warn: "Alert before end (min)",
    timer_ready: "Ready",
    timer_running: "Running",
    timer_paused: "Paused",
    timer_warned: "Almost done",
    timer_done: "Completed",
    timer_warn_body: "Very little time remaining before the infusion finishes.",
    timer_done_body: "The infusion duration is complete.",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    reset: "Reset",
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
    surv_dossier_number: "Dossier number",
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
    install_ios_hint: "Install the app to access the clinical workspace."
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
const savedTab = /** @type {TabKey} */ (localStorage.getItem(TAB_KEY) || "protocols");
/** @type {TabKey} */
let currentTab = VALID_TABS.includes(savedTab) ? savedTab : "protocols";

let searchQuery = localStorage.getItem(SEARCH_KEY) || "";
let volValue = "500";
let durValue = "240";

let doseWeightVal = "";
let doseMgKgVal = "";
let doseConcVal = "";
let doseDirectVal = "";

/** @type {number | null} */
let timerEndAt = null;
let timerRemainingSec = 0;
let timerWarnMinVal = "5";
let timerWarned = false;
let timerDoneAlerted = false;
let timerStatusKey = "timer_ready";
/** @type {number | null} */
let timerIntervalId = null;

/** @returns {PatientRecord} */
function createEmptyPatient() {
  return {
    id: `pat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    updatedAt: new Date().toISOString(),
    dossierNumber: "",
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
  } catch (_) {}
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
    body.pre-install .topbar,
    body.pre-install .bottom-nav,
    body.pre-install #zone-search {
      display: none !important;
    }
    body.pre-install,
    body.pre-install #app-view,
    body.pre-install #gate-install-card {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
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

function syncInstallButton() {
  if (!installBtn) return;
  const s = UI[currentLang] || UI.fr;
  installBtn.textContent = s.install_btn;
  if (isStandaloneMode()) {
    installBtn.hidden = true;
    return;
  }
  installBtn.hidden = false;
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
    renderApp();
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
    alert(s.install_ios_hint);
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
    micro: Math.round((vol * 60) / dur),
    mlPerHour: Math.round((vol * 60) / dur)
  };
}

function computeDoseResult() {
  const w = Math.max(0, Number(doseWeightVal) || 0);
  const mgkg = Math.max(0, Number(doseMgKgVal) || 0);
  const direct = Math.max(0, Number(doseDirectVal) || 0);
  const conc = Math.max(0, Number(doseConcVal) || 0);

  const totalMg = direct > 0 ? direct : (w > 0 && mgkg > 0 ? w * mgkg : 0);
  const volMl = totalMg > 0 && conc > 0 ? totalMg / conc : 0;
  return { totalMg, volMl };
}
/** @param {number} totalSec */
function formatDurationHMS(totalSec) {
  const secTotal = Math.max(0, Math.floor(totalSec));
  const h = String(Math.floor(secTotal / 3600)).padStart(2, "0");
  const m = String(Math.floor((secTotal % 3600) / 60)).padStart(2, "0");
  const s = String(secTotal % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function persistTimerState() {
  try {
    localStorage.setItem(TIMER_STATE_KEY, JSON.stringify({
      timerEndAt,
      timerRemainingSec,
      timerWarnMinVal,
      timerWarned,
      timerDoneAlerted,
      timerStatusKey,
      durValue
    }));
  } catch (_) {}
}

function loadTimerState() {
  try {
    const raw = localStorage.getItem(TIMER_STATE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return;
    timerEndAt = typeof data.timerEndAt === "number" ? data.timerEndAt : null;
    timerRemainingSec = Math.max(0, Number(data.timerRemainingSec) || 0);
    timerWarnMinVal = typeof data.timerWarnMinVal === "string" ? data.timerWarnMinVal : "5";
    timerWarned = Boolean(data.timerWarned);
    timerDoneAlerted = Boolean(data.timerDoneAlerted);
    timerStatusKey = typeof data.timerStatusKey === "string" ? data.timerStatusKey : "timer_ready";
    if (typeof data.durValue === "string" && data.durValue.trim()) {
      durValue = data.durValue;
    }
    if (timerEndAt && timerStatusKey === "timer_running") {
      timerRemainingSec = Math.max(0, Math.round((timerEndAt - Date.now()) / 1000));
    }
  } catch (_) {}
}

function playBeepSound() {
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => {
      try { osc.stop(); ctx.close(); } catch (_) {}
    }, 450);
  } catch (_) {}
}

async function requestNotificationPermissionIfNeeded() {
  if (!("Notification" in window)) return;
  if (Notification.permission === "default") {
    try { await Notification.requestPermission(); } catch (_) {}
  }
}

/** @param {string} title @param {string} body @param {string} tag */
async function triggerTimerAlert(title, body, tag) {
  playBeepSound();
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.active) {
        reg.active.postMessage({ type: "SHOW_TIMER_ALERT", title, body, tag });
        return;
      }
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, {
          body,
          tag,
          silent: false,
          icon: "./icons/icon-192.png",
          badge: "./icons/icon-192.png"
        });
        return;
      }
    }
  } catch (_) {}

  try {
    new Notification(title, { body, tag, silent: false });
  } catch (_) {}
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

async function loadData() {
  const paths = ["./data/protocols.json", "../data/protocols.json"];
  for (const path of paths) {
    try {
      const res = await fetch(path, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && Array.isArray(data.protocols)) {
        void /** @type {ClinicalItem[]} */ (data.protocols);
        return;
      }
    } catch (_) {}
  }
}

/** @param {PatientRecord} p */
function buildSurveillanceSummaryText(p) {
  const s = UI[currentLang] || UI.fr;
  return [
    `${s.section_garde}`,
    `${s.surv_dossier_number}: ${p.dossierNumber || "-"}`,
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

/** @returns {PatientRecord[]} */
function getFilteredPatients() {
  const q = normalizeSearch(searchQuery);
  if (!q) return patients;
  return patients.filter((p) => {
    const hay = [p.dossierNumber, p.fullName, p.roomBed, p.diagnosis].join(" ");
    return normalizeSearch(hay).includes(q);
  });
}

function renderPatientsListHtml() {
  const s = UI[currentLang] || UI.fr;
  const list = getFilteredPatients();
  if (!list.length) {
    return `<div class="protocol-item"><span>${s.surv_no_patients}</span></div>`;
  }
  return `
    <div class="patient-list">
      ${list
        .map((p) => {
          const isActive = p.id === draftPatient.id;
          const dossierPart = p.dossierNumber ? `[${p.dossierNumber}] ` : "";
          const label = `${dossierPart}${p.fullName.trim() || s.surv_unnamed}`;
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
  const filteredCount = getFilteredPatients().length;
  return `
    ${renderSearchCardHtml()}
    <section class="card" id="zone-garde-list">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <h2 style="margin:0;">${s.surv_list_title} (${filteredCount}/${patients.length})</h2>
        <button type="button" id="surv-new-btn" class="surv-btn">${s.surv_new}</button>
      </div>
      ${renderPatientsListHtml()}
    </section>

    <section class="card" id="zone-garde">
      <h2>${s.section_garde}</h2>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="surv-dossier">${s.surv_dossier_number}</label><input id="surv-dossier" type="text" data-surv="dossierNumber" value="${escapeAttr(d.dossierNumber)}" /></div>
        <div class="surv-field"><label for="surv-fullname">${s.surv_full_name}</label><input id="surv-fullname" type="text" data-surv="fullName" value="${escapeAttr(d.fullName)}" /></div>
      </div>
      <div class="surv-grid-3">
        <div class="surv-field"><label for="surv-age">${s.surv_age}</label><input id="surv-age" type="text" data-surv="age" value="${escapeAttr(d.age)}" /></div>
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

function renderCalcTabSection() {
  const s = UI[currentLang] || UI.fr;
  const { macro, micro, mlPerHour } = computeDebits(volValue, durValue);
  const { totalMg, volMl } = computeDoseResult();
  const statusText = /** @type {string} */ (s[/** @type {keyof UiStrings} */ (timerStatusKey)] || s.timer_ready);
  const toggleLabel = timerIntervalId ? s.pause : (timerRemainingSec > 0 ? s.resume : s.start);

  return `
    <section class="card" id="zone-calc-debit">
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
      <div class="grid-2" style="margin-top:10px;">
        <div class="kpi"><small>${s.macro}</small><strong id="macro-value">${macro}</strong></div>
        <div class="kpi"><small>${s.micro}</small><strong id="micro-value">${micro}</strong></div>
      </div>
      <div class="surv-actions">
        <span class="surv-status-note" id="mlh-value">${s.ml_per_hour}: ${mlPerHour}</span>
        <button type="button" id="send-dur-timer-btn" class="surv-btn">${s.send_dur_timer}</button>
      </div>
    </section>

    <section class="card" id="zone-calc-dose">
      <h2>${s.dose_title}</h2>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="dose-weight">${s.weight_kg}</label><input id="dose-weight" type="number" step="any" min="0" value="${escapeAttr(doseWeightVal)}" /></div>
        <div class="surv-field"><label for="dose-mgkg">${s.dose_mgkg}</label><input id="dose-mgkg" type="number" step="any" min="0" value="${escapeAttr(doseMgKgVal)}" /></div>
      </div>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="dose-conc">${s.conc_mgml}</label><input id="dose-conc" type="number" step="any" min="0" value="${escapeAttr(doseConcVal)}" /></div>
        <div class="surv-field"><label for="dose-direct">${s.dose_direct}</label><input id="dose-direct" type="number" step="any" min="0" value="${escapeAttr(doseDirectVal)}" /></div>
      </div>
      <div class="grid-2">
        <div class="kpi"><small>mg</small><strong id="dose-total-val">${totalMg > 0 ? totalMg.toFixed(2) : "--"}</strong></div>
        <div class="kpi"><small>${s.vol_to_draw}</small><strong id="dose-vol-val">${volMl > 0 ? volMl.toFixed(2) : "--"}</strong></div>
      </div>
      <div class="surv-actions">
        <button type="button" id="send-vol-debit-btn" class="surv-btn">${s.send_vol_debit}</button>
      </div>
    </section>

    <section class="card" id="zone-calc-timer">
      <h2>${s.timer_title}</h2>
      <div class="surv-grid-2">
        <div class="surv-field"><label for="timer-min-input">${s.duration}</label><input id="timer-min-input" type="number" min="1" value="${escapeAttr(durValue)}" /></div>
        <div class="surv-field"><label for="timer-warn-input">${s.timer_warn}</label><input id="timer-warn-input" type="number" min="0" value="${escapeAttr(timerWarnMinVal)}" /></div>
      </div>
      <div class="kpi" style="text-align:center;margin-bottom:10px;">
        <small id="timer-status-label">${statusText}</small>
        <strong id="timer-clock" style="font-size:1.8rem;font-variant-numeric:tabular-nums;">${formatDurationHMS(timerRemainingSec)}</strong>
      </div>
      <div class="surv-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="timer-toggle-btn" class="surv-btn surv-btn-primary">${toggleLabel}</button>
          <button type="button" id="timer-reset-btn" class="surv-btn">${s.reset}</button>
        </div>
      </div>
    </section>
  `;
}
function renderSearchCardHtml() {
  const s = UI[currentLang] || UI.fr;
  const placeholder =
    currentTab === "garde"
      ? `${s.search} (${s.surv_dossier_number} / ${s.surv_full_name})`
      : s.search;
  return `
    <section class="card" id="zone-search">
      <div class="search-wrap">
        <span class="search-icon" aria-hidden="true">🔍</span>
        <input
          id="search-input"
          class="search-input"
          type="search"
          value="${escapeAttr(searchQuery)}"
          placeholder="${escapeAttr(placeholder)}"
        />
        <button
          type="button"
          id="search-clear-btn"
          class="search-clear-btn"
          ${searchQuery ? "" : "hidden"}
        >×</button>
      </div>
    </section>
  `;
}

function updateDebitReadouts() {
  const s = UI[currentLang] || UI.fr;
  const { macro, micro, mlPerHour } = computeDebits(volValue, durValue);
  const macroEl = document.getElementById("macro-value");
  const microEl = document.getElementById("micro-value");
  const mlhEl = document.getElementById("mlh-value");
  if (macroEl) macroEl.textContent = String(macro);
  if (microEl) microEl.textContent = String(micro);
  if (mlhEl) mlhEl.textContent = `${s.ml_per_hour}: ${mlPerHour}`;
}

function updateDoseReadouts() {
  const { totalMg, volMl } = computeDoseResult();
  const totalEl = document.getElementById("dose-total-val");
  const volEl = document.getElementById("dose-vol-val");
  if (totalEl) totalEl.textContent = totalMg > 0 ? totalMg.toFixed(2) : "--";
  if (volEl) volEl.textContent = volMl > 0 ? volMl.toFixed(2) : "--";
}

function updateTimerUi() {
  const s = UI[currentLang] || UI.fr;
  const clockEl = document.getElementById("timer-clock");
  const statusEl = document.getElementById("timer-status-label");
  const toggleBtn = document.getElementById("timer-toggle-btn");
  if (clockEl) clockEl.textContent = formatDurationHMS(timerRemainingSec);
  if (statusEl) {
    statusEl.textContent = /** @type {string} */ (s[/** @type {keyof UiStrings} */ (timerStatusKey)] || s.timer_ready);
  }
  if (toggleBtn) {
    toggleBtn.textContent = timerIntervalId ? s.pause : (timerRemainingSec > 0 ? s.resume : s.start);
  }
}

function stopTimerInterval() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function startTimerTicking() {
  stopTimerInterval();
  timerIntervalId = window.setInterval(() => {
    const s = UI[currentLang] || UI.fr;
    if (timerEndAt) {
      timerRemainingSec = Math.max(0, Math.round((timerEndAt - Date.now()) / 1000));
    }

    const warnSec = Math.max(0, Number(timerWarnMinVal) || 0) * 60;
    if (!timerWarned && warnSec > 0 && timerRemainingSec > 0 && timerRemainingSec <= warnSec) {
      timerWarned = true;
      timerStatusKey = "timer_warned";
      persistTimerState();
      triggerTimerAlert(s.timer_title, s.timer_warn_body, "infusion-timer-warn");
    }

    if (timerRemainingSec <= 0) {
      timerRemainingSec = 0;
      timerEndAt = null;
      stopTimerInterval();
      timerStatusKey = "timer_done";
      persistTimerState();
      updateTimerUi();
      if (!timerDoneAlerted) {
        timerDoneAlerted = true;
        persistTimerState();
        triggerTimerAlert(s.timer_title, s.timer_done_body, "infusion-timer-done");
      }
      return;
    }

    persistTimerState();
    updateTimerUi();
  }, 1000);
}

function renderApp() {
  const s = UI[currentLang] || UI.fr;
  const host = view || document.body;

  const navEl = /** @type {HTMLElement | null} */ (document.querySelector(".bottom-nav"));
  const standalone = isStandaloneMode();
  document.body.classList.toggle("pre-install", !standalone);
  if (navEl) navEl.hidden = !standalone;
  syncInstallButton();

  if (!standalone) {
    host.innerHTML = `
      <section class="card" id="gate-install-card" style="text-align:center;padding:24px 16px;margin:16px;">
        <h2 style="margin:0 0 8px;">${s.app_name}</h2>
        <p style="margin:0 0 14px;opacity:0.85;">${s.install_ios_hint}</p>
        <button type="button" id="gate-install-btn" class="surv-btn surv-btn-primary">${s.install_btn}</button>
      </section>
    `;
    document.getElementById("gate-install-btn")?.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch (_) {}
        deferredInstallPrompt = null;
        syncInstallButton();
        return;
      }
      alert(s.install_ios_hint);
    });
    return;
  }

  document.querySelectorAll(".bottom-nav button[data-tab]").forEach((btn) => {
    const htmlBtn = /** @type {HTMLElement} */ (btn);
    htmlBtn.classList.toggle("active", htmlBtn.dataset.tab === currentTab);
  });

  if (currentTab === "garde") {
    host.innerHTML = renderSurveillanceSection();
    bindSearchInputEvents(() => {
      const listContainer = document.getElementById("zone-garde-list");
      const filteredCount = getFilteredPatients().length;
      if (listContainer) {
        const heading = listContainer.querySelector("h2");
        if (heading) heading.textContent = `${s.surv_list_title} (${filteredCount}/${patients.length})`;
        const listWrap = listContainer.querySelector(".patient-list");
        const newListHtml = renderPatientsListHtml();
        if (listWrap) {
          listWrap.outerHTML = newListHtml;
        } else {
          heading?.insertAdjacentHTML("afterend", newListHtml);
        }
        bindPatientListEvents();
      }
    });
    bindSurveillanceEvents();
    return;
  }

  if (currentTab === "calc") {
    host.innerHTML = renderCalcTabSection();
    bindCalcEvents();
    return;
  }

  const sectionTitle = currentTab === "homecare" ? s.section_homecare : s.section_protocols;
  host.innerHTML = `
    ${renderSearchCardHtml()}
    <section class="card" id="zone-${currentTab}">
      <h2>${sectionTitle}</h2>
    </section>
  `;
  bindSearchInputEvents(() => {});
}

/** @param {() => void} onUpdate */
function bindSearchInputEvents(onUpdate) {
  const searchInput = /** @type {HTMLInputElement | null} */ (document.getElementById("search-input"));
  const clearBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById("search-clear-btn"));

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    try { localStorage.setItem(SEARCH_KEY, searchQuery); } catch (_) {}
    if (clearBtn) clearBtn.hidden = !searchQuery;
    onUpdate();
  });

  clearBtn?.addEventListener("click", () => {
    searchQuery = "";
    try { localStorage.setItem(SEARCH_KEY, ""); } catch (_) {}
    if (searchInput) searchInput.value = "";
    clearBtn.hidden = true;
    onUpdate();
  });
}

function bindPatientListEvents() {
  const host = view || document.body;
  host.querySelectorAll("[data-select-patient]").forEach((btn) => {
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

  host.querySelectorAll("[data-delete-patient]").forEach((btn) => {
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
}

function bindSurveillanceEvents() {
  const host = view || document.body;
  host.querySelectorAll("[data-surv]").forEach((inputEl) => {
    inputEl.addEventListener("input", () => {
      const el = /** @type {HTMLInputElement | HTMLTextAreaElement} */ (inputEl);
      const key = /** @type {keyof PatientRecord} */ (el.dataset.surv);
      if (key) {
        draftPatient = { ...draftPatient, [key]: el.value };
      }
    });
  });

  document.getElementById("surv-new-btn")?.addEventListener("click", () => {
    draftPatient = createEmptyPatient();
    survFeedback = "";
    renderApp();
  });

  document.getElementById("surv-save-btn")?.addEventListener("click", () => {
    const s = UI[currentLang] || UI.fr;
    draftPatient.updatedAt = new Date().toISOString();
    const idx = patients.findIndex((p) => p.id === draftPatient.id);
    if (idx >= 0) {
      patients[idx] = { ...draftPatient };
    } else {
      patients.unshift({ ...draftPatient });
    }
    savePatients(patients);
    survFeedback = s.surv_saved_msg;
    renderApp();
  });

  document.getElementById("surv-copy-btn")?.addEventListener("click", async () => {
    const s = UI[currentLang] || UI.fr;
    const text = buildSurveillanceSummaryText(draftPatient);
    let copied = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (_) {}

    if (!copied) {
      try {
        const execCmd = /** @type {(cmd: string) => boolean} */ (
          Reflect.get(document, "execCommand")
        );
        if (typeof execCmd === "function") {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          copied = Boolean(execCmd.call(document, "copy"));
          ta.remove();
        }
      } catch (_) {}
    }

    survFeedback = copied ? s.surv_copied : text;
    const noteEl = document.getElementById("surv-status-note");
    if (noteEl) noteEl.textContent = survFeedback;
  });

  bindPatientListEvents();
}

function bindCalcEvents() {
  const volInput = /** @type {HTMLInputElement | null} */ (document.getElementById("vol-input"));
  const durInput = /** @type {HTMLInputElement | null} */ (document.getElementById("dur-input"));
  const timerMinInput = /** @type {HTMLInputElement | null} */ (document.getElementById("timer-min-input"));
  const timerWarnInput = /** @type {HTMLInputElement | null} */ (document.getElementById("timer-warn-input"));

  volInput?.addEventListener("input", () => {
    volValue = volInput.value;
    updateDebitReadouts();
  });

  durInput?.addEventListener("input", () => {
    durValue = durInput.value;
    if (timerMinInput) timerMinInput.value = durValue;
    updateDebitReadouts();
    persistTimerState();
  });

  document.getElementById("send-dur-timer-btn")?.addEventListener("click", () => {
    const mins = Math.max(1, Number(durValue) || 1);
    stopTimerInterval();
    timerEndAt = null;
    timerRemainingSec = mins * 60;
    timerWarned = false;
    timerDoneAlerted = false;
    timerStatusKey = "timer_ready";
    persistTimerState();
    if (timerMinInput) timerMinInput.value = String(mins);
    updateTimerUi();
  });

  ["dose-weight", "dose-mgkg", "dose-conc", "dose-direct"].forEach((id) => {
    const el = /** @type {HTMLInputElement | null} */ (document.getElementById(id));
    el?.addEventListener("input", () => {
      doseWeightVal = (/** @type {HTMLInputElement | null} */ (document.getElementById("dose-weight")))?.value || "";
      doseMgKgVal = (/** @type {HTMLInputElement | null} */ (document.getElementById("dose-mgkg")))?.value || "";
      doseConcVal = (/** @type {HTMLInputElement | null} */ (document.getElementById("dose-conc")))?.value || "";
      doseDirectVal = (/** @type {HTMLInputElement | null} */ (document.getElementById("dose-direct")))?.value || "";
      updateDoseReadouts();
    });
  });

  document.getElementById("send-vol-debit-btn")?.addEventListener("click", () => {
    const { volMl } = computeDoseResult();
    if (volMl > 0) {
      volValue = String(Number(volMl.toFixed(2)));
      currentTab = "calc";
      try { localStorage.setItem(TAB_KEY, currentTab); } catch (_) {}
      renderApp();
    }
  });

  timerMinInput?.addEventListener("input", () => {
    durValue = timerMinInput.value;
    if (durInput) durInput.value = durValue;
    updateDebitReadouts();
    persistTimerState();
  });

  timerWarnInput?.addEventListener("input", () => {
    timerWarnMinVal = timerWarnInput.value;
    persistTimerState();
  });

  document.getElementById("timer-toggle-btn")?.addEventListener("click", async () => {
    await requestNotificationPermissionIfNeeded();

    if (timerIntervalId !== null) {
      if (timerEndAt) {
        timerRemainingSec = Math.max(0, Math.round((timerEndAt - Date.now()) / 1000));
      }
      timerEndAt = null;
      stopTimerInterval();
      timerStatusKey = "timer_paused";
      persistTimerState();
      updateTimerUi();
      return;
    }

    const mins = Math.max(1, Number(timerMinInput?.value || durValue) || 1);
    const secToRun = timerRemainingSec > 0 && timerStatusKey === "timer_paused" ? timerRemainingSec : mins * 60;
    timerRemainingSec = secToRun;
    timerEndAt = Date.now() + secToRun * 1000;
    timerWarned = false;
    timerDoneAlerted = false;
    timerStatusKey = "timer_running";
    persistTimerState();
    startTimerTicking();
    updateTimerUi();
  });

  document.getElementById("timer-reset-btn")?.addEventListener("click", () => {
    stopTimerInterval();
    timerEndAt = null;
    timerRemainingSec = 0;
    timerWarned = false;
    timerDoneAlerted = false;
    timerStatusKey = "timer_ready";
    persistTimerState();
    updateTimerUi();
  });
}

function bindGlobalEvents() {
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = /** @type {HTMLElement} */ (btn).dataset.lang || "fr";
      applyLang(lang);
      renderApp();
    });
  });

  document.querySelectorAll(".bottom-nav button[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rawTab = /** @type {TabKey} */ (/** @type {HTMLElement} */ (btn).dataset.tab || "protocols");
      currentTab = VALID_TABS.includes(rawTab) ? rawTab : "protocols";
      try { localStorage.setItem(TAB_KEY, currentTab); } catch (_) {}
      renderApp();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && timerEndAt && timerStatusKey === "timer_running") {
      timerRemainingSec = Math.max(0, Math.round((timerEndAt - Date.now()) / 1000));
      updateTimerUi();
    }
  });
}

async function init() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
  applyLang(currentLang);
  bindInstallPrompt();
  bindGlobalEvents();
  loadTimerState();

  if (window.AIT_I18N && typeof window.AIT_I18N.loadDictionary === "function") {
    try {
      const dict = await window.AIT_I18N.loadDictionary();
      if (dict && typeof dict === "object") {
        Object.assign(UI, dict);
        applyLang(currentLang);
      }
    } catch (_) {}
  }

  const standalone = isStandaloneMode();
  if (standalone) {
    await loadData();
  }
  renderApp();

  if (standalone && timerEndAt && timerStatusKey === "timer_running") {
    startTimerTicking();
  }

  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./sw.js");
    } catch (_) {}
  }
}

window.addEventListener("error", (event) => {
  const host = view || document.body;
  const s = UI[currentLang] || UI.fr;
  host.innerHTML = `
    <section class="card alert-rcp">
      <h2>${s.err_title}</h2>
      <p style="margin:0 0 10px;">${event.message || "Error"}</p>
      <button type="button" class="surv-btn surv-btn-primary" onclick="location.reload()">${s.err_reload}</button>
    </section>
  `;
});

init();
