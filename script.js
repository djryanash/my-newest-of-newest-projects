// THE MIDNIGHT GOOSE — client-side shenanigans only. No servers were honked at.

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- Sightings report (front-end only) ---------------- */
const form = document.getElementById("sighting-form");
const reply = document.getElementById("form-reply");
const dossierNote = document.getElementById("dossier-note");

const HONKS = [
  "REPORT TRANSMITTED. The Goose has been notified of your awareness of the Goose.",
  "EVIDENCE LOGGED IN DRAWER. The drawer honked quietly. That's normal.",
  "CLASSIFIED FILE #G-" + Math.floor(Math.random() * 9000 + 1000) + " OPENED. Do not tell the duck.",
  "SIGHTING ACCEPTED. A detective duck has been dispatched to your general direction.",
  "RECEIVED. Your bread is now under surveillance.",
  "CASE FILE UPDATED. The Goose respects you slightly more now. Slightly.",
];
const CRYPTO = ["HONK", "HONK HONK", "--RED--", "BREAD?", "WADDLE", "04:58", "IT KNOWS"];

function renderDossier() {
  try {
    const reports = JSON.parse(localStorage.getItem("goose-sightings") || "[]");
    if (!reports.length) { dossierNote.textContent = ""; return; }
    const balls = reports.reduce((s, r) => s + (r.balls || 0), 0);
    dossierNote.textContent =
      `🔒 Dossier status: ${reports.length} classified report${reports.length === 1 ? "" : "s"} held in your browser.
       Aggregate missing golf balls: ${balls.toLocaleString()}.
       Decrypted excerpt: "${CRYPTO[Math.floor(Math.random() * CRYPTO.length)]}".`;
  } catch { dossierNote.textContent = ""; }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const who = form.who.value.trim();
  const story = form.story.value.trim();

  if (!who || !story) {
    reply.className = "form-reply err";
    reply.textContent = "⚠ REDACTED FIELDS. The Committee cannot act on blank testimony. Fill in alias and story.";
    return;
  }

  const report = {
    who,
    when: form.when.value || "04:58",
    dawn: form.whattimeofday.value,
    balls: Math.max(0, parseInt(form.balls.value, 10) || 0),
    story,
    vow: form.vow.checked,
    ts: new Date().toISOString(),
  };

  try {
    const reports = JSON.parse(localStorage.getItem("goose-sightings") || "[]");
    reports.push(report);
    localStorage.setItem("goose-sightings", JSON.stringify(reports));
  } catch { /* even our storage won't talk */ }

  reply.className = "form-reply ok";
  reply.textContent = HONKS[Math.floor(Math.random() * HONKS.length)];
  form.reset();
  form.when.value = "04:58";
  form.balls.value = "3";
  form.vow.checked = true;
  renderDossier();
});

renderDossier();

/* ---------------- Comic visitor counter ---------------- */
const counterEl = document.getElementById("counter");
let visits = 4; // the goose, the duck, the duck's lawyer, and one guy from Ohio

function pad(n) {
  return String(n).padStart(10, "0");
}

function tick() {
  // "Unique" visitors arrive in flocks (gaggle is the correct term; we are not gullible)
  const gaggle = Math.floor(Math.random() * 7) + 1;
  visits += gaggle;
  counterEl.textContent = pad(visits);
  schedule();
}

let timer;
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(tick, 220 + Math.random() * 500);
}

counterEl.textContent = pad(visits);
requestAnimationFrame(() => schedule());

// milestone honk
const MILESTONES = [100, 500, 1000, 5000, 10000, 100000];
const sub = document.querySelector(".counter-sub");
new MutationObserver(() => {
  const v = parseInt(counterEl.textContent, 10);
  if (MILESTONES.includes(v)) {
    sub.prepend("🎉 MILESTONE: " + v + " VISITORS — The Goose thanks the Goose. ");
  }
}).observe(counterEl, { childList: true });
