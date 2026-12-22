const DATA_URL = "https://raw.githubusercontent.com/hfhoyos/lab/main/data.json";

async function cargarDesdeGithub() {
  const titulo = document.getElementById("titulo");
  const mensaje = document.getElementById("mensaje");
  const version = document.getElementById("version");
  const repoLink = document.getElementById("repo-link");

  try {
    const res = await fetch(DATA_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    titulo.textContent = data.proyecto || "Sin título";
    mensaje.textContent = data.mensaje || "Sin mensaje";
    version.textContent = "Versión en repo: " + (data.version || "N/A");
    if (data.repoUrl) {
      repoLink.href = data.repoUrl;
    }
  } catch (err) {
    titulo.textContent = "Modo respaldo (sin conexión al repo)";
    mensaje.textContent = "No se pudo leer data.json: " + err.message;
    version.textContent = "Verifica que data.json ya esté guardado (commit) en hfhoyos/lab rama main.";
  }
}

cargarDesdeGithub();
