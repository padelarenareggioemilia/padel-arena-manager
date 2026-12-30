const TYPES = {
  classic: {label:"Torneo tradizionale",formats:["Gironi","Eliminazione diretta","Gironi + tabellone","Gold / Silver"]},
  rodeo: {label:"Rodeo",formats:["Turni a rotazione","Rodeo a gettoni","Rodeo a tempo","Rodeo personalizzato"]},
  americano: {label:"Americano / Mexicano",formats:["Americano","Mexicano","Individuale a rotazione","Coppie variabili"]},
  pairs: {label:"Torneo a coppie",formats:["Coppie fisse","Coppie sorteggiate","Doppio tabellone"]},
  league: {label:"Campionato",formats:["Girone all'italiana","Andata e ritorno","Più gironi + finali","Squadre / circoli"]},
  custom: {label:"Evento personalizzato",formats:["Formula libera"]}
};

const $ = (id) => document.getElementById(id);
const form = $("tournament-form");
const type = $("t-type");
const format = $("t-format");
const list = $("tournament-list");
const STORAGE_KEY = "pam_v8_rebuild_tournaments";

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function persist(items) { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
function updateFormats() {
  const options = TYPES[type.value].formats;
  format.innerHTML = options.map(x => `<option>${x}</option>`).join("");
  $("t-format-help").textContent = type.value === "custom"
    ? "La formula potrà essere definita nelle impostazioni avanzate."
    : "La formula scelta guiderà la generazione del calendario.";
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function render() {
  const items = load();
  list.innerHTML = items.length ? items.map(t => `<article class="saved-tournament">
    <div><strong>${esc(t.name)}</strong><small>${esc(t.typeLabel)} · ${esc(t.format)}</small></div>
    <span>${esc(t.category)} · ${esc(t.mode)}</span>
    <button type="button" data-delete="${esc(t.id)}" class="danger">Elimina bozza</button>
  </article>`).join("") : '<p class="empty">Nessuna bozza creata su questo dispositivo.</p>';
}
type.addEventListener("change", updateFormats);
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = {
    id: crypto.randomUUID(),
    name: $("t-name").value.trim(),
    type: type.value,
    typeLabel: TYPES[type.value].label,
    format: format.value,
    category: $("t-category").value,
    mode: $("t-mode").value,
    gender: $("t-gender").value,
    startDate: $("t-start").value,
    endDate: $("t-end").value,
    courts: Number($("t-courts").value || 1),
    notes: $("t-notes").value.trim(),
    status: "draft",
    createdAt: new Date().toISOString()
  };
  if (!data.name) return;
  const items = load();
  items.unshift(data);
  persist(items);
  form.reset();
  updateFormats();
  render();
  $("create-feedback").textContent = "Bozza salvata su questo dispositivo. Non è ancora stata inviata al database.";
});
list.addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  persist(load().filter(t => t.id !== button.dataset.delete));
  render();
});
updateFormats();
render();
