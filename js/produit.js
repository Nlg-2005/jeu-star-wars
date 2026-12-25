// PRODUIT.JS — Réglages, sons optionnels, retours visuels et aide de première partie.
// const = une boîte dont le contenu ne change pas ; let = une boîte modifiable.

const CLE_REGLAGES = "jeu-star-wars-reglages-v1";
const CLE_AIDE_VUE = "jeu-star-wars-aide-vue-v1";
const reglagesDefaut = { cinematiques: true, sons: false, animationsReduites: false };
let reglagesProduit = { ...reglagesDefaut };
try {
  const sauves = JSON.parse(localStorage.getItem(CLE_REGLAGES) || "null");
  if (sauves && typeof sauves === "object") {
    reglagesProduit = {
      cinematiques: sauves.cinematiques !== false,
      sons: sauves.sons === true,
      animationsReduites: sauves.animationsReduites === true
    };
  }
} catch (e) { /* stockage indisponible : réglages par défaut */ }

function mouvementReduitProduit() {
  return reglagesProduit.animationsReduites ||
    (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function appliquerReglagesProduit() {
  document.documentElement.dataset.cinematiques = reglagesProduit.cinematiques ? "oui" : "non";
  document.documentElement.dataset.sons = reglagesProduit.sons ? "oui" : "non";
  document.documentElement.classList.toggle("animations-reduites", mouvementReduitProduit());
}
function sauverReglagesProduit() {
  try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglagesProduit)); } catch (e) {}
  appliquerReglagesProduit();
}

// Petit message temporaire, lu aussi par les lecteurs d'écran.
function toastProduit(message, type) {
  let zone = document.querySelector(".toasts-produit");
  if (!zone) {
    zone = document.createElement("div");
    zone.className = "toasts-produit";
    zone.setAttribute("aria-live", "polite");
    zone.setAttribute("aria-atomic", "false");
    document.body.appendChild(zone);
  }
  const toast = document.createElement("div");
  toast.className = "toast-produit" + (type ? " toast-" + type : "");
  toast.textContent = message;
  zone.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("visible"));
  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), mouvementReduitProduit() ? 0 : 260);
  }, 3400);
  while (zone.children.length > 3) zone.firstElementChild.remove();
}

// Sons 100 % synthétisés : aucun fichier, rien tant que l'option est éteinte.
let contexteAudioProduit = null;
function sonProduit(type) {
  if (!reglagesProduit.sons) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!contexteAudioProduit) contexteAudioProduit = new AudioCtx();
    const ctx = contexteAudioProduit;
    if (ctx.state === "suspended") ctx.resume();
    const maintenant = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, maintenant);
    gain.connect(ctx.destination);
    const ton = (frequence, debut, duree, volume, forme) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = forme || "sine";
      osc.frequency.setValueAtTime(frequence, maintenant + debut);
      g.gain.setValueAtTime(0.0001, maintenant + debut);
      g.gain.exponentialRampToValueAtTime(volume, maintenant + debut + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, maintenant + debut + duree);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(maintenant + debut); osc.stop(maintenant + debut + duree + 0.03);
    };
    const bruit = (debut, duree, volume, frequence) => {
      const tampon = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * duree), ctx.sampleRate);
      const donnees = tampon.getChannelData(0);
      for (let i = 0; i < donnees.length; i++) donnees[i] = (Math.random() * 2 - 1) * (1 - i / donnees.length);
      const source = ctx.createBufferSource(); source.buffer = tampon;
      const filtre = ctx.createBiquadFilter(); filtre.type = "lowpass"; filtre.frequency.value = frequence;
      const g = ctx.createGain(); g.gain.value = volume;
      source.connect(filtre); filtre.connect(g); g.connect(ctx.destination);
      source.start(maintenant + debut);
    };
    if (type === "clic") ton(620, 0, 0.07, 0.035, "triangle");
    else if (type === "selection") { ton(520, 0, 0.08, 0.04, "triangle"); ton(780, 0.055, 0.1, 0.035, "triangle"); }
    else if (type === "laser") {
      const osc = ctx.createOscillator(); const g = ctx.createGain();
      osc.type = "sawtooth"; osc.frequency.setValueAtTime(1450, maintenant);
      osc.frequency.exponentialRampToValueAtTime(260, maintenant + 0.18);
      g.gain.setValueAtTime(0.045, maintenant); g.gain.exponentialRampToValueAtTime(0.0001, maintenant + 0.2);
      osc.connect(g); g.connect(ctx.destination); osc.start(); osc.stop(maintenant + 0.22);
    }
    else if (type === "explosion") { bruit(0, 0.55, 0.16, 420); ton(72, 0, 0.5, 0.09, "sine"); }
    else if (type === "victoire") [392, 523, 659, 784].forEach((f, i) => ton(f, i * 0.13, 0.34, 0.055, "triangle"));
    else if (type === "defaite") [392, 330, 262, 196].forEach((f, i) => ton(f, i * 0.16, 0.38, 0.05, "triangle"));
    else if (type === "tour") { ton(440, 0, 0.12, 0.04, "triangle"); ton(660, 0.09, 0.14, 0.035, "triangle"); }
  } catch (e) { /* l'audio ne doit jamais bloquer le jeu */ }
}

// Panneau de réglages accessible, commun à l'accueil et à la page de guerre.
function installerReglagesProduit() {
  const barre = document.querySelector(".barre-haut");
  if (!barre || document.querySelector(".bouton-reglages")) return;
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "bouton-reglages";
  bouton.innerHTML = "<span aria-hidden=\"true\">⚙</span> Réglages";
  bouton.setAttribute("aria-haspopup", "dialog");
  barre.appendChild(bouton);

  const dialogue = document.createElement("dialog");
  dialogue.className = "dialogue-reglages";
  dialogue.setAttribute("aria-labelledby", "titre-reglages");
  dialogue.innerHTML = `
    <form method="dialog" class="reglages-carte">
      <div class="reglages-entete">
        <div><p class="kicker-panneau">Expérience de jeu</p><h2 id="titre-reglages">Réglages</h2></div>
        <button class="reglages-fermer" value="fermer" aria-label="Fermer les réglages">×</button>
      </div>
      <label class="reglage-ligne">
        <span><strong>Cinématiques de bataille</strong><small>La petite vidéo aux couleurs des deux factions après chaque bataille.</small></span>
        <input type="checkbox" id="reglage-cinematiques" ${reglagesProduit.cinematiques ? "checked" : ""}>
      </label>
      <label class="reglage-ligne">
        <span><strong>Sons du jeu</strong><small>Clics, lasers, explosions et fanfares synthétisés. Éteints par défaut.</small></span>
        <input type="checkbox" id="reglage-sons" ${reglagesProduit.sons ? "checked" : ""}>
      </label>
      <label class="reglage-ligne">
        <span><strong>Réduire les animations</strong><small>Transitions et cinématiques raccourcies. Le réglage de ton appareil est toujours respecté.</small></span>
        <input type="checkbox" id="reglage-animations" ${reglagesProduit.animationsReduites ? "checked" : ""}>
      </label>
      <p class="reglages-note">Tes choix sont gardés dans ce navigateur.</p>
      <button class="bouton-guerre bouton-grand reglages-ok" value="ok">Terminé</button>
    </form>`;
  document.body.appendChild(dialogue);
  bouton.addEventListener("click", () => {
    sonProduit("clic");
    if (typeof dialogue.showModal === "function") dialogue.showModal();
    else dialogue.setAttribute("open", "");
  });
  dialogue.addEventListener("click", (e) => {
    if (e.target === dialogue) dialogue.close();
  });
  const brancher = (id, cle, message) => {
    const champ = dialogue.querySelector(id);
    champ.addEventListener("change", () => {
      reglagesProduit[cle] = champ.checked;
      sauverReglagesProduit();
      toastProduit(message(champ.checked), "succes");
      if (cle === "sons" && champ.checked) sonProduit("selection");
    });
  };
  brancher("#reglage-cinematiques", "cinematiques", actif => actif ? "Cinématiques activées." : "Cinématiques désactivées : l'issue ira directement au rapport.");
  brancher("#reglage-sons", "sons", actif => actif ? "Sons activés." : "Sons désactivés.");
  brancher("#reglage-animations", "animationsReduites", actif => actif ? "Animations réduites." : "Animations complètes.");
}

// Lien d'évitement clavier + écran de chargement bref et propre.
function installerBaseProduit() {
  appliquerReglagesProduit();
  const principal = document.querySelector("main");
  if (principal && !principal.id) principal.id = "contenu-principal";
  if (principal && !document.querySelector(".lien-evitement")) {
    const lien = document.createElement("a");
    lien.className = "lien-evitement";
    lien.href = "#" + principal.id;
    lien.textContent = "Aller au contenu";
    document.body.prepend(lien);
  }
  const chargement = document.createElement("div");
  chargement.className = "chargement-produit";
  chargement.setAttribute("role", "status");
  chargement.innerHTML = "<span class=\"chargement-anneau\" aria-hidden=\"true\"></span><strong>Préparation de la galaxie…</strong>";
  document.body.appendChild(chargement);
  const retirer = () => {
    chargement.classList.add("termine");
    setTimeout(() => chargement.remove(), mouvementReduitProduit() ? 0 : 320);
  };
  if (document.readyState === "complete") setTimeout(retirer, 120);
  else window.addEventListener("load", () => setTimeout(retirer, 120), { once: true });
  setTimeout(retirer, 1600);
}

// Accueil : bouton Reprendre seulement si une vraie sauvegarde existe.
function installerRepriseAccueil() {
  const actions = document.querySelector(".hero-actions");
  if (!actions) return;
  try {
    const data = JSON.parse(localStorage.getItem("archives-force-guerre-v4") || "null");
    if (!data || data.version !== 8 || !Number.isFinite(data.tour)) return;
    const lien = document.createElement("a");
    lien.className = "bouton-guerre bouton-secondaire bouton-reprendre-accueil";
    lien.href = "guerre.html";
    lien.textContent = `↻ Reprendre la guerre · tour ${data.tour}`;
    actions.appendChild(lien);
  } catch (e) { /* pas de sauvegarde lisible : pas de bouton fantôme */ }
}

// Aide discrète de première partie, fermable et mémorisée.
function installerAidePremierePartie() {
  const panneau = document.querySelector(".panneau-guerre .entete-panneau");
  if (!panneau || document.querySelector(".aide-premiere-partie")) return;
  let vue = false;
  try { vue = localStorage.getItem(CLE_AIDE_VUE) === "1"; } catch (e) {}
  if (vue) return;
  const aide = document.createElement("aside");
  aide.className = "aide-premiere-partie";
  aide.setAttribute("aria-label", "Aide pour ta première partie");
  aide.innerHTML = `
    <div><p class="kicker-panneau">Première partie</p><h3>Trois gestes pour commencer</h3></div>
    <ol>
      <li><strong>1 · Vise</strong><span>Clique une planète ennemie ou neutre, sphère ou nom.</span></li>
      <li><strong>2 · Prépare</strong><span>Choisis héros, tactique et taille de flotte ; le coût et la raison sont écrits.</span></li>
      <li><strong>3 · Lance ou termine</strong><span>Le bouton rouge envoie la flotte ; le bouton doré termine ton tour.</span></li>
    </ol>
    <button type="button" class="bouton-guerre bouton-secondaire aide-compris">Compris, à la guerre</button>`;
  panneau.after(aide);
  aide.querySelector(".aide-compris").addEventListener("click", () => {
    try { localStorage.setItem(CLE_AIDE_VUE, "1"); } catch (e) {}
    aide.remove();
    toastProduit("Bonne campagne, commandant.", "succes");
    sonProduit("selection");
  });
}

// Transitions d'écrans et pause des animations hors écran.
function installerTransitionsProduit() {
  const ecrans = document.querySelectorAll("#ecran-choix, #ecran-regles, #ecran-guerre, #ecran-fin, .hero-jeu, .section-jeu");
  if ("MutationObserver" in window) {
    const observateur = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        if (m.attributeName === "hidden" && !m.target.hidden) {
          m.target.classList.remove("ecran-arrive");
          void m.target.offsetWidth;
          m.target.classList.add("ecran-arrive");
        }
      });
    });
    ecrans.forEach((ecran) => observateur.observe(ecran, { attributes: true, attributeFilter: ["hidden"] }));
  }
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver((entrees) => {
      entrees.forEach((entree) => entree.target.classList.toggle("hors-ecran", !entree.isIntersecting));
    }, { rootMargin: "120px" });
    document.querySelectorAll(".hero-jeu, .section-jeu, .jeu-carte, .etape-carte").forEach((bloc) => observateur.observe(bloc));
  }
}

// Retour sonore discret sur les actions, seulement si les sons sont activés.
document.addEventListener("click", (e) => {
  const cible = e.target.closest("button, a.bouton-guerre, .menu a");
  if (!cible || cible.disabled) return;
  if (cible.matches(".planete-guerre, .carte-faction-guerre, .carte-mode-guerre, .carte-heros, .bouton-choix")) sonProduit("selection");
  else if (!cible.matches("#bouton-attaquer, #bouton-passer, #bouton-fin-tour-haut")) sonProduit("clic");
});

window.ReglagesProduit = reglagesProduit;
window.toastProduit = toastProduit;
window.sonProduit = sonProduit;
window.mouvementReduitProduit = mouvementReduitProduit;

installerBaseProduit();
installerReglagesProduit();
installerRepriseAccueil();
installerAidePremierePartie();
installerTransitionsProduit();
