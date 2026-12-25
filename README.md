# Guerre Galactique

**La galaxie est à prendre.**

Jeu de stratégie tour par tour jouable dans le navigateur : choisis ton camp, désigne ton ennemi, envoie tes flottes de planète en planète et conquiers **16 planètes sur 21, capitale adverse comprise**.

> Projet de fan non officiel, non affilié à Lucasfilm ni à Disney. Aucune image officielle n'est utilisée : la carte, les vaisseaux et les cinématiques sont dessinés en code.

## Le jeu en un coup d'œil

- **12 factions jouables** — République, Séparatistes, Empire, Alliance rebelle, Nouvelle République, Premier Ordre, Résistance, Mandaloriens, Cartel des Hutts, Aube écarlate, Syndicat Pyke et Soleil Noir.
- **144 duels possibles**, miroirs compris, chacun avec son briefing alternatif « Et si… ? ».
- **69 héros**, présents dans toutes les factions où ils ont réellement servi, avec pouvoirs, blessures et morts définitives.
- **Solo contre l'IA** en trois difficultés ou **à deux joueurs sur le même écran**, avec écran de passage entre les tours.
- **21 planètes** placées sur la grille galactique, grande carte zoomable et lisible sur ordinateur comme sur téléphone.
- **Flottes en transit pendant 1 à 3 tours** selon la distance, économie en crédits, renforts, moral, événements de guerre et conseil du stratège.
- **Cinématiques de bataille** aux couleurs exactes des deux factions, avec vaisseaux propres à chaque camp et planète ciblée reconnaissable.
- **Sauvegarde automatique** dans le navigateur et reprise de partie depuis l'accueil ou le menu de campagne.
- **Réglages persistés** : cinématiques, sons synthétisés optionnels et réduction des animations.
- **Fin de campagne complète** : statistiques de partie, héros perdus, planètes tenues et rejeu immédiat du même duel.

## Comment jouer

1. Choisis le mode **Solo** ou **À deux joueurs**.
2. Choisis ta faction, puis la faction ennemie — aucun duel n'est imposé.
3. Clique une planète ennemie ou neutre pour la viser ; clique une de tes planètes pour choisir le départ.
4. Choisis le héros, la tactique et la taille de la flotte. Le coût, le trajet et la raison d'un éventuel blocage sont toujours écrits.
5. Lance l'offensive ou termine ton tour avec le bouton doré **Fin du tour**. Après le tour adverse et les batailles, l'écran descend au rapport de guerre.

## Lancer le jeu

Aucune installation et aucun compte ne sont nécessaires.

- Ouvre `html/index.html` dans un navigateur moderne ; ou
- sers le dossier avec un serveur local, par exemple l'extension **Live Server** de VS Code, puis ouvre `html/index.html`.

Le jeu fonctionne aussi en ouvrant directement le fichier HTML. Une connexion internet sert uniquement à charger les polices Google Fonts ; sans elle, le jeu reste jouable avec les polices de secours.

## Présentation visuelle

- **Accueil commercial** : hero illustré en SVG dessiné en code, planète orbitée par deux escadres rivales, actions Jouer/Reprendre et arguments du jeu.
- **Carte de guerre** : hologramme pleine largeur, planètes et étiquettes sans chevauchement, zoom pincement, Ctrl + molette, boutons et plein écran.
- **Cinématiques** : vaisseaux détaillés par faction, planète procédurale fidèle à la cible, tirs aux couleurs des camps, explosions en particules et bouton Passer.
- **Rapport de guerre** : journal et historique colorés par type d'événement, domination, jauges et conseil du stratège.

## Accessibilité et confort

- Navigation au clavier avec focus visible et lien d'évitement.
- Libellés ARIA sur la carte, les planètes, les réglages et les messages temporaires.
- Mouvement réduit respecté depuis le système ou les réglages du jeu.
- Sons entièrement synthétisés avec WebAudio, **éteints par défaut** et sans fichier externe.
- Mise en page vérifiée sur desktop, téléphone 390 px et petit écran 320 px.

## Structure du dépôt

- `index.html` — redirection vers l'accueil
- `html/index.html` — page de présentation et accès au jeu
- `html/guerre.html` — campagne Guerre Galactique
- `css/style.css` — direction artistique noir, rouge et gris acier
- `js/guerre.js` — moteur de campagne, carte, IA, batailles et cinématiques
- `js/produit.js` — réglages, sons optionnels, messages, aide et transitions
- `js/menu.js` — menu téléphone, retour en haut et révélations au défilement
- `images/favicon.svg` — icône de l'onglet

## Univers compagnon

[Archives de la Force](https://nlg-2005.github.io/archives-de-la-force/) est l'encyclopédie Star Wars associée. **L'Épreuve de la Force**, histoire interactive d'un padawan entre Lumière et Obscurité, est annoncée sur l'accueil et arrivera sur son propre site.
