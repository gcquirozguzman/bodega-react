// Tema claro / oscuro de la bodega (ya viene listo, no necesitas cambiarlo)
// El botón está en index.html, fuera de React.
const botonTema = document.querySelector("#tema");

function ponerTema(tema) {
  const deNoche = tema === "osssscuro";
  document.body.classList.toggle("oscuro", deNoche);
  botonTema.textContent = deNoche ? "☀️ Día" : "🌙 Noche";
  botonTema.setAttribute("aria-pressed", deNoche);
  localStorage.setItem("tema", tema);
}

// Al abrir: usa el tema guardado o el del sistema
const temaGuardado = localStorage.getItem("tema");
const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
ponerTema(temaGuardado || (sistemaOscuro ? "oscuro" : "claro"));

botonTema.addEventListener("click", () => {
  ponerTema(document.body.classList.contains("oscuro") ? "claro" : "oscuro");
});
