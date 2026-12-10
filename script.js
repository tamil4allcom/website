const supportedLanguages = ["en", "ta"];
const savedLanguage = localStorage.getItem("tamil4all-language");
const initialLanguage = supportedLanguages.includes(savedLanguage) ? savedLanguage : "en";
const languageSelect = document.getElementById("language-select");
const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

const resources = {};
Object.entries(window.TAMIL4ALL_LOCALES || {}).forEach(([language, translations]) => {
  resources[language] = { translation: translations };
});

const applyLanguage = (language) => {
  document.documentElement.lang = language === "ta" ? "ta" : "en";
  document.documentElement.dir = "ltr";
  localStorage.setItem("tamil4all-language", language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = i18next.t(element.dataset.i18n);
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = i18next.t(element.dataset.i18nHtml);
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", i18next.t(element.dataset.i18nAria));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", i18next.t(element.dataset.i18nAlt));
  });

  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", i18next.t(element.dataset.i18nContent));
  });

  document.title = i18next.t("meta.title");
  languageSelect?.setAttribute("aria-label", i18next.t("language.select"));
  if (menuButton) {
    const menuLabel = mainNav?.classList.contains("open") ? "menu.close" : "menu.open";
    menuButton.setAttribute("aria-label", i18next.t(menuLabel));
  }
};

i18next.init({
  lng: initialLanguage,
  fallbackLng: "en",
  resources,
  interpolation: { escapeValue: false }
}).then(() => {
  if (languageSelect) languageSelect.value = initialLanguage;
  applyLanguage(initialLanguage);
});

languageSelect?.addEventListener("change", (event) => {
  const language = supportedLanguages.includes(event.target.value) ? event.target.value : "en";
  i18next.changeLanguage(language).then(() => applyLanguage(language));
});

menuButton?.addEventListener("click", () => {
  const isOpen = mainNav?.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", i18next.t(isOpen ? "menu.close" : "menu.open"));
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", i18next.t("menu.open"));
  });
});

const sayInTamil = (phrase) => {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(phrase);
  utterance.lang = "ta-IN";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
};

document.querySelectorAll("[data-say]").forEach((button) => {
  button.addEventListener("click", () => sayInTamil(button.dataset.say));
});

const storyGrid = document.querySelector(".story-grid");
const storyCards = [...document.querySelectorAll(".story-card")];
let storyOffset = 0;

document.querySelectorAll("[data-story-direction]").forEach((button) => {
  button.addEventListener("click", () => {
    if (window.innerWidth > 720 || storyCards.length < 2) return;
    storyOffset = Math.max(0, Math.min(storyCards.length - 1,
      storyOffset + Number(button.dataset.storyDirection)));
    storyCards[storyOffset]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  });
});
