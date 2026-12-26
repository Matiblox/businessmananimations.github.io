const translations = {
  es: {
    navHome:"Inicio",navStudio:"MM Studio",navPrusiaglad:"Prusiaglad",navAbout:"Nosotros",navContact:"Contacto",
    heroEyebrow:"ESTUDIO CREATIVO INDEPENDIENTE",heroLine1:"Create.",heroLine2:"Animate. Inspire.",
    heroCopy:"Convertimos ideas en historias, personajes y experiencias animadas.",heroPrimary:"Descubrir MM Studio",heroSecondary:"Explorar Prusiaglad",
    heroNote:"Ideas grandes. Historias extraordinarias.",scroll:"DESLIZA PARA EXPLORAR",
    introKicker:"UN UNIVERSO DE IDEAS",introTitle:"La creatividad no tiene<br><em>límites.</em>",
    introCopy:"En Businessman Animations desarrollamos proyectos que combinan imaginación, tecnología y narración. Creamos herramientas para animar y mundos para descubrir.",
    productsKicker:"NUESTRO TRABAJO",productsTitle:"Dos formas de crear.",productsCopy:"Software creativo y un universo animado, unidos por la misma imaginación.",
    studioCopy:"Tu espacio creativo para construir personajes, dirigir escenas y dar vida a tus propias animaciones.",
    tagAnimation:"Animación",tagCharacters:"Personajes",tagDirection:"Dirección",learnMore:"Conocer más",
    prusiagladCopy:"Un mundo de personajes, situaciones inesperadas y comedia animada. Aquí, hasta las ideas más absurdas pueden cambiarlo todo.",
    tagStories:"Historias",tagComedy:"Comedia",discover:"Descubrir el universo",
    manifestoKicker:"NUESTRA FILOSOFÍA",manifestoTitle:"Cada gran historia<br>comienza con una idea.",
    manifestoCopy:"Imaginamos, experimentamos y creamos. Ese es el espíritu detrás de cada proyecto de Businessman Animations.",
    contactKicker:"SIGAMOS CREANDO",contactTitle:"¿Tienes una idea<br>en mente?",contactCopy:"Este es el comienzo. Pronto encontrarás aquí nuestras novedades y formas de contacto.",
    backTop:"Volver al inicio ↑",rights:"Todos los derechos reservados.",top:"VOLVER ARRIBA ↑"
  },
  en: {
    navHome:"Home",navStudio:"MM Studio",navPrusiaglad:"Prusiaglad",navAbout:"About",navContact:"Contact",
    heroEyebrow:"INDEPENDENT CREATIVE STUDIO",heroLine1:"Create.",heroLine2:"Animate. Inspire.",
    heroCopy:"We turn ideas into stories, characters, and animated experiences.",heroPrimary:"Discover MM Studio",heroSecondary:"Explore Prusiaglad",
    heroNote:"Big ideas. Extraordinary stories.",scroll:"SCROLL TO EXPLORE",
    introKicker:"A UNIVERSE OF IDEAS",introTitle:"Creativity has<br><em>no limits.</em>",
    introCopy:"At Businessman Animations, we develop projects that bring imagination, technology, and storytelling together. We create tools for animation and worlds to explore.",
    productsKicker:"OUR WORK",productsTitle:"Two ways to create.",productsCopy:"Creative software and an animated universe, connected by the same imagination.",
    studioCopy:"Your creative space to build characters, direct scenes, and bring your own animations to life.",
    tagAnimation:"Animation",tagCharacters:"Characters",tagDirection:"Direction",learnMore:"Learn more",
    prusiagladCopy:"A world of characters, unexpected situations, and animated comedy. Here, even the most absurd ideas can change everything.",
    tagStories:"Stories",tagComedy:"Comedy",discover:"Discover the universe",
    manifestoKicker:"OUR PHILOSOPHY",manifestoTitle:"Every great story<br>starts with an idea.",
    manifestoCopy:"We imagine, experiment, and create. That's the spirit behind every Businessman Animations project.",
    contactKicker:"LET'S KEEP CREATING",contactTitle:"Have an idea<br>in mind?",contactCopy:"This is just the beginning. Check back for our latest news and contact information.",
    backTop:"Back to top ↑",rights:"All rights reserved.",top:"BACK TO TOP ↑"
  }
};
let currentLanguage = "es";
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  languageToggle.textContent = language === "es" ? "EN" : "ES";
  languageToggle.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "es" ? "en" : "es"));
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
