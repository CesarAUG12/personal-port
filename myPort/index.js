document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 800,
    once: true,
  });

  // Initialize Lucide Icons
  lucide.createIcons();

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;
  const iconLight = document.getElementById("icon-light"); // Sol
  const iconDark = document.getElementById("icon-dark"); // Lua

  // Function to apply theme and update icons
  function applyTheme(theme) {
    if (theme === "dark") {
      htmlElement.classList.add("dark");
      iconLight.classList.remove("hidden");
      iconDark.classList.add("hidden");
    } else {
      htmlElement.classList.remove("dark");
      iconLight.classList.add("hidden");
      iconDark.classList.remove("hidden");
    }

    lucide.createIcons(); // Atualiza os ícones se necessário
  }

  // Verifica tema salvo ou preferência do sistema
  let currentTheme = localStorage.getItem("theme");
  if (!currentTheme) {
    currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  applyTheme(currentTheme);

  // Alterna tema ao clicar
  themeToggle.addEventListener("click", () => {
    const newTheme = htmlElement.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  });

  // Language Toggle
  const languageToggle = document.getElementById("language-toggle");
  const currentLangText = document.getElementById("current-lang-text");
  let currentLanguage = localStorage.getItem("language") || "pt";
  const typedSubtitleElement = document.getElementById("typed-subtitle");
  let typingInterval;

  const subtitleTexts = {
    pt: typedSubtitleElement.getAttribute("data-lang-pt"),
    en: typedSubtitleElement.getAttribute("data-lang-en"),
  };

  function typeEffect(element, text, speed = 100) {
    clearInterval(typingInterval);
    let charIndex = 0;
    element.innerHTML = "";

    function type() {
      if (charIndex < text.length) {
        element.innerHTML =
          text.substring(0, charIndex + 1) +
          '<span class="blinking-cursor">|</span>';
        charIndex++;
        typingInterval = setTimeout(type, speed);
      } else {
        element.innerHTML = text;
      }
    }
    type();
  }

  function updateTexts(lang) {
    document.querySelectorAll("[data-lang-pt]").forEach((el) => {
      if (el.id === "typed-subtitle") return;

      const translationKey = lang === "pt" ? "langPt" : "langEn";
      if (el.dataset[translationKey]) {
        el.innerText = el.dataset[translationKey];
        if (el.tagName === "TITLE") document.title = el.dataset[translationKey];
      }
    });

    currentLangText.innerText = lang.toUpperCase();
    htmlElement.lang = lang === "pt" ? "pt-BR" : "en";

    typeEffect(
      typedSubtitleElement,
      lang === "pt" ? subtitleTexts.pt : subtitleTexts.en
    );

    const themeTooltipBasePt = "Mudar Tema";
    const themeTooltipBaseEn = "Change Theme";
    themeToggle.setAttribute(
      "data-tooltip",
      lang === "pt" ? themeTooltipBasePt : themeTooltipBaseEn
    );

    const langTooltipBasePt = "Mudar Idioma (EN)";
    const langTooltipBaseEn = "Change Language (PT)";
    languageToggle.setAttribute(
      "data-tooltip",
      lang === "pt" ? langTooltipBasePt : langTooltipBaseEn
    );
  }

  languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "pt" ? "en" : "pt";
    localStorage.setItem("language", currentLanguage);
    updateTexts(currentLanguage);
  });

  // Set current year in footer
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Mobile Menu
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinksMobile = mobileMenu.querySelectorAll("a");

  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    const icon = mobileMenuButton.querySelector("i");
    icon.setAttribute(
      "data-lucide",
      mobileMenu.classList.contains("hidden") ? "menu" : "x"
    );
    lucide.createIcons();
  });

  navLinksMobile.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenuButton.querySelector("i").setAttribute("data-lucide", "menu");
      lucide.createIcons();
    });
  });

  document.querySelectorAll('header a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetElement = document.querySelector(this.getAttribute("href"));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  updateTexts(currentLanguage);
});

function enviarMensagem(e) {
  e.preventDefault();

  const mensagem = document.getElementById("msg").value;
  const numeroWhatsApp = "5511959227297";
  const texto = `${mensagem}`;
  const textoFormatado = encodeURIComponent(texto);

  const url = `https://wa.me/${numeroWhatsApp}?text=${textoFormatado}`;
  console.log(url);

  window.open(url, "_blank");
}
