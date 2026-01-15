function analizar() {
  const servicio = Number(document.getElementById("servicio").value);
  const puntualidad = Number(document.getElementById("puntualidad").value);
  const nps = Number(document.getElementById("nps").value);
  const quejas = Number(document.getElementById("quejas").value);

  let riesgo = 0;
  let razones = [];

  if (servicio < 85) { riesgo++; razones.push("Nivel de servicio bajo"); }
  if (puntualidad < 85) { riesgo++; razones.push("Baja puntualidad"); }
  if (nps < 0) { riesgo++; razones.push("NPS negativo"); }
  if (quejas >= 2) { riesgo++; razones.push("Múltiples quejas abiertas"); }

  let clasificacion = "";
  let accion = "";
  let clase = "";

  if (riesgo >= 3) {
    clasificacion = "🔴 Riesgo ALTO";
    accion = "Visita prioritaria y plan correctivo inmediato";
    clase = "alto";
  } else if (riesgo == 2) {
    clasificacion = "🟡 Riesgo MEDIO";
    accion = "Llamada preventiva y revisión de servicio";
    clase = "medio";
  } else {
    clasificacion = "🟢 Riesgo BAJO";
    accion = "Seguimiento regular";
    clase = "bajo";
  }

  const resultado = document.getElementById("resultado");
  resultado.className = "resultado " + clase;

  document.getElementById("riesgoTexto").innerText = clasificacion;
  document.getElementById("diagnostico").innerText =
    "Diagnóstico: " + razones.join(", ");
  document.getElementById("accion").innerText = accion;

  resultado.classList.remove("oculto");
}