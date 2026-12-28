const STORAGE_KEY = "ait_lang";

/** @type {Record<string, any> | null} */
let dictionary = null;

/** @type {Record<string, any>} */
const FALLBACK_DICT = {
  fr: {
    app_name: "Assistant Infirmier Terrain",
    tab_protocols: "Protocoles",
    tab_garde: "Garde & Relève",
    tab_homecare: "Soins à domicile",
    search: "Rechercher un protocole...",
    calc_title: "Débit de perfusion",
    volume: "Volume (ml)",
    duration: "Durée (min)",
    macro: "20. Macro (gouttes/min)",
    micro: "60. Micro (ml/h)",
    urgencies: "Urgences",
    rcp_title: "RCP",
    rcp_desc: "Arrêt cardio-respiratoire : compressions immédiates",
    hypo_title: "Hypoglycémie",
    hypo_desc: "< 0,70 g/L sévère si trouble de conscience",
    protocols_title: "Protocoles",
    items: {
      protocols: [
        "Perfusions & Surveillance IV",
        "Prise des constantes vitales",
        "Gestion de la douleur aiguë"
      ],
      garde: [],
      homecare: [
        "Pansement simple & complexe",
        "Injection SC / IM à domicile",
        "Éducation thérapeutique famille"
      ]
    }
  },
  ar: {
    app_name: "مساعد الممرض الميداني",
    tab_protocols: "البروتوكولات",
    tab_garde: "الحراسة والتسليم",
    tab_homecare: "العلاجات المنزلية",
    search: "ابحث عن بروتوكول ....",
    calc_title: "حساب صبيب السيروم",
    volume: "الحجم (ml)",
    duration: "المدة (min)",
    macro: "Macro 20 (قطرة / دقيقة)",
    micro: "Micro 60 (ml/h)",
    urgencies: "المستعجلات",
    rcp_title: "الإنعاش القلبي الرئوي",
    rcp_desc: "توقف القلب والتنفس: ابدأ الضغطات فوراً",
    hypo_title: "نقص السكر في الدم",
    hypo_desc: "أقل من 0,70 g/L · خطير عند اضطراب الوعي",
    protocols_title: "البروتوكولات",
    items: {
      protocols: [
        "مراقبة السيروم والقسطرة الوريدية",
        "قياس الثوابت الحيوية",
        "تدبير الألم الحاد"
      ],
      garde: [],
      homecare: [
        "تغيير الضمادات المنزلية",
        "الحقن العضلي وتحت الجلد",
        "توجيه الأسرة والعناية المستمرة"
      ]
    }
  },
  en: {
    app_name: "Field Nurse Assistant",
    tab_protocols: "Protocols",
    tab_garde: "Handover",
    tab_homecare: "Home Care",
    search: "Search a protocol...",
    calc_title: "Infusion Rate",
    volume: "Volume (ml)",
    duration: "Duration (min)",
    macro: "20. Macro (drops/min)",
    micro: "60. Micro (ml/h)",
    urgencies: "Emergencies",
    rcp_title: "CPR",
    rcp_desc: "Cardiorespiratory arrest: immediate compressions",
    hypo_title: "Hypoglycemia",
    hypo_desc: "< 0.70 g/L severe if altered consciousness",
    protocols_title: "Protocols",
    items: {
      protocols: [
        "IV infusions & monitoring",
        "Vital signs assessment",
        "Acute pain management"
      ],
      garde: [],
      homecare: [
        "Simple & complex dressings",
        "SC / IM home injections",
        "Family care guidance"
      ]
    }
  }
};

/**
 * @param {string[]} [urls]
 * @returns {Promise<Record<string, any>>}
 */
export async function loadDictionary(urls = ["./i18n.json", "../i18n.json"]) {
  if (dictionary) return dictionary;

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && typeof data === "object" && data.fr) {
        dictionary = data;
        return dictionary;
      }
    } catch (_) {
      // جرّب المسار التالي
    }
  }

  dictionary = FALLBACK_DICT;
  return dictionary;
}

/**
 * @returns {"fr" | "ar" | "en"}
 */
export function getSavedLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "fr" || saved === "ar" || saved === "en" ? saved : "fr";
}

/**
 * @param {"fr" | "ar" | "en" | string} lang
 * @param {Record<string, any> | null} [dict]
 * @returns {Record<string, any>}
 */
export function applyLanguage(lang, dict = dictionary) {
  const safeDict = dict && typeof dict === "object" && dict.fr ? dict : FALLBACK_DICT;
  const normalizedLang = String(lang || "fr");
  const safeLang = safeDict[normalizedLang] ? normalizedLang : "fr";
  const strings = safeDict[safeLang] || safeDict.fr || {};

  localStorage.setItem(STORAGE_KEY, safeLang);
  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const htmlEl = /** @type {HTMLElement} */ (el);
    const key = htmlEl.dataset.i18n;
    if (key && typeof strings[key] === "string") {
      htmlEl.textContent = strings[key];
    }
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const htmlBtn = /** @type {HTMLElement} */ (btn);
    htmlBtn.classList.toggle("active", htmlBtn.dataset.lang === safeLang);
  });

  return strings;
}
