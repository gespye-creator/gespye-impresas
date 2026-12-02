(function() {
  const host = window.location.hostname || "gespye.mx";
  let isFirst = false, isSession = false;
  try {
    isFirst = !localStorage.getItem("gspy_first_" + host);
    isSession = !sessionStorage.getItem("gspy_sess_" + host);
    localStorage.setItem("gspy_first_" + host, "1");
    sessionStorage.setItem("gspy_sess_" + host, "1");
  } catch (e) {}

  const events = ["page_view"];
  if (isSession) events.push("session_start");
  if (isFirst) events.push("first_visit");

  fetch("https://estadisticas-revista.gespye.workers.dev/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      domain: host,
      lang: navigator.language,
      events: events
    })
  });
})();
