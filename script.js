/* ==========================================================
   Momento de Sanar · script
   ----------------------------------------------------------
   CAMBIA AQUÍ los datos de contacto. Todos los botones de la
   página toman sus enlaces de este bloque.
   ========================================================== */
const CONFIG = {
  // Número con indicativo de país, sin +, espacios ni guiones.
  // No se muestra en la página: solo se usa dentro del enlace.
  whatsapp: "573205698416",
  // Usuario de WhatsApp que se muestra en la página (opcional).
  // Si queda vacío "  usuarioWhatsapp: "@_momentodesanar_",", se muestra "Agenda tu cita".
  usuarioWhatsapp: "@_momentodesanar_",",
  // Mensaje que aparece escrito cuando la persona abre WhatsApp.
  mensajeWhatsapp: "Hola Sonia, me gustaría empezar mi proceso psicológico contigo.",
  // Pega aquí los enlaces completos de sus perfiles.
  instagram: "https://www.instagram.com/_momentodesanar",
  tiktok: "https://www.tiktok.com/@momento_de_sanar_psicolo",
  // Usuario que se muestra debajo de cada red (opcional).
  usuarioInstagram: "@_momentodesanar",
  usuarioTiktok: "@momento_de_sanar_psicolo",
  // Formulario de consentimiento informado (Jotform).
  consentimiento: "https://form.jotform.com/263467486527673",
  mapa: "https://www.google.com/maps/search/?api=1&query=Bel%C3%A9n+Las+Playas%2C+Medell%C3%ADn"
};

/* Áreas de atención (salen como etiquetas en Servicios) */
const AREAS = [
  "Psicoterapia infantil",
  "Adolescentes",
  "Adultos",
  "Terapia de pareja",
  "Acompañamiento materno",
  "Sexualidad y diversidad de género",
  "Orientación vocacional",
  "Intervención en crisis",
  "Escuela de padres y orientación familiar"
];

/* Pasos para empezar el proceso */
const PASOS = [
  ["Escríbeme por WhatsApp", "Cuéntame en pocas palabras qué te trae y si prefieres sesiones virtuales o presenciales."],
  ["Recibe el consentimiento informado", "Es un documento que explica cómo funciona la terapia y cómo cuido tu confidencialidad. Lo lees con calma y lo firmas. Si tu cita es virtual, puedes firmarlo en línea aquí abajo."],
  ["Comparte tu historia clínica", "Si ya estuviste en terapia o tienes informes previos, me los envías. Si es tu primera vez, no necesitas nada más."],
  ["Agendamos tu primera sesión", "Acordamos juntos el día, la hora y la modalidad, y empezamos tu proceso."]
];

/* Trayectoria: [lugar, cargo, año inicio, año fin (null = hoy)] */
const TRAYECTORIA = [
  ["Consultorio privado, Belén Las Playas", "Psicóloga clínica", 2020, null],
  ["Centro Médico Parroquia La Resurrección", "Terapeuta, coordinadora del Grupo de Parejas", 2006, 2022],
  ["Casa de Oración Tierra Nueva, Minuto de Dios", "Psicóloga voluntaria", 2013, 2015],
  ["Jardín Educativo Botero", "Psicóloga, escuela de padres", 2006, 2011],
  ["Unión de Ciudadanas de Colombia", "Terapeuta y selección de personal", 2004, 2006],
  ["Multiempleos Ltda., Bucaramanga", "Psicóloga organizacional", 2003, 2004]
];

{
  const $ = (s) => document.querySelectorAll(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Enlaces
  const links = {
    whatsapp: "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.mensajeWhatsapp),
    instagram: CONFIG.instagram,
    tiktok: CONFIG.tiktok,
    mapa: CONFIG.mapa,
    consentimiento: CONFIG.consentimiento
  };
  $("[data-link]").forEach((a) => {
    a.href = links[a.dataset.link];
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Texto bajo cada red
  const shown = {
    "whatsapp-text": CONFIG.usuarioWhatsapp || "Agenda tu cita",
    "instagram-text": CONFIG.usuarioInstagram || "Sígueme",
    "tiktok-text": CONFIG.usuarioTiktok || "Sígueme"
  };
  $("[data-show]").forEach((el) => { el.textContent = shown[el.dataset.show]; });

  // Listas
  document.getElementById("areas").innerHTML = AREAS.map((a) => `<li>${esc(a)}</li>`).join("");
  document.getElementById("steps").innerHTML = PASOS.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("");

  // Línea de tiempo
  const hoy = new Date().getFullYear();
  const ini = 2003, total = hoy + 1 - ini;
  document.getElementById("timeline").innerHTML = TRAYECTORIA.map(([lugar, cargo, a, b]) => {
    const fin = b ?? hoy + 1;
    const left = ((a - ini) / total) * 100;
    const width = ((fin - a) / total) * 100;
    const años = b ? `${a} – ${b}` : `${a} – hoy`;
    return `<div class="tl-row">
      <div class="tl-label"><strong>${esc(lugar)}</strong> · ${esc(cargo)} · ${esc(años)}</div>
      <div class="tl-track"><div class="tl-bar${b ? "" : " now"}" style="left:${left}%;width:${width}%"></div></div>
    </div>`;
  }).join("");

  // Menú en celular
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("year").textContent = hoy;
}
