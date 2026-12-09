(function() {
  const TRACK_URL = "https://estadisticas-revista.gespye.workers.dev/track";
  const host = window.location.hostname || "gespye.mx";

  function enviarEventos(listaEventos) {
    fetch(TRACK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        domain: host,
        lang: navigator.language,
        events: listaEventos
      })
    }).catch(() => {});
  }

  // 1. Eventos al entrar (Unificado en Visitas + Nuevos Visitantes)
  let isFirst = false;
  try {
    isFirst = !localStorage.getItem("gspy_first_" + host);
    localStorage.setItem("gspy_first_" + host, "1");
  } catch (e) {}

  const events = ["session_start"];
  if (isFirst) events.push("first_visit");
  enviarEventos(events);

  // 2. Detectar Descargas (PDF, DOCX, ZIP, etc. o enlaces con atributo download)
  document.addEventListener("click", function(e) {
    const enlace = e.target.closest("a");
    if (!enlace || !enlace.href) return;

    const url = enlace.href.toLowerCase();
    const esDescarga = enlace.hasAttribute("download") || 
                       /\.(pdf|docx?|xlsx?|pptx?|zip|rar|epub)(\?|#|$)/i.test(url);

    if (esDescarga) {
      enviarEventos(["file_download"]);
    }
  });

  // 3. Detectar Artículos Compartidos (Clic en botones o enlaces)
  document.addEventListener("click", function(e) {
    const btnShare = e.target.closest(".btn-compartir, [data-share]");
    if (btnShare) {
      enviarEventos(["share"]);
    }
  });

  // 4. Detectar cuando copian el enlace o cita dentro de la página
  document.addEventListener("copy", function() {
    const textoCopiado = window.getSelection().toString();
    if (textoCopiado.includes("gespye.mx") || textoCopiado.length > 60) {
      enviarEventos(["share"]);
    }
  });
})();
