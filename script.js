(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const lang = document.querySelector('.lang-toggle');
  if (lang) lang.addEventListener('click', () => {
    const english = document.documentElement.lang !== 'en';
    document.documentElement.lang = english ? 'en' : 'es';
    lang.textContent = english ? 'ES' : 'EN';
    const translations = {
      es: { 'Inicio':'Home','MM Studio':'MM Studio','Prusiaglad':'Prusiaglad','El estudio':'The studio','Contacto ↗':'Contact ↗','ESTUDIO CREATIVO INDEPENDIENTE':'INDEPENDENT CREATIVE STUDIO','Las ideas no se quedan quietas':'Ideas don’t stand still','. Se animan.':'. They come to life.','Creamos mundos, contamos historias y desarrollamos herramientas para dar vida a la imaginación.':'We create worlds, tell stories and build tools that bring imagination to life.','Explorar nuestros mundos':'Explore our worlds','Conocer MM Studio':'Discover MM Studio','QUÉ HACEMOS':'WHAT WE DO','Un estudio.':'One studio.','Muchas posibilidades.':'Endless possibilities.','NUESTROS PROYECTOS':'OUR PROJECTS','Conoce nuestro universo':'Explore our universe','HERRAMIENTA CREATIVA':'CREATIVE TOOL','SERIE ANIMADA':'ANIMATED SERIES','Un espacio para crear, editar y dar vida a episodios animados.':'A space to create, edit and bring animated episodes to life.','Personajes, sátira y situaciones absurdas en un mundo propio.':'Characters, satire and absurd situations in an original world.','NUESTRA FILOSOFÍA':'OUR PHILOSOPHY','La imaginación es el punto de partida.':'Imagination is where it begins.','Crear es darle movimiento.':'Creation gives it motion.','¿Tienes una idea':'Have an idea','en movimiento?':'in motion?','Hablemos':'Let’s talk','Sobre nosotros':'About us','Contacto':'Contact'
    };
    const dict = english ? translations.es : Object.fromEntries(Object.entries(translations.es).map(([a,b])=>[b,a]));
    document.querySelectorAll('body *').forEach(el => {
      if (el.children.length === 0 && el.textContent.trim() && dict[el.textContent.trim()]) el.textContent = dict[el.textContent.trim()];
    });
  });
})();