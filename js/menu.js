// MENU.JS — Menu téléphone (trois barres), flèche retour en haut, révélation au scroll.
// const = une boîte dont le contenu ne change pas ; querySelector = retrouve un élément de la page.

// Retrouve le menu dans la page.
const menuSite = document.querySelector(".menu");
// Si le menu existe, on crée son bouton trois barres pour le téléphone.
if (menuSite) {
    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "bouton-menu-mobile";
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    boutonMenu.setAttribute("aria-expanded", "false");
    // Les trois <span> dessinent les trois barres du bouton.
    boutonMenu.innerHTML = "<span></span><span></span><span></span>";
    menuSite.parentNode.insertBefore(boutonMenu, menuSite);
    // Au clic : ouvrir ou fermer le panneau du menu (il devient une croix).
    boutonMenu.addEventListener("click", () => {
        const ouvert = menuSite.classList.toggle("menu-ouvert");
        boutonMenu.classList.toggle("menu-ouvert", ouvert);
        boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
        boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    });
    // Au clic sur un lien, le panneau se referme.
    menuSite.addEventListener("click", (evenement) => {
        if (evenement.target.closest("a")) {
            menuSite.classList.remove("menu-ouvert");
            boutonMenu.classList.remove("menu-ouvert");
            boutonMenu.setAttribute("aria-expanded", "false");
            boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
        }
    });
}

// Flèche de retour en haut : visible seulement après avoir défilé.
const flecheHaut = document.createElement("button");
flecheHaut.type = "button";
flecheHaut.className = "fleche-haut";
flecheHaut.textContent = "↑";
flecheHaut.setAttribute("aria-label", "Revenir en haut de la page");
document.body.appendChild(flecheHaut);
window.addEventListener("scroll", () => {
    flecheHaut.classList.toggle("visible", window.scrollY > 600);
}, { passive: true });
flecheHaut.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Révélation au scroll : les blocs .reveler apparaissent en montant.
const blocsAReveler = document.querySelectorAll(".reveler");
if ("IntersectionObserver" in window) {
    // IntersectionObserver prévient quand un bloc entre dans l'écran.
    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add("visible");
                observateur.unobserve(entree.target);
            }
        });
    }, { threshold: 0.12 });
    blocsAReveler.forEach((bloc) => observateur.observe(bloc));
} else {
    // Ancien navigateur : on affiche tout directement.
    blocsAReveler.forEach((bloc) => bloc.classList.add("visible"));
}
