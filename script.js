// PERSONALIZA ESTOS DATOS cuando tengas la información definitiva.
const EVENT_DATE = new Date("2027-01-03T18:00:00-06:00"); // Cambia 18:00 por la hora real.
const MAPS_URL = ""; // Pega aquí el enlace de Google Maps del Club de Leones correcto.
const RSVP_URL = ""; // Pega aquí el enlace de tu formulario de confirmación.
const MUSIC_FILE = ""; // Opcional: nombre de un archivo MP3 que subas al repositorio, por ejemplo "musica.mp3".

const $ = (id) => document.getElementById(id);
function updateCountdown() {
  const diff = EVENT_DATE.getTime() - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  $("days").textContent = String(days).padStart(2,"0");
  $("hours").textContent = String(hours).padStart(2,"0");
  $("minutes").textContent = String(minutes).padStart(2,"0");
  $("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

if (MAPS_URL) {
  $("mapsLink").href = MAPS_URL;
  $("mapsNote").textContent = "Abre la ubicación en Google Maps.";
} else {
  $("mapsLink").hidden = true;
}
if (RSVP_URL) {
  $("rsvpLink").href = RSVP_URL;
  $("rsvpNote").textContent = "Confirma tu asistencia en el formulario.";
} else {
  $("rsvpLink").hidden = true;
}
const audio = $("bgMusic");
const musicButton = $("musicToggle");
if (MUSIC_FILE) audio.src = MUSIC_FILE;
else musicButton.hidden = true;
musicButton.addEventListener("click", async () => {
  try {
    if (audio.paused) { await audio.play(); $("musicText").textContent = "Pausar"; }
    else { audio.pause(); $("musicText").textContent = "Música"; }
  } catch (e) { $("musicText").textContent = "No disponible"; }
});
