// Guerre Galactique : campagne militaire tour par tour.
// Couleurs par camp, heros, trajets de flotte en tours, batailles probabilistes.
// const = une boite dont le contenu ne change pas pendant la partie.
// FACTIONS : les 12 camps jouables, chacun avec ses planetes de depart et ses heros.
const FACTIONS = [
  { id:"republique", nom:"République galactique", couleur:"#38bdf8", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Alderaan","Corellia"], reserves:["Naboo","Kamino","Kashyyyk","Utapau"], rival:"separatistes",
    desc:"La grande armée clone, menée par les Jedi. Équilibrée, disciplinée, immense.",
    unites:["croiseurs Venator","chasseurs ARC-170","soldats clones de la 501e","canonnières LAAT","généraux Jedi"],
    heros:[
      { nom:"Obi-Wan Kenobi", titre:"Maître Jedi, le Négociateur", desc:"Calme et défense parfaite : moins de pertes, moral solide.", puissance:1.12, pertes:0.75, moral:4 },
      { nom:"Anakin Skywalker", titre:"Le héros sans peur", desc:"Assaut fulgurant : grosse puissance, mais il fonce tête baissée.", puissance:1.28, pertes:1.15, moral:2 },
      { nom:"Yoda", titre:"Grand Maître de l'Ordre", desc:"Sagesse et Force : les troupes tiennent bon, le moral grimpe.", puissance:1.18, pertes:0.85, moral:8 },
      { nom:"Ahsoka Tano", titre:"Padawan d'Anakin", desc:"Rapide et imprévisible : elle perce les lignes sans s'y enliser.", puissance:1.16, pertes:0.75, moral:5 },
      { nom:"Mace Windu", titre:"Maître du Conseil Jedi", desc:"Vaapad et autorité : assaut dur, pertes assumées.", puissance:1.24, pertes:0.9, moral:4 },
      { nom:"Capitaine Rex", titre:"Commandant de la 501e", desc:"Le meilleur des clones : discipline et moral au front.", puissance:1.14, pertes:0.8, moral:6 }
    ],
    puissance:1.0, nombre:1.1, moral:75, credits:70, flotte:105,
    speciale:{ nom:"Charge Jedi", desc:"Les Jedi mènent l'assaut au sol : gros bonus au débarquement.", bonus:1.32, cout:10 } },
  { id:"separatistes", nom:"Séparatistes", couleur:"#a78bfa", capitale:"Geonosis", base:"Geonosis", depart:["Geonosis","Mustafar","Utapau"], reserves:["Felucia","Naboo","Kashyyyk","Tatooine"], rival:"republique",
    desc:"Des milliards de droïdes de combat. Faibles un par un, écrasants en masse.",
    unites:["frégates Munificent","chasseurs vautours","droïdes B1 en vagues","super droïdes B2","chars AAT"],
    heros:[
      { nom:"Général Grievous", titre:"Chasseur de Jedi", desc:"Terreur au sol : puissance brute, pertes lourdes assumées.", puissance:1.25, pertes:1.2, moral:0 },
      { nom:"Comte Dooku", titre:"Seigneur Tyranus", desc:"Stratège froid : bataille précise, peu de gaspillage.", puissance:1.18, pertes:0.8, moral:3 },
      { nom:"Asajj Ventress", titre:"Assassin du côté obscur", desc:"Frappes dans l'ombre : efficace et économe en troupes.", puissance:1.15, pertes:0.7, moral:1 },
      { nom:"Dark Maul", titre:"Seigneur Sith à double lame", desc:"Haine pure : il taille dans les rangs, sans pitié ni prudence.", puissance:1.27, pertes:1.1, moral:1 },
      { nom:"Nute Gunray", titre:"Vice-roi de la Fédération du commerce", desc:"Lâche mais riche : ses crédits paient les armées de droïdes.", puissance:1.06, pertes:0.95, moral:2 },
      { nom:"Wat Tambor", titre:"Contremaître du Techno-Syndicat", desc:"Ses usines produisent sans fin : la machine de guerre tourne.", puissance:1.12, pertes:0.85, moral:1 },
      { nom:"Dark Sidious", titre:"L'ombre derrière la guerre", desc:"Palpatine en secret : il manipule les deux camps depuis Coruscant.", puissance:1.22, pertes:0.9, moral:6 }
    ],
    puissance:0.85, nombre:1.5, moral:62, credits:80, flotte:125,
    speciale:{ nom:"Vague de droïdes", desc:"On noie l'ennemi sous le nombre : pression énorme.", bonus:1.24, cout:5 } },
  { id:"empire", nom:"Empire galactique", couleur:"#e10600", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Mustafar","Scarif"], reserves:["Kamino","Bespin","Geonosis","Utapau"], rival:"rebelles",
    desc:"Destroyers stellaires, stormtroopers, peur. La machine de guerre la plus puissante.",
    unites:["destroyers stellaires impériaux","chasseurs TIE","stormtroopers","marcheurs AT-AT","bombardiers TIE"],
    heros:[
      { nom:"Dark Vador", titre:"Seigneur Sith, poing de l'Empereur", desc:"Sa seule présence brise les lignes ennemies.", puissance:1.32, pertes:0.9, moral:5 },
      { nom:"Empereur Palpatine", titre:"Maître de la galaxie", desc:"La peur gouverne : moral des troupes au maximum.", puissance:1.15, pertes:0.95, moral:10 },
      { nom:"Grand Amiral Thrawn", titre:"Le stratège chiss", desc:"Il a étudié l'ennemi : bataille chirurgicale, pertes minimales.", puissance:1.2, pertes:0.65, moral:3 },
      { nom:"Grand Moff Tarkin", titre:"Gouverneur de la Bordure Extérieure", desc:"La doctrine de la peur : efficace, mais les pertes ne comptent pas.", puissance:1.14, pertes:1.05, moral:6 },
      { nom:"Général Veers", titre:"Commandant des AT-AT", desc:"L'assaut blindé parfait, comme sur Hoth.", puissance:1.18, pertes:0.85, moral:3 }
    ],
    puissance:1.18, nombre:1.05, moral:80, credits:75, flotte:118,
    speciale:{ nom:"Bombardement orbital", desc:"Les destroyers rasent les défenses depuis l'orbite.", bonus:1.38, cout:15 } },
  { id:"rebelles", nom:"Alliance rebelle", couleur:"#fb923c", capitale:"Hoth", base:"Hoth", depart:["Hoth","Endor","Alderaan"], reserves:["Dagobah","Bespin","Tatooine","Kashyyyk"], rival:"empire",
    desc:"Petite, mobile, insaisissable. Des X-wing, des héros, et l'espoir comme arme.",
    unites:["croiseurs Mon Calamari","X-wing","commandos rebelles","Y-wing","snowspeeders"],
    heros:[
      { nom:"Luke Skywalker", titre:"Le dernier Jedi", desc:"Un tir impossible, un moral qui s'envole.", puissance:1.24, pertes:0.85, moral:7 },
      { nom:"Leia Organa", titre:"Princesse et générale", desc:"Elle tient la Rébellion ensemble, même sous le feu.", puissance:1.1, pertes:0.8, moral:10 },
      { nom:"Han Solo", titre:"Contrebandier devenu héros", desc:"Imprévisible : coups audacieux, pertes limitées.", puissance:1.16, pertes:0.7, moral:4 },
      { nom:"Chewbacca", titre:"Le Wookiee du Faucon", desc:"Force brute et loyauté : il arrache les lignes ennemies.", puissance:1.18, pertes:0.8, moral:5 },
      { nom:"Amiral Ackbar", titre:"Commandant de la flotte rebelle", desc:"Vétéran Mon Calamari des grandes batailles spatiales.", puissance:1.17, pertes:0.75, moral:4 },
      { nom:"Lando Calrissian", titre:"Le joueur devenu général", desc:"Charme et bluff : l'ennemi ne voit jamais le coup venir.", puissance:1.13, pertes:0.75, moral:5 },
      { nom:"Obi-Wan Kenobi", titre:"Le vieil ermite, guide de Luke", desc:"Depuis l'exil, sa sagesse guide la Rébellion et protège ses héros.", puissance:1.14, pertes:0.75, moral:8 },
      { nom:"Yoda", titre:"Maître en exil sur Dagobah", desc:"Il forme Luke et veille sur la Rébellion par la Force.", puissance:1.18, pertes:0.8, moral:10 },
      { nom:"Ahsoka Tano", titre:"Fulcrum, agent de la Rébellion", desc:"Renseignements et frappes précises dans l'ombre de l'Empire.", puissance:1.16, pertes:0.72, moral:5 },
      { nom:"Hera Syndulla", titre:"Pilote du Ghost, libératrice de Lothal", desc:"Meneuse née : ses équipages la suivent partout.", puissance:1.15, pertes:0.78, moral:6 }
    ],
    puissance:1.02, nombre:0.9, moral:90, credits:55, flotte:80,
    speciale:{ nom:"Frappe éclair", desc:"Attaque surprise puis repli : très efficace, peu de pertes.", bonus:1.3, cout:5 } },
  { id:"nouvelle-republique", nom:"Nouvelle République", couleur:"#4ade80", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Naboo","Corellia"], reserves:["Kashyyyk","Jakku","Endor","Bespin"], rival:"premier-ordre",
    desc:"L'héritière de la Rébellion, devenue un État : flotte régulière et pilotes d'élite.",
    unites:["croiseurs de la Nouvelle République","X-wing T-70","soldats de la République","frégates Nebulon","escadrons de chasse"],
    heros:[
      { nom:"Leia Organa", titre:"Générale Organa, sénatrice", desc:"Autorité naturelle : moral et discipline.", puissance:1.12, pertes:0.8, moral:9 },
      { nom:"Amiral Ackbar", titre:"Le piège, il le voit venir", desc:"Vétéran des grandes batailles spatiales.", puissance:1.18, pertes:0.75, moral:4 },
      { nom:"Mon Mothma", titre:"Chancelière", desc:"La République derrière elle : crédits et moral.", puissance:1.05, pertes:0.9, moral:8 },
      { nom:"Wedge Antilles", titre:"As de l'Escadron Rogue", desc:"Le pilote qui a survécu aux deux Étoiles de la Mort.", puissance:1.19, pertes:0.72, moral:4 },
      { nom:"Hera Syndulla", titre:"Générale, pilote du Ghost", desc:"Elle a libéré Lothal : meneuse née, moral de fer.", puissance:1.16, pertes:0.78, moral:6 },
      { nom:"Luke Skywalker", titre:"Le Jedi qui a racheté Vador", desc:"Son nom seul rallie des mondes entiers à la République.", puissance:1.22, pertes:0.85, moral:8 },
      { nom:"Han Solo", titre:"Général de la Nouvelle République", desc:"Le contrebandier devenu général, toujours imprévisible.", puissance:1.15, pertes:0.72, moral:4 },
      { nom:"Chewbacca", titre:"Héros de la libération de Kashyyyk", desc:"Force brute et loyauté au service de la République.", puissance:1.17, pertes:0.8, moral:5 }
    ],
    puissance:1.05, nombre:1.0, moral:78, credits:70, flotte:98,
    speciale:{ nom:"Escadron d'élite", desc:"Les meilleurs pilotes de la galaxie ouvrent la voie.", bonus:1.3, cout:10 } },
  { id:"premier-ordre", nom:"Premier Ordre", couleur:"#ff2d78", capitale:"Exegol", base:"Exegol", depart:["Exegol","Jakku","Takodana"], reserves:["Mustafar","Endor","Scarif","Bespin"], rival:"resistance",
    desc:"L'héritier fanatique de l'Empire : stormtroopers conditionnés dès l'enfance.",
    unites:["destroyers de classe Resurgent","chasseurs TIE/fo","stormtroopers du Premier Ordre","marcheurs AT-M6","dreadnoughts"],
    heros:[
      { nom:"Kylo Ren", titre:"Maître des Chevaliers de Ren", desc:"Colère dévastatrice, difficile à canaliser.", puissance:1.3, pertes:1.1, moral:3 },
      { nom:"Général Hux", titre:"L'orateur fanatique", desc:"Discours et discipline de fer : le moral tient.", puissance:1.1, pertes:0.9, moral:8 },
      { nom:"Capitaine Phasma", titre:"L'armure chromée", desc:"Ses stormtroopers ne reculent jamais.", puissance:1.18, pertes:0.85, moral:5 },
      { nom:"Empereur Palpatine", titre:"L'Empereur ressuscité d'Exegol", desc:"Depuis les ombres, il tire toutes les ficelles.", puissance:1.24, pertes:0.95, moral:8 },
      { nom:"Snoke", titre:"Guide Suprême", desc:"Voix dans la tête de Kylo : la peur comme discipline.", puissance:1.18, pertes:1.0, moral:5 }
    ],
    puissance:1.2, nombre:1.0, moral:85, credits:65, flotte:103,
    speciale:{ nom:"Terreur absolue", desc:"La peur brise le moral ennemi avant le premier tir.", bonus:1.33, cout:10 } },
  { id:"resistance", nom:"Résistance", couleur:"#facc15", capitale:"Ahch-To", base:"Ahch-To", depart:["Ahch-To","Takodana","Bespin"], reserves:["Jakku","Endor","Dagobah","Scarif"], rival:"premier-ordre",
    desc:"Une poignée de pilotes et de héros face à une armée. Chaque victoire compte double.",
    unites:["croiseur Raddus","X-wing de la Résistance","combattants de la Résistance","bombardiers lourds","A-wing"],
    heros:[
      { nom:"Rey", titre:"La Jedi de Jakku", desc:"La Force est avec elle, et avec ses troupes.", puissance:1.26, pertes:0.85, moral:7 },
      { nom:"Poe Dameron", titre:"Le meilleur pilote de la Résistance", desc:"As de l'espace : l'orbite lui appartient.", puissance:1.2, pertes:0.75, moral:5 },
      { nom:"Finn", titre:"Le stormtrooper repenti", desc:"Il connaît l'ennemi de l'intérieur.", puissance:1.12, pertes:0.8, moral:6 },
      { nom:"Leia Organa", titre:"Générale de la Résistance", desc:"L'âme de la Résistance : on ne lâche rien devant elle.", puissance:1.12, pertes:0.8, moral:10 },
      { nom:"Rose Tico", titre:"Mécanicienne au grand cœur", desc:"Elle répare tout, même le moral des troupes.", puissance:1.08, pertes:0.8, moral:7 },
      { nom:"Han Solo", titre:"Le contrebandier légendaire", desc:"Il revient toujours au pire moment, Faucon en tête.", puissance:1.16, pertes:0.7, moral:4 },
      { nom:"Chewbacca", titre:"Copilote du Faucon Millenium", desc:"200 ans de guerre : rien ne l'arrête.", puissance:1.18, pertes:0.8, moral:5 },
      { nom:"Lando Calrissian", titre:"Il rallie la galaxie à Exegol", desc:"Son appel rassemble la flotte des citoyens au pire moment.", puissance:1.13, pertes:0.75, moral:7 },
      { nom:"Wedge Antilles", titre:"As revenu pour le dernier combat", desc:"Le pilote des deux Étoiles de la Mort reprend du service.", puissance:1.18, pertes:0.72, moral:4 },
      { nom:"Amiral Ackbar", titre:"Commandant de la flotte de la Résistance", desc:"Vétéran qui voit venir les pièges avant tout le monde.", puissance:1.16, pertes:0.75, moral:4 }
    ],
    puissance:0.98, nombre:0.82, moral:95, credits:50, flotte:70,
    speciale:{ nom:"Dernier espoir", desc:"Quand tout semble perdu, la Résistance se bat deux fois plus fort.", bonus:1.42, cout:5 } },
  { id:"mandaloriens", nom:"Mandaloriens", couleur:"#c7d2e0", capitale:"Mandalore", base:"Mandalore", depart:["Mandalore","Tatooine","Kamino"], reserves:["Takodana","Bespin","Utapau","Felucia"], rival:"empire",
    desc:"Le peuple guerrier au beskar. Peu nombreux, mais chacun vaut dix soldats.",
    unites:["vaisseaux de guerre mandaloriens","guerriers en beskar","jetpacks et lance-flammes","chasseurs de primes","commandos mandaloriens"],
    heros:[
      { nom:"Bo-Katan Kryze", titre:"Héritière de Mandalore", desc:"Elle mène les clans au combat, jetpack au dos.", puissance:1.24, pertes:0.85, moral:6 },
      { nom:"Din Djarin", titre:"Le Mandalorien", desc:"« Telle est la voie. » Calme, précis, implacable.", puissance:1.2, pertes:0.7, moral:4 },
      { nom:"Boba Fett", titre:"Le chasseur de primes légendaire", desc:"Il ne rate jamais sa cible. Jamais.", puissance:1.22, pertes:0.75, moral:3 },
      { nom:"Sabine Wren", titre:"Guerrière et artiste du clan Wren", desc:"Explosifs, jetpack et couleurs : l'assaut en spectacle.", puissance:1.17, pertes:0.78, moral:5 },
      { nom:"Fennec Shand", titre:"Assassin d'élite", desc:"Un tir, une cible : chirurgicale et économe.", puissance:1.15, pertes:0.68, moral:2 },
      { nom:"Dark Maul", titre:"Maître du Collectif de l'Ombre", desc:"Il a régné sur Mandalore par les syndicats du crime.", puissance:1.24, pertes:1.08, moral:1 }
    ],
    puissance:1.42, nombre:0.65, moral:88, credits:60, flotte:75,
    speciale:{ nom:"Assaut en jetpack", desc:"Les guerriers tombent du ciel au cœur des lignes ennemies.", bonus:1.38, cout:10 } },
  { id:"hutts", nom:"Cartel des Hutts", couleur:"#2dd4bf", capitale:"Tatooine", base:"Tatooine", depart:["Tatooine","Geonosis","Corellia"], reserves:["Jakku","Takodana","Bespin","Naboo"], rival:"aube-ecarlate",
    desc:"Le cartel de Jabba : palais, gardes gamorréens et primes. L'argent achète tout, même la victoire.",
    unites:["barges et vaisseaux de contrebandiers","gardes gamorréens","chasseurs de primes","droïdes de sécurité des Hutts","tueurs à gages"],
    heros:[
      { nom:"Jabba le Hutt", titre:"Seigneur du crime de Tatooine", desc:"Il ne se bat pas : il paie, menace et fait disparaître les problèmes.", puissance:1.08, pertes:0.9, moral:6 },
      { nom:"Bib Fortuna", titre:"Majordome de Jabba", desc:"Il connaît tous les secrets du palais et tous les prix.", puissance:1.1, pertes:0.78, moral:3 },
      { nom:"Cad Bane", titre:"Chasseur de primes duane", desc:"Le meilleur de la galaxie : aucune prime ne lui échappe.", puissance:1.22, pertes:0.7, moral:2 },
      { nom:"Boba Fett", titre:"Héritier du trône de Jabba", desc:"Respect par la peur : il tient Mos Espa d'une main de fer.", puissance:1.2, pertes:0.76, moral:4 }
    ],
    puissance:0.9, nombre:1.05, moral:65, credits:95, flotte:78,
    speciale:{ nom:"Prime sur la tête", desc:"Une prime énorme attire chasseurs de primes et traîtres dans le camp adverse.", bonus:1.3, cout:5 } },
  { id:"aube-ecarlate", nom:"Aube écarlate", couleur:"#c1123f", capitale:"Corellia", base:"Corellia", depart:["Corellia","Mandalore","Takodana"], reserves:["Tatooine","Bespin","Naboo","Jakku"], rival:"hutts",
    desc:"Crimson Dawn : le syndicat fantôme de Maul, élégant en surface, impitoyable en dessous.",
    unites:["yachts de guerre de Crimson Dawn","tueurs en armure écarlate","contrebandiers de coaxium","espions et infiltrés","gardes de Dryden Vos"],
    heros:[
      { nom:"Dark Maul", titre:"Chef secret de l'Aube écarlate", desc:"Derrière le syndicat, sa haine tire les ficelles.", puissance:1.26, pertes:1.08, moral:1 },
      { nom:"Qi'ra", titre:"Lieutenante de Crimson Dawn", desc:"Élégante, froide, toujours un coup d'avance dans les négociations.", puissance:1.16, pertes:0.72, moral:4 },
      { nom:"Dryden Vos", titre:"Visage public de Crimson Dawn", desc:"Charme de cour et cruauté de prédateur, yacht de guerre à l'appui.", puissance:1.13, pertes:0.85, moral:3 }
    ],
    puissance:1.0, nombre:0.9, moral:72, credits:85, flotte:80,
    speciale:{ nom:"Ombre de l'Aube", desc:"Assassinats et trahisons préparés de longue date : l'ennemi s'effondre de l'intérieur.", bonus:1.32, cout:5 } },
  { id:"pyke", nom:"Syndicat Pyke", couleur:"#b45309", capitale:"Bespin", base:"Bespin", depart:["Bespin","Tatooine","Corellia"], reserves:["Felucia","Takodana","Naboo","Utapau"], rival:"hutts",
    desc:"Les maîtres de l'épice de Kessel : des routes secrètes, des convois armés et aucun scrupule.",
    unites:["convois d'épice blindés","soldats pykes masqués","chasseurs d'escorte","mercenaires des routes","droïdes de manutention armés"],
    heros:[
      { nom:"Lom Pyke", titre:"Chef du Syndicat Pyke", desc:"Il contrôle l'épice, donc il contrôle les routes et les prix.", puissance:1.12, pertes:0.82, moral:5 },
      { nom:"Marg Krim", titre:"Baron de l'épice", desc:"Négociateur impitoyable : chaque convoi arrive, quoi qu'il en coûte.", puissance:1.14, pertes:0.78, moral:3 }
    ],
    puissance:0.88, nombre:1.1, moral:60, credits:90, flotte:72,
    speciale:{ nom:"Convoi d'épice armé", desc:"Les convois arrivent en force, escortés jusqu'aux dents : renforts et crédits au front.", bonus:1.26, cout:5 } },
  { id:"soleil-noir", nom:"Soleil Noir", couleur:"#7c3aed", capitale:"Coruscant", base:"Coruscant", depart:["Coruscant","Corellia","Bespin"], reserves:["Naboo","Takodana","Tatooine","Jakku"], rival:"empire",
    desc:"Black Sun : le syndicat le plus ancien et le plus tentaculaire, infiltré jusque dans le Sénat.",
    unites:["vaisseaux du Soleil Noir","tueurs professionnels","gardes du Prince Xizor","réseaux d'espions","mercenaires Vigo"],
    heros:[
      { nom:"Prince Xizor", titre:"Chef du Soleil Noir", desc:"Presque aussi puissant que l'Empereur, et il le sait.", puissance:1.16, pertes:0.8, moral:6 },
      { nom:"Guri", titre:"Droïde assassin humanoïde", desc:"Parfaite, froide, mortelle : la garde du corps de Xizor.", puissance:1.2, pertes:0.7, moral:2 },
      { nom:"Ziton Moj", titre:"Vigo du Soleil Noir", desc:"Il tient les bas-fonds et fait taire les témoins.", puissance:1.12, pertes:0.8, moral:3 }
    ],
    puissance:0.98, nombre:0.95, moral:70, credits:88, flotte:84,
    speciale:{ nom:"Réseau du Soleil Noir", desc:"Espions, pots-de-vin et tueurs partout : les défenses ennemies sont vendues d'avance.", bonus:1.3, cout:10 } }
];


// Pouvoir special de chaque heros, fidele aux films : chance de declenchement,
// bonus de puissance, facteur de pertes et moral quand il se declenche en bataille.
const POUVOIRS = {
  "Obi-Wan Kenobi":{ nom:"Défense Soresu du Négociateur", desc:"Sa lame bleue pare tout, ses mots désarment avant le combat", chance:0.65, puissance:1.05, pertes:0.72, moral:3 },
  "Anakin Skywalker":{ nom:"Pilote prodige, héros sans peur", desc:"Il fonce au cœur de la bataille et renverse les lignes", chance:0.6, puissance:1.12, pertes:1.12, moral:2 },
  "Yoda":{ nom:"Sagesse et protection de la Force", desc:"« Fais-le, ou ne le fais pas » : les troupes tiennent bon", chance:0.65, puissance:1.06, pertes:0.78, moral:6 },
  "Ahsoka Tano":{ nom:"Double sabre, danse de Togruta", desc:"Elle virevolte entre les tirs, insaisissable", chance:0.65, puissance:1.08, pertes:0.75, moral:2 },
  "Mace Windu":{ nom:"Vaapad, le point de rupture", desc:"Il voit la faille de l'ennemi et frappe exactement là", chance:0.6, puissance:1.1, pertes:0.9, moral:2 },
  "Capitaine Rex":{ nom:"Loyauté des clones", desc:"Ses frères le suivent sans hésiter, ordre après ordre", chance:0.65, puissance:1.06, pertes:0.8, moral:4 },
  "Général Grievous":{ nom:"Quatre sabres laser", desc:"Ses bras mécaniques tournent comme des hélices de mort", chance:0.6, puissance:1.12, pertes:1.15, moral:0 },
  "Comte Dooku":{ nom:"Éclairs et duel Makashi", desc:"Élégance mortelle : il foudroie puis transperce", chance:0.6, puissance:1.09, pertes:0.85, moral:1 },
  "Asajj Ventress":{ nom:"Assassinat dans l'ombre", desc:"Elle surgit derrière les officiers ennemis", chance:0.65, puissance:1.08, pertes:0.7, moral:0 },
  "Dark Maul":{ nom:"Rage Sith, double lame", desc:"Sa haine le rend presque impossible à arrêter", chance:0.6, puissance:1.13, pertes:1.1, moral:1 },
  "Dark Sidious":{ nom:"Manipulation des deux camps", desc:"Il a prévu la bataille avant même qu'elle commence", chance:0.65, puissance:1.09, pertes:0.82, moral:3 },
  "Nute Gunray":{ nom:"Coffres de la Fédération", desc:"Il paie des renforts de droïdes en pleine bataille", chance:0.6, puissance:1.05, pertes:0.85, moral:1 },
  "Wat Tambor":{ nom:"Usines sans fin", desc:"Les chaînes de montage remplacent les droïdes détruits", chance:0.65, puissance:1.06, pertes:0.78, moral:0 },
  "Dark Vador":{ nom:"Étranglement de Force", desc:"Il lève la main, les officiers ennemis s'effondrent", chance:0.65, puissance:1.12, pertes:0.88, moral:3 },
  "Empereur Palpatine":{ nom:"Éclairs de Force", desc:"La foudre bleue ravage les rangs ennemis", chance:0.6, puissance:1.12, pertes:0.92, moral:5 },
  "Grand Amiral Thrawn":{ nom:"Stratégie par l'art", desc:"Il a étudié l'art de l'ennemi : il sait comment il va réagir", chance:0.7, puissance:1.09, pertes:0.68, moral:2 },
  "Grand Moff Tarkin":{ nom:"Doctrine de la peur", desc:"La terreur fait le travail avant les canons", chance:0.6, puissance:1.07, pertes:1.05, moral:4 },
  "Général Veers":{ nom:"Assaut blindé AT-AT", desc:"Les marcheurs écrasent tout sur leur passage, comme sur Hoth", chance:0.65, puissance:1.09, pertes:0.85, moral:2 },
  "Luke Skywalker":{ nom:"Tir impossible de la Force", desc:"Il coupe son ordinateur de visée et fait confiance à la Force", chance:0.6, puissance:1.12, pertes:0.85, moral:5 },
  "Leia Organa":{ nom:"« Aidez-moi » : l'appel qui rallie", desc:"Son autorité tient les troupes quand tout vacille", chance:0.65, puissance:1.05, pertes:0.8, moral:7 },
  "Han Solo":{ nom:"Il tire en premier", desc:"Jamais pris au dépourvu : le premier tir est toujours le sien", chance:0.65, puissance:1.09, pertes:0.72, moral:2 },
  "Chewbacca":{ nom:"Force brute de Wookiee", desc:"Il arrache les bras et les portes blindées", chance:0.65, puissance:1.09, pertes:0.82, moral:3 },
  "Amiral Ackbar":{ nom:"« C'est un piège ! »", desc:"Il repère l'embuscade ennemie avant qu'elle se referme", chance:0.7, puissance:1.06, pertes:0.68, moral:3 },
  "Lando Calrissian":{ nom:"Bluff du joueur", desc:"L'ennemi mise tout sur le mauvais coup", chance:0.6, puissance:1.08, pertes:0.75, moral:3 },
  "Hera Syndulla":{ nom:"Équipage du Ghost", desc:"Coordination parfaite, comme une famille au combat", chance:0.65, puissance:1.07, pertes:0.78, moral:4 },
  "Mon Mothma":{ nom:"La République derrière elle", desc:"Son discours rallie sénateurs, crédits et volontaires", chance:0.65, puissance:1.04, pertes:0.88, moral:6 },
  "Wedge Antilles":{ nom:"As de l'Escadron Rogue", desc:"Il survit à tout et perce les défenses orbitales", chance:0.65, puissance:1.09, pertes:0.74, moral:2 },
  "Kylo Ren":{ nom:"Colère instable", desc:"Sa lame crépitante taille tout, alliés prudents compris", chance:0.6, puissance:1.13, pertes:1.12, moral:2 },
  "Général Hux":{ nom:"Discours fanatique", desc:"Ses troupes avancent sans jamais reculer", chance:0.65, puissance:1.05, pertes:0.95, moral:6 },
  "Capitaine Phasma":{ nom:"Armure chromée", desc:"Ses stormtroopers la suivent au feu sans broncher", chance:0.65, puissance:1.08, pertes:0.85, moral:3 },
  "Snoke":{ nom:"Voix dans la tête", desc:"Il manipule les esprits faibles des deux côtés", chance:0.6, puissance:1.08, pertes:0.95, moral:3 },
  "Rey":{ nom:"Lien de Force", desc:"« Sois avec moi » : les Jedi du passé la guident", chance:0.6, puissance:1.12, pertes:0.85, moral:5 },
  "Poe Dameron":{ nom:"Meilleur pilote de la Résistance", desc:"Il détruit les canons un par un, en rase-mottes", chance:0.65, puissance:1.1, pertes:0.75, moral:3 },
  "Finn":{ nom:"Connaissance de l'ennemi", desc:"Ancien stormtrooper : il connaît leurs codes et leurs failles", chance:0.65, puissance:1.07, pertes:0.78, moral:3 },
  "Rose Tico":{ nom:"« On sauve ce qu'on aime »", desc:"Elle répare les vaisseaux et remonte les cœurs", chance:0.65, puissance:1.04, pertes:0.78, moral:5 },
  "Bo-Katan Kryze":{ nom:"Assaut des Nite Owls", desc:"Jetpacks et beskar : les clans tombent du ciel", chance:0.65, puissance:1.1, pertes:0.85, moral:3 },
  "Din Djarin":{ nom:"« Telle est la voie »", desc:"Calme absolu sous le casque, tirs chirurgicaux", chance:0.65, puissance:1.08, pertes:0.72, moral:2 },
  "Boba Fett":{ nom:"Chasseur de primes légendaire", desc:"Il ne rate jamais sa cible, jamais", chance:0.65, puissance:1.1, pertes:0.78, moral:1 },
  "Sabine Wren":{ nom:"Explosifs du clan Wren", desc:"Ses charges colorées ouvrent des brèches partout", chance:0.65, puissance:1.09, pertes:0.8, moral:3 },
  "Jabba le Hutt":{ nom:"« Il n'y a pas de marché »", desc:"Ses gardes et ses crédits font plier les défenseurs avant l'assaut", chance:0.65, puissance:1.06, pertes:0.85, moral:4 },
  "Qi'ra":{ nom:"Négociation mortelle", desc:"Elle retourne un officier ennemi au moment décisif", chance:0.65, puissance:1.08, pertes:0.72, moral:2 },
  "Cad Bane":{ nom:"Prime impossible", desc:"Il capture ou abat le commandant adverse en pleine bataille", chance:0.65, puissance:1.11, pertes:0.72, moral:1 },
  "Dryden Vos":{ nom:"Cruauté raffinée", desc:"La peur de Crimson Dawn brise le moral des défenseurs", chance:0.6, puissance:1.08, pertes:0.88, moral:3 },
  "Bib Fortuna":{ nom:"Secrets du palais", desc:"Il sait qui a peur, qui doit de l'argent, et à qui", chance:0.65, puissance:1.06, pertes:0.8, moral:2 },
  "Prince Xizor":{ nom:"Pouvoir dans l'ombre du trône", desc:"Ses réseaux ouvrent les portes avant l'assaut", chance:0.65, puissance:1.08, pertes:0.8, moral:4 },
  "Guri":{ nom:"Assassin parfaite", desc:"Elle traverse les lignes et abat les officiers un par un", chance:0.65, puissance:1.11, pertes:0.72, moral:1 },
  "Ziton Moj":{ nom:"Terreur des bas-fonds", desc:"Les défenseurs savent ce qui arrive à ceux qui résistent", chance:0.6, puissance:1.08, pertes:0.85, moral:3 },
  "Lom Pyke":{ nom:"Routes de l'épice", desc:"Ses convois ravitaillent le front en pleine bataille", chance:0.65, puissance:1.06, pertes:0.8, moral:3 },
  "Marg Krim":{ nom:"« L'épice doit circuler »", desc:"Aucun blocus ne tient devant ses escortes armées", chance:0.65, puissance:1.08, pertes:0.78, moral:2 },
  "Fennec Shand":{ nom:"Tir de précision mortel", desc:"Un tir, une cible, aucun gaspillage", chance:0.7, puissance:1.07, pertes:0.68, moral:1 }
};
FACTIONS.forEach(f => f.heros.forEach(h => { h.pouvoir = POUVOIRS[h.nom] || null; }));

// Positions = vraies coordonnees de l'onglet Carte galactique (planetes-data.js) :
// grille A-U / 1-21, x = 6,2 + colonne x 4,38, y = 6,2 + ligne x 4,38 (en %),
// decalages des planetes de meme case repris de la carte (Bespin, Kamino, Geonosis).
// etiquette = decalage px (bureau) du centre de l'etiquette nom+garnison, directions
// differentes dans les zones denses ; plafond = diametre max de la sphere (zones denses).
// affichage = petit ecartement visuel (en % de carte) des zones denses, pour que les
// spheres ne se touchent plus. Les vraies coordonnees x/y (grille et trajets en tours)
// ne changent pas : seul le dessin est decale, de 2,6 % de carte au maximum.
const PLANETES = [
  { nom:"Ahch-To", grille:"F-13", x:28.1, y:58.76, etiquette:[33,6], plafond:38, valeur:5, garnison:26, defense:1.1, terrain:"Îles océaniques", couleurs:["#bfe3ff","#2e7fb8","#0b2a4a"], desc:"Île du premier temple Jedi, au bout de la galaxie." },
  { nom:"Alderaan", grille:"M-10", x:58.76, y:45.62, etiquette:[33,6], affichage:[-0.04,-0.41], plafond:27, valeur:13, garnison:52, defense:0.95, terrain:"Plaines et montagnes", couleurs:["#d9f7c4","#4caf6d","#123d24"], desc:"Monde de paix et de culture, cœur politique." },
  { nom:"Exegol", grille:"F-7", x:28.1, y:32.48, etiquette:[33,6], plafond:42, valeur:10, garnison:68, defense:1.2, terrain:"Monde sombre des Sith", couleurs:["#8a7f9e","#3b3350","#070510"], desc:"Monde caché des Sith, dans les Régions Inconnues." },
  { nom:"Jakku", grille:"I-13", x:41.24, y:58.76, etiquette:[33,6], plafond:34, valeur:6, garnison:30, defense:0.9, terrain:"Désert d'épaves", couleurs:["#fff3cf","#d9b878","#6e5226"], desc:"Cimetière de vaisseaux dans le désert." },
  { nom:"Mandalore", grille:"O-7", x:67.52, y:32.48, etiquette:[-36,-12], plafond:40, valeur:12, garnison:64, defense:1.15, terrain:"Dômes et déserts de verre", couleurs:["#e8eef4","#8fa3b8","#2c3a48"], desc:"Monde des guerriers au beskar." },
  { nom:"Coruscant", grille:"L-9", x:54.38, y:41.24, etiquette:[-33,6], plafond:27, valeur:18, garnison:88, defense:1.1, terrain:"Ville-planète", couleurs:["#ffe9b8","#c98f3d","#4a2c10"], desc:"Capitale galactique, ville-planète." },
  { nom:"Corellia", grille:"M-11", x:58.76, y:50.0, etiquette:[0,34], affichage:[-0.05,0.38], plafond:27, valeur:14, garnison:55, defense:1.0, terrain:"Chantiers navals", couleurs:["#cfe8ff","#5b8fc9","#1c3550"], desc:"Chantiers navals légendaires, patrie des contrebandiers." },
  { nom:"Felucia", grille:"R-6", x:80.66, y:28.1, etiquette:[33,6], plafond:38, valeur:8, garnison:44, defense:1.15, terrain:"Jungle fongique", couleurs:["#ffd7f2","#7c4dbd","#241040"], desc:"Jungle fongique où les armées se perdent." },
  { nom:"Takodana", grille:"J-16", x:45.62, y:71.9, etiquette:[33,6], plafond:29, valeur:8, garnison:40, defense:1.05, terrain:"Forêts et lac de Maz Kanata", couleurs:["#e4ffd2","#5da85c","#173d1c"], desc:"Château de Maz Kanata, carrefour de contrebandiers et de voyageurs." },
  { nom:"Bespin", grille:"K-18", x:52.4, y:78.46, etiquette:[6,33], affichage:[0.74,-0.69], plafond:24, valeur:12, garnison:46, defense:0.95, terrain:"Cité des nuages", couleurs:["#ffe3c2","#e08a4c","#5c2f12"], desc:"Cité des nuages et gaz tibanna." },
  { nom:"Endor", grille:"H-16", x:36.86, y:71.9, etiquette:[-33,6], plafond:34, valeur:7, garnison:36, defense:1.1, terrain:"Forêt géante", couleurs:["#d8ffc8","#3f9e4d","#0f3318"], desc:"Lune forestière des Ewoks." },
  { nom:"Kamino", grille:"S-15", x:88.04, y:70.12, etiquette:[33,6], affichage:[0.90,-0.18], plafond:22, valeur:13, garnison:58, defense:1.0, terrain:"Océan et tempêtes", couleurs:["#c9f2ff","#2f7fd0","#0a2c52"], desc:"Usines de clones sur l'océan." },
  { nom:"Kashyyyk", grille:"P-9", x:71.9, y:41.24, etiquette:[33,6], plafond:36, valeur:11, garnison:54, defense:1.12, terrain:"Forêts d'arbres géants", couleurs:["#e6ffd0","#57a639","#173d0e"], desc:"Forêts géantes des Wookiees." },
  { nom:"Scarif", grille:"S-15", x:85.04, y:67.52, etiquette:[0,-34], affichage:[0.43,-1.55], plafond:22, valeur:11, garnison:50, defense:1.05, terrain:"Archipel tropical fortifié", couleurs:["#d2fff4","#2bb3a3","#0b3d3a"], desc:"Archives impériales sur un monde tropical fortifié." },
  { nom:"Utapau", grille:"N-19", x:63.14, y:85.04, etiquette:[13,48], affichage:[0.81,-0.02], plafond:29, valeur:9, garnison:47, defense:1.08, terrain:"Gouffres-cités", couleurs:["#ffe8c9","#c98a52","#4d2c12"], desc:"Cités creusées dans des gouffres géants." },
  { nom:"Geonosis", grille:"R-16", x:83.46, y:69.9, etiquette:[-29,17], affichage:[0.39,0.94], plafond:22, valeur:12, garnison:60, defense:1.05, terrain:"Désert rocheux et catacombes", couleurs:["#ffd9b0","#c96a35","#4a1e08"], desc:"Usines de droïdes dans les catacombes." },
  { nom:"Naboo", grille:"O-17", x:67.52, y:76.28, etiquette:[-6,-33], plafond:32, valeur:10, garnison:44, defense:0.95, terrain:"Lacs et prairies", couleurs:["#d6ffe0","#43b581","#0e3d2c"], desc:"Monde verdoyant des Gungans et de Theed." },
  { nom:"Hoth", grille:"K-18", x:50.0, y:80.66, etiquette:[-57,10], affichage:[-0.69,0.57], plafond:24, valeur:6, garnison:38, defense:1.18, terrain:"Glace et blizzards", couleurs:["#ffffff","#bcd9ea","#5b7d94"], desc:"Monde de glace, base cachée parfaite." },
  { nom:"Tatooine", grille:"R-16", x:80.66, y:71.9, etiquette:[11,65], affichage:[-1.67,0.59], plafond:25, valeur:7, garnison:34, defense:0.9, terrain:"Désert aux deux soleils", couleurs:["#ffedb8","#e0aa54","#6b4214"], desc:"Désert de la Bordure Extérieure, repère de contrebandiers." },
  { nom:"Mustafar", grille:"L-19", x:54.38, y:85.04, etiquette:[-13,48], affichage:[-0.77,-0.02], plafond:29, valeur:9, garnison:49, defense:1.12, terrain:"Lave et cendres", couleurs:["#ffd2a1","#d63c14","#2b0500"], desc:"Planète de lave, forteresse sombre." },
  { nom:"Dagobah", grille:"M-19", x:58.76, y:85.04, etiquette:[41,-11], plafond:29, valeur:5, garnison:27, defense:1.15, terrain:"Marais brumeux", couleurs:["#e2f7c8","#6d9e4f","#1e3312"], desc:"Marais brumeux, fort dans la Force." }
];
const OBJECTIF_PLANETES = 16;
// Cadrage de la vue : les 21 planetes occupent x 28-89 / y 28-85 de la grille.
// On zoome l'AFFICHAGE sur cette zone (+ marge) pour remplir le cadre rectangulaire
// pleine largeur. Les vraies coordonnees x/y (grille et trajets en tours) ne changent pas.
const CADRE_VUE = { x0:20.5, x1:97, y0:20.5, y1:97 };
// Position dessinee sur la carte, en % du cadre : vraies coordonnees + ecartement
// visuel eventuel, puis recadrage sur la zone des planetes.
function posAffichage(p) {
  const d = p.affichage || [0, 0];
  return {
    x:(p.x + d[0] - CADRE_VUE.x0) / (CADRE_VUE.x1 - CADRE_VUE.x0) * 100,
    y:(p.y + d[1] - CADRE_VUE.y0) / (CADRE_VUE.y1 - CADRE_VUE.y0) * 100
  };
}

const TACTIQUES = [
  { id:"frontal", nom:"Assaut frontal", desc:"Toute la puissance, face à face. Efficace, coûteux en vies.", mult:1.15, pertes:1.3 },
  { id:"embuscade", nom:"Embuscade", desc:"On frappe par surprise : moins de pertes, effet de choc.", mult:1.05, pertes:0.6 },
  { id:"blocus", nom:"Blocus orbital", desc:"On étrangle la planète depuis l'espace, lentement mais sûrement.", mult:0.95, pertes:0.4 },
  { id:"infiltration", nom:"Infiltration", desc:"Commandos dans l'ombre : risqué, mais peut tout renverser.", mult:1.02, pertes:0.5 }
];
const DEPLOIEMENTS = [
  { id:"petite", nom:"Petite flotte", force:30, cout:10 },
  { id:"moyenne", nom:"Flotte moyenne", force:50, cout:20 },
  { id:"grande", nom:"Grande armada", force:78, cout:35 }
];
const DIFFICULTES = [
  { id:"facile", nom:"Facile", desc:"Pour découvrir la campagne et apprendre les règles.", multEnnemi:0.85, multIA:0.75, agressivite:0.6 },
  { id:"normal", nom:"Normal", desc:"Une vraie guerre équilibrée : chaque choix compte.", multEnnemi:1.15, multIA:0.95, agressivite:0.8 },
  { id:"difficile", nom:"Difficile", desc:"Ennemi agressif, garnisons dures, héros bien employés.", multEnnemi:1.45, multIA:1.2, agressivite:0.95 }
];
const EVENEMENTS = [
  { texte:"Des renforts arrivent d'un monde allié : +20 de flotte.", effet:e=>{e.flotte+=20;} },
  { texte:"Un convoi de ravitaillement est intercepté : -15 crédits.", effet:e=>{e.credits=Math.max(0,e.credits-15);} },
  { texte:"Tempête ionique : les communications sont coupées, le moral baisse.", effet:e=>{e.moral=Math.max(0,e.moral-8);} },
  { texte:"Un discours galvanise les troupes : le moral remonte.", effet:e=>{e.moral=Math.min(100,e.moral+10);} },
  { texte:"Des marchands vendent du matériel au front : +20 crédits.", effet:e=>{e.credits+=20;} },
  { texte:"Un espion ennemi est démasqué dans l'état-major : les plans sont changés en urgence.", effet:e=>{e.moral=Math.max(0,e.moral-5);} },
  { texte:"Des volontaires affluent aux centres de recrutement : +12 de flotte, moral en hausse.", effet:e=>{e.flotte+=12; e.moral=Math.min(100,e.moral+5);} }
];


const BRIEFINGS = {
  "republique":"La République vacille sous les assauts séparatistes. Les clones tiennent les mondes du Noyau, les Jedi mènent les armées, mais chaque planète perdue rapproche la chute de Coruscant.",
  "separatistes":"Les usines de Geonosis produisent sans relâche. La Confédération doit noyer la République sous les droïdes avant que les Jedi ne reprennent l'initiative.",
  "empire":"L'Empire règne par la peur, mais la Rébellion frappe depuis l'ombre. Écrase ses bases cachées et montre à la galaxie qu'aucun monde n'échappe à l'ordre impérial.",
  "rebelles":"La Rébellion n'a ni la flotte ni les crédits de l'Empire. Elle a des héros, des bases secrètes et une chance : frapper juste, conquérir des mondes riches et survivre aux contre-offensives.",
  "nouvelle-republique":"La Nouvelle République doit prouver qu'elle peut protéger la galaxie. Le Premier Ordre grandit dans les Régions Inconnues : il faut le contenir avant qu'Exegol ne devienne le centre d'un nouvel empire.",
  "premier-ordre":"Le Premier Ordre veut terminer l'œuvre de l'Empire. La Résistance tient encore quelques mondes et des héros dangereux : brise-la avant que l'espoir ne rallie la galaxie.",
  "resistance":"La Résistance est minuscule face au Premier Ordre. Chaque crédit, chaque pilote et chaque planète riche comptent. Tiens Ahch-To, rallie des mondes et frappe là où l'ennemi ne t'attend pas.",
  "mandaloriens":"Les clans se rassemblent sous la bannière de Mandalore. Peu nombreux mais redoutables, les guerriers au beskar doivent prendre des mondes riches sans disperser leurs forces.",
  "hutts":"Le Cartel des Hutts ne veut pas gouverner la galaxie : il veut la posséder par l'argent. Le plus riche des camps, mais ses gardes et chasseurs de primes doivent acheter, corrompre et frapper vite avant qu'une vraie armée ne les écrase.",
  "aube-ecarlate":"L'Aube écarlate avance masquée : Maul tire les ficelles, Qi'ra négocie, Dryden Vos sourit. Peu de héros, mais chacun vaut une armée d'ombres : frappe les routes et les capitales avant qu'on comprenne qui t'a trahi.",
  "pyke":"Le Syndicat Pyke vit de l'épice et des routes secrètes. Riche et nombreux, ses convois armés doivent prendre des mondes de passage et tenir les carrefours, car sans routes, pas d'épice, et sans épice, pas de syndicat.",
  "soleil-noir":"Le Soleil Noir est partout : Sénat, bas-fonds, cours des Hutts. Le Prince Xizor veut prouver qu'il vaut l'Empereur. Espions et tueurs d'abord, armées ensuite : corromps les défenses, puis prends les mondes riches."
};
const CLE_SAUVEGARDE = "archives-force-guerre-v4"; // cle conservee : anciennes sauvegardes solo relues
let reglesDepuisGuerre = false;

// ---- Formules pures (simulables en Node) ----
function facteurMoral(moral) { return 0.78 + moral / 250; } // 50 -> 0.98, 75 -> 1.08, 95 -> 1.16
function forceAttaque(opts) {
  const heros = opts.heros || { puissance:1 };
  return opts.deploiement * opts.faction.puissance * opts.faction.nombre *
    opts.tactiqueMult * heros.puissance * facteurMoral(opts.moral);
}
function forceDefense(opts) {
  const heros = opts.herosDefenseur || { puissance:1 };
  // Le heros defenseur ne compte qu'a moitie : il defend, il ne mene pas la charge.
  const bonusHeros = 1 + (heros.puissance - 1) * 0.55;
  return opts.garnison * (opts.defensePlanete || 1) * opts.multCamp * bonusHeros;
}
function probabiliteVictoire(forceAtt, forceDef) {
  const ratio = Math.max(0.05, forceAtt / Math.max(1, forceDef));
  const p = 1 / (1 + Math.exp(-6.2 * Math.log(ratio)));
  return Math.min(0.99, Math.max(0.01, p));
}
function resoudreBataille(opts, rng) {
  const alea = rng || Math.random;
  const fAtt = forceAttaque(opts) * (0.68 + alea() * 0.64);
  const fDef = forceDefense(opts) * (0.72 + alea() * 0.56);
  const victoire = fAtt > fDef;
  const marge = fAtt / Math.max(1, fDef);
  const pertesMult = (opts.tactiquePertes || 1) * ((opts.heros && opts.heros.pertes) || 1);
  const pertesAtt = Math.max(3, fDef * 0.5 * pertesMult * (0.8 + alea() * 0.4) * (victoire ? 1 : 1.25));
  const pertesDef = Math.max(3, fAtt * 0.55 * (0.8 + alea() * 0.4) * (victoire ? 1.15 : 0.85));
  let issue;
  if (victoire && marge > 1.7) issue = "victoire-ecrasante";
  else if (victoire && marge > 1.15) issue = "victoire";
  else if (victoire) issue = "victoire-couteuse";
  else if (marge > 0.82) issue = "defaite-serree";
  else if (marge > 0.55) issue = "defaite";
  else issue = "deroute";
  return { victoire, marge, issue, forceAtt:fAtt, forceDef:fDef, pertesAtt, pertesDef };
}
function distancePlanetes(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function dureeTrajetMs(a, b) {
  // Animation seulement : distance courte ~1,6 s, traversee ~5 s.
  return Math.round(Math.min(5200, 1200 + distancePlanetes(a, b) * 62));
}
// Temps d'attente REEL en tours, selon la distance sur la grille galactique
// (1 case = 4,38 % de carte). Echelle : <= 3 cases = 1 tour (voisines du Noyau),
// <= 5,5 cases = 2 tours, au-dela = 3 tours (traversee de la galaxie).
// Exemples : Coruscant->Alderaan 1,4 case = 1 tour ; Coruscant->Exegol
// 6,3 cases = 3 tours ; Coruscant->Tatooine 9,2 cases = 3 tours.
const MAX_FLOTTES_TRANSIT = 3;
function distanceCases(a, b) { return distancePlanetes(a, b) / 4.38; }
function toursTrajet(a, b) {
  const d = distanceCases(a, b);
  if (d <= 3) return 1;
  if (d <= 5.5) return 2;
  return 3;
}
function positionTransit(flotte, planetes) {
  const de = planetes.find(p => p.nom === flotte.departNom);
  const vers = planetes.find(p => p.nom === flotte.cibleNom);
  if (!de || !vers) return null;
  const restantes = Math.max(0, flotte.tourArrivee - (typeof etat !== "undefined" && etat ? etat.tour : flotte.tourDepart));
  const avance = Math.min(0.92, Math.max(0.08, 1 - restantes / flotte.dureeTours));
  const deA = posAffichage(de), versA = posAffichage(vers);
  return { x:deA.x + (versA.x - deA.x) * avance, y:deA.y + (versA.y - deA.y) * avance, avance, de:deA, vers:versA };
}

// ---- Etat de la partie ----
let etat = null;
let factionChoisie = null;
let factionEnnemieChoisie = null;
let modeChoisi = "solo";
let etapeChoix = "modes";
let difficulteChoisie = DIFFICULTES[1];
let cible = null, departChoisi = null, tactiqueChoisie = TACTIQUES[0], deploiementChoisi = DEPLOIEMENTS[1];
let herosChoisi = null;
let enBataille = false;
let phaseBataille = null; // "arrivees" (debut de tour) ou "tour" (attaque / fin de tour deja lancee)
let finTourEnFile = false; // clic Fin du tour pendant une bataille d'arrivees : execute juste apres
let descendreRapportApresSequence = false; // Fin du tour / offensive : on descend au rapport a la fin
let messageFinTourAffiche = false;
let renfortFaitCeTour = false; // un renforcement par tour, puis Fin du tour pour valider

const $ = id => document.getElementById(id);

// Bouton Fin du tour : disponible TOUT LE TEMPS pendant le tour du joueur.
// Jamais desactive, sauf partie terminee. Pendant une bataille deja lancee,
// il reste cliquable : libelle explicite, clic mis en file (arrivees de debut
// de tour) ou explique proprement (tour deja en train de se terminer).
function majBoutonsFinTour() {
  const fini = !!(etat && etat.fini);
  const libelle = fini ? "Partie terminée"
    : enBataille ? (finTourEnFile ? "Bataille en cours… ⏭ Fin du tour en file ✓" : "Bataille en cours… ⏭ Fin du tour après")
    : "⏭ Fin du tour";
  ["bouton-passer", "bouton-fin-tour-haut"].forEach(id => {
    const b = $(id);
    if (!b) return;
    b.disabled = fini;
    b.textContent = libelle;
    b.title = fini ? "La partie est terminée."
      : enBataille ? "Bataille en cours : clique pour mettre la fin du tour en file, elle partira dès la bataille terminée."
      : "Termine ton tour sans attaquer : revenu encaissé, flottes en transit avancées.";
  });
}
function debutBataille(phase) {
  enBataille = true;
  phaseBataille = phase;
  messageFinTourAffiche = false;
}
// Reactivation garantie apres toute sequence, puis execution d'une fin de
// tour mise en file pendant les arrivees de debut de tour.
async function terminerSequenceBataille() {
  enBataille = false;
  phaseBataille = null;
  const enFile = finTourEnFile;
  finTourEnFile = false;
  afficherTout();
  if (enFile && etat && !etat.fini) { await terminerTourSansAttaquer(); return; }
  // Seul defilement automatique en partie, demande par Nicolas : apres
  // Fin du tour ou une offensive, une fois cinematiques et tour IA termines,
  // l'ecran descend en douceur vers le rapport de bataille.
  if (descendreRapportApresSequence) {
    descendreRapportApresSequence = false;
    descendreVersRapport();
  }
}
// Descente douce vers le rapport (ou l'ecran de fin si la guerre est finie).
// Mouvement reduit demande : saut direct, sans animation.
function descendreVersRapport() {
  const cible = etat && etat.fini && $("ecran-fin") && !$("ecran-fin").hidden
    ? $("ecran-fin") : $("rapport-guerre");
  if (!cible) return;
  requestAnimationFrame(() => {
    cible.scrollIntoView({ behavior: mouvementReduit() ? "auto" : "smooth", block: "start" });
  });
}
async function terminerTourSansAttaquer() {
  if (!etat || enBataille || etat.fini) return;
  if (typeof sonProduit === "function") sonProduit("tour");
  if (typeof toastProduit === "function") toastProduit(etat.mode === "duo" ? "Tour terminé : passage au joueur suivant." : "Tour terminé : l'IA joue, puis le rapport s'affiche.");
  descendreRapportApresSequence = true;
  journal(`⏭ Fin du tour ${etat.tour} pour ${etiquetteCamp(indexActif())} : les positions sont tenues, les vaisseaux réparés, le revenu des planètes encaissé et les flottes en transit avancent.`, "journal-evenement");
  noterHistorique(`⏭ ${etiquetteCamp(indexActif())} termine le tour ${etat.tour} sans attaquer.`, "journal-evenement");
  debutBataille("tour");
  try { afficherTout(); await finDeTour(); }
  catch (e) { journal("⚠ Interruption en fin de tour, le front est stabilisé : à toi de jouer.", "journal-evenement"); }
  finally { await terminerSequenceBataille(); }
}
function demanderFinDuTour() {
  if (!etat || etat.fini) return;
  if (!enBataille) { terminerTourSansAttaquer(); return; }
  if (phaseBataille === "arrivees") {
    if (!finTourEnFile) {
      finTourEnFile = true;
      journal("⏭ Fin du tour mise en file : elle partira automatiquement dès la bataille en cours terminée.", "journal-evenement");
    }
    majBoutonsFinTour();
    return;
  }
  // Attaque ou fin de tour deja lancee (contre-offensive IA comprise) :
  // le tour se termine deja, on explique au lieu de bloquer ou de doubler.
  if (!messageFinTourAffiche) {
    messageFinTourAffiche = true;
    journal("⏭ Ton tour est déjà en train de se terminer (bataille / contre-offensive en cours) : le bouton Fin du tour redevient actif dès ton prochain tour, rien n'est bloqué.", "journal-evenement");
  }
  majBoutonsFinTour();
}
const hasard = (min, max) => min + Math.random() * (max - min);
const entier = n => Math.round(n).toLocaleString("fr-FR");
const choixHasard = arr => arr[Math.floor(Math.random() * arr.length)];

function journal(texte, classe) {
  const p = document.createElement("p");
  if (classe) p.className = classe;
  p.textContent = texte;
  const zone = $("journal");
  zone.appendChild(p);
  while (zone.children.length > 600 && zone.firstChild && zone.firstChild.remove) zone.firstChild.remove();
  zone.scrollTop = zone.scrollHeight;
}
function attendre(ms) { return new Promise(r => setTimeout(r, ms)); }
function remonterALaCarte() {
  const carte = $("carte-guerre");
  if (carte) carte.scrollIntoView({ behavior:"smooth", block:"start" });
}
const mouvementReduit = () =>
  (typeof mouvementReduitProduit === "function" && mouvementReduitProduit()) ||
  (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
let minuteurHaloEtape = null;
function defilerVersEtape(id) {
  const section = $(id);
  if (!section) return;
  // Apres le re-rendu des grilles : la section existe dans sa forme finale.
  requestAnimationFrame(() => {
    section.scrollIntoView({ behavior: mouvementReduit() ? "auto" : "smooth", block:"start" });
    section.classList.remove("etape-surlignee");
    void section.offsetWidth; // relance l'animation du halo
    section.classList.add("etape-surlignee");
    clearTimeout(minuteurHaloEtape);
    minuteurHaloEtape = setTimeout(() => section.classList.remove("etape-surlignee"), 2000);
  });
}

function couleurVariante(hex) {
  const n = parseInt(hex.slice(1), 16);
  const melange = c => Math.round(c + (255 - c) * 0.45);
  const r = melange((n >> 16) & 255), g = melange((n >> 8) & 255), b = melange(n & 255);
  return "#" + [r,g,b].map(c => c.toString(16).padStart(2,"0")).join("");
}
function factionEffective(faction, index, miroir) {
  return miroir && index === 1 ? { ...faction, couleur:couleurVariante(faction.couleur) } : faction;
}
function indexActif() { return etat && etat.mode === "duo" ? etat.joueurActif - 1 : 0; }
function campActif() { return etat.camps[indexActif()]; }
function campAutre() { return etat.camps[1 - indexActif()]; }
function propCamp(index) { return index === 0 ? "joueur" : "ennemi"; }
function etiquetteCamp(index) {
  const camp = etat.camps[index];
  if (etat.mode === "duo") return `Joueur ${index + 1} (${camp.faction.nom})`;
  return etat.miroir ? `${camp.faction.nom} ${index === 0 ? "(toi)" : "(IA)"}` : camp.faction.nom;
}
function territoiresCamp(index) { return etat.planetes.filter(p => p.proprietaire === propCamp(index)).length; }
function revenuCamp(index) { return etat.planetes.filter(p => p.proprietaire === propCamp(index)).reduce((s,p) => s + p.valeur, 0); }

function carteFactionHTML(f) {
  return `<strong><span class="pastille-camp" style="background:${f.couleur}"></span>${f.nom}</strong>
      <span>Départ lore : ${f.depart.join(", ")} (★ ${f.capitale}) · réserves : ${f.reserves.join(", ")}</span>
      <span>${f.desc}</span>
      <span class="forces">Forces : ${f.unites.join(", ")}.</span>
      <span class="forces">Héros : ${f.heros.map(h => h.nom).join(" · ")}</span>
      <span class="forces">Tactique spéciale : ${f.speciale.nom} — ${f.speciale.desc} (${f.speciale.cout} crédits)</span>
      <span class="stats-faction"><span>◈ ${f.credits} crédits</span><span>Flotte ${f.flotte}</span><span>Moral ${f.moral}%</span></span>`;
}
function afficherMenuModes(defiler) {
  etapeChoix = "modes";
  const menu = $("menu-modes"), etape = $("etape-factions");
  if (menu) menu.hidden = false;
  if (etape) etape.hidden = true;
  afficherFactions();
  afficherReprise();
  if (defiler && menu) menu.scrollIntoView({ behavior:"smooth", block:"start" });
}
function afficherChoixFactions(defiler) {
  etapeChoix = "factions";
  const menu = $("menu-modes"), etape = $("etape-factions");
  if (menu) menu.hidden = true;
  if (etape) etape.hidden = false;
  afficherFactions();
  if (defiler && etape) etape.scrollIntoView({ behavior:"smooth", block:"start" });
}
function afficherFactions() {
  const modeZone = $("choix-mode");
  if (modeZone) {
    modeZone.innerHTML = "";
    [["solo","👤","Solo — contre l'IA","Tu commandes ton camp, l'ordinateur commande l'autre.",
      "Choisis ta faction, celle d'en face et la difficulté (Facile, Normal ou Difficile). L'IA contre-attaque entre tes tours et lance ses flottes, qui mettent elles aussi 1 à 3 tours à arriver.",
      "Jouer en solo →"],
     ["duo","👥","À deux joueurs — même écran","Deux commandants, un seul écran, chacun son tour.",
      "Le Joueur 1 et le Joueur 2 choisissent chacun leur faction, avec leurs propres crédits, flotte, moral et héros. Aucune IA, aucune difficulté : un écran de passage cache la carte entre vos tours.",
      "Jouer à deux →"]].forEach(([id,icone,nom,accroche,desc,action]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carte-mode-guerre carte-mode-" + id + (modeChoisi === id ? " choisi" : "");
      b.setAttribute("aria-pressed", modeChoisi === id ? "true" : "false");
      b.innerHTML = `<span class="icone-mode-guerre" aria-hidden="true">${icone}</span><strong>${nom}</strong><span class="accroche-mode-guerre">${accroche}</span><span>${desc}</span><span class="action-mode-guerre">${action}</span>`;
      b.addEventListener("click", () => { modeChoisi = id; afficherChoixFactions(true); });
      modeZone.appendChild(b);
    });
  }
  const titreEnnemi = $("titre-faction-ennemie");
  if (titreEnnemi) titreEnnemi.textContent = modeChoisi === "duo"
    ? "2. Faction du Joueur 2" : "2. Choisis la faction ennemie (aucun duel imposé)";
  const resume = $("resume-mode");
  if (resume) resume.innerHTML = modeChoisi === "duo"
    ? "<strong>Mode choisi : À deux joueurs</strong> — même écran, chacun son tour, sans IA."
    : "<strong>Mode choisi : Solo</strong> — contre l'IA, avec choix de la difficulté.";
  const etapeDiff = $("etape-difficulte");
  if (etapeDiff) etapeDiff.hidden = modeChoisi === "duo";
  const remplir = (idGrille, choisie, choisir, options) => {
    const grille = $(idGrille);
    if (!grille) return;
    grille.innerHTML = "";
    const opts = options || {};
    (opts.liste || FACTIONS).forEach(f => {
      const b = document.createElement("button");
      b.type = "button";
      const miroir = opts.miroirDe && f === opts.miroirDe;
      b.className = "carte-faction-guerre" + (choisie === f ? " choisie" : "") + (miroir ? " carte-miroir" : "");
      b.style.setProperty("--couleur-faction", f.couleur);
      b.innerHTML = carteFactionHTML(f) + (miroir
        ? `<span class="mention-guerre-civile">⚔ Même faction que le Joueur 1 — guerre civile (duel miroir)</span>` : "");
      b.addEventListener("click", () => {
        choisir(f);
        afficherFactions();
        if (opts.defilerVers) defilerVersEtape(opts.defilerVers);
      });
      grille.appendChild(b);
    });
  };
  remplir("grille-factions", factionChoisie, f => { factionChoisie = f; },
    { defilerVers:"section-faction-ennemie" });
  // Ennemis : toutes les autres factions d'abord, la meme que le Joueur 1 en
  // dernier (duel miroir / guerre civile toujours possible).
  const ennemiesTriees = factionChoisie
    ? [...FACTIONS.filter(f => f !== factionChoisie), factionChoisie]
    : FACTIONS;
  remplir("grille-factions-ennemie", factionEnnemieChoisie, f => { factionEnnemieChoisie = f; },
    { liste:ennemiesTriees, miroirDe:factionChoisie, defilerVers:"section-etape-finale" });
  const miroir = $("note-miroir");
  if (miroir) miroir.textContent = factionChoisie && factionChoisie === factionEnnemieChoisie
    ? "Duel miroir autorisé : le second camp aura une teinte plus claire de la même couleur et prendra ses planètes de réserve lore."
    : "Tous les duels sont possibles : Empire contre République, Empire contre Séparatistes, Cartel des Hutts contre Aube écarlate, Pyke contre Soleil Noir, qui tu veux…";
  const diff = $("choix-difficulte");
  diff.innerHTML = "";
  DIFFICULTES.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix bouton-difficulte" + (difficulteChoisie === d ? " choisi" : "");
    b.disabled = modeChoisi === "duo";
    b.innerHTML = `<strong>${d.nom}</strong><span>${modeChoisi === "duo" ? "Sans IA : la difficulté ne s'applique pas." : d.desc}</span>`;
    b.addEventListener("click", () => {
      difficulteChoisie = d;
      afficherFactions();
      defilerVersEtape("section-etape-finale");
    });
    diff.appendChild(b);
  });
  const bouton = $("bouton-commencer");
  bouton.disabled = !(factionChoisie && factionEnnemieChoisie);
  if (factionChoisie) {
    document.documentElement.style.setProperty("--couleur-joueur", factionChoisie.couleur);
    bouton.style.background = factionChoisie.couleur;
    bouton.style.borderColor = factionChoisie.couleur;
    bouton.style.color = "#050505";
  }
  if (factionEnnemieChoisie)
    document.documentElement.style.setProperty("--couleur-ennemi",
      factionChoisie === factionEnnemieChoisie ? couleurVariante(factionEnnemieChoisie.couleur) : factionEnnemieChoisie.couleur);
}

function preparerHeros(faction) {
  return faction.heros.map(h => ({ ...h, indisponible:0, mort:false, blessureTour:null, enTransit:false }));
}
function herosDisponibles(liste) { return liste.filter(h => !h.mort && h.indisponible <= 0 && !h.enTransit); }

function nouvelleCampagne(options) {
  const opts = options || {};
  const base1 = factionChoisie;
  const base2 = factionEnnemieChoisie || FACTIONS.find(x => x.id === base1.rival);
  const miroir = base1 === base2;
  const f = factionEffective(base1, 0, miroir);
  const rival = factionEffective(base2, 1, miroir);
  const planetes = PLANETES.map(p => ({ ...p, proprietaire:"neutre", garnisonActuelle:p.garnison }));
  // Departs lore des deux camps choisis, sans chevauchement : en cas de conflit
  // (meme capitale/planete ou duel miroir), le second camp prend ses reserves lore.
  const parNom = nom => planetes.find(p => p.nom === nom);
  const installerDepart = (faction, prop, garnisonCapitale, garnisons) => {
    const choisies = [];
    [...faction.depart, ...faction.reserves].forEach(nom => {
      if (choisies.length >= 3) return;
      const p = parNom(nom);
      if (p && p.proprietaire === "neutre") choisies.push(p);
    });
    choisies.forEach((p, i) => {
      p.proprietaire = prop;
      p.garnisonActuelle = i === 0 ? garnisonCapitale : garnisons[i - 1];
    });
    return choisies[0];
  };
  const capJoueur = installerDepart(f, "joueur", 85, [52, 46]);
  const capEnnemi = installerDepart(rival, "ennemi", 90, [58, 52]);
  capJoueur.capitaleJoueur = true;
  capEnnemi.capitaleEnnemi = true;
  const creerCamp = (faction, capitale) => ({ faction, capitale,
    heros:preparerHeros(faction), flotte:faction.flotte, moral:faction.moral,
    credits:faction.credits, victoires:0, victoiresSuite:0 });
  etat = { mode:modeChoisi, joueurActif:1, miroir,
    camps:[creerCamp(f, capJoueur), creerCamp(rival, capEnnemi)],
    faction:f, rival, planetes, capJoueur, capEnnemi, tour:1, fini:false,
    batailles:0, historique:[], flottesTransit:[], prochainIdFlotte:1 };
  etat.herosJoueur = etat.camps[0].heros;
  etat.herosEnnemi = etat.camps[1].heros;
  cible = null; departChoisi = null; enBataille = false; phaseBataille = null; finTourEnFile = false; renfortFaitCeTour = false;
  herosChoisi = etat.camps[0].heros[0];
  tactiqueChoisie = TACTIQUES[0]; deploiementChoisi = DEPLOIEMENTS[1];
  document.documentElement.style.setProperty("--couleur-joueur", f.couleur);
  document.documentElement.style.setProperty("--couleur-ennemi", rival.couleur);
  $("ecran-choix").hidden = true;
  $("ecran-fin").hidden = true;
  $("ecran-guerre").hidden = true;
  $("ecran-regles").hidden = true;
  const passage = $("ecran-passage"); if (passage) passage.hidden = true;
  $("journal").innerHTML = "";
  const depart1 = planetes.filter(p => p.proprietaire === "joueur").map(p => p.nom).join(", ");
  const depart2 = planetes.filter(p => p.proprietaire === "ennemi").map(p => p.nom).join(", ");
  journal(`— ${etat.mode === "duo" ? "Duel à deux joueurs" : "Campagne solo"} : ${etiquetteCamp(0)} contre ${etiquetteCamp(1)} —`, "journal-titre");
  journal(`La guerre éclate. ${etiquetteCamp(0)} tient ${depart1} (capitale ★ ${capJoueur.nom}) ; ${etiquetteCamp(1)} tient ${depart2} (capitale ★ ${capEnnemi.nom}). Objectif : ${OBJECTIF_PLANETES} planètes sur ${planetes.length}, dont la capitale adverse.`);
  journal(etat.mode === "duo"
    ? "Joueur 1 commence. À la fin de chaque tour, un écran de passage cachera la carte avant de donner la main à l'autre joueur."
    : "Choisis une planète, un héros, une tactique : ta flotte mettra 1, 2 ou 3 tours à arriver selon la distance, puis l'IA jouera pendant le trajet.");
  afficherTout();
  if (opts.sansRegles) $("ecran-guerre").hidden = false;
  else afficherRegles(false);
  sauvegarderPartie();
}

// ---- Histoire alternative : justification de CHAQUE duel possible ----
const BORDS = { "republique":"lumiere", "rebelles":"lumiere", "nouvelle-republique":"lumiere", "resistance":"lumiere",
  "separatistes":"obscur", "empire":"obscur", "premier-ordre":"obscur",
  "mandaloriens":"independant", "hutts":"crime", "aube-ecarlate":"crime", "pyke":"crime", "soleil-noir":"crime" };
const DUELS_CANON = {
  "republique|separatistes":"C'est la Guerre des Clones des films : la République et ses Jedi contre la Confédération et ses droïdes, pendant que Sidious manipule les deux camps.",
  "separatistes|republique":"C'est la Guerre des Clones des films : la Confédération refuse la tutelle de Coruscant et lance ses armées de droïdes contre les clones et les Jedi.",
  "empire|rebelles":"C'est la guerre civile galactique des films : l'Empire traque l'Alliance rebelle de base cachée en base cachée.",
  "rebelles|empire":"C'est la guerre civile galactique des films : une poignée de rebelles ose défier les destroyers de l'Empire.",
  "premier-ordre|resistance":"C'est le duel de la postlogie : le Premier Ordre veut éteindre la Résistance de Leia avant que l'espoir ne rallie la galaxie.",
  "resistance|premier-ordre":"C'est le duel de la postlogie : la Résistance, minuscule, tient tête aux légions du Premier Ordre et au fantôme de Palpatine.",
  "nouvelle-republique|premier-ordre":"Après Endor, la Nouvelle République découvre trop tard la menace du Premier Ordre dans les Régions Inconnues : cette fois, elle déclare la guerre la première.",
  "premier-ordre|nouvelle-republique":"Le Premier Ordre frappe la Nouvelle République avant Hosnian Prime : la guerre que les films n'ont montrée qu'en ruines commence ici pour de vrai.",
  "mandaloriens|empire":"L'Empire a purgé Mandalore : les clans survivants reprennent les armes pour venger la Nuit des Mille Larmes.",
  "empire|mandaloriens":"L'Empire veut le beskar et des guerriers dociles : il vient terminer la purge de Mandalore.",
  "republique|empire":"Et si l'Empire était né trop tôt ? Palpatine proclame l'Empire alors que la République et ses Jedi tiennent encore Coruscant : la République contre son propre avenir.",
  "empire|republique":"Et si l'Empire était né trop tôt ? Les légions impériales affrontent la République et l'Ordre Jedi qu'elles étaient censées remplacer.",
  "separatistes|empire":"Et si les Séparatistes avaient refusé de s'éteindre ? L'ordre de désactivation des droïdes n'arrive jamais : Grievous, Dooku et Sidious lancent la Confédération contre l'Empire naissant, pendant que Palpatine manipule les deux camps.",
  "empire|separatistes":"Et si les Séparatistes avaient refusé de s'éteindre ? L'Empire doit conquérir par les armes une Confédération qui n'a jamais déposé les siennes, et Sidious joue les deux tableaux.",
  "rebelles|resistance":"Et si les héros d'hier rencontraient leurs héritiers ? Deux rébellions, une seule galaxie : Luke, Leia et Han d'un côté, Rey, Finn et Poe de l'autre, et un seul drapeau de l'espoir à porter.",
  "resistance|rebelles":"Et si les héritiers défiaient les héros d'hier ? La Résistance de Rey et Poe contre l'Alliance de Luke et Leia : deux rébellions, une seule galaxie, et la question de savoir qui incarne vraiment l'espoir."
};
function texteHistoireAlternative(f1, f2, cap1, cap2) {
  const h1 = f1.heros[0].nom, h2 = f2.heros[0].nom;
  const cle = f1.id + "|" + f2.id;
  let coeur;
  if (f1.id === f2.id) {
    coeur = `Et si ${f1.nom} se déchirait de l'intérieur ? Deux factions rivales revendiquent le même héritage, le même drapeau et la même capitale : guerre civile fratricide, ${h1} contre son double, et un seul camp survivra pour porter le nom.`;
  } else if (DUELS_CANON[cle]) {
    coeur = DUELS_CANON[cle].startsWith("Et si") ? DUELS_CANON[cle] : "Et si… ? " + DUELS_CANON[cle];
  } else if (BORDS[f1.id] === "lumiere" && BORDS[f2.id] === "lumiere") {
    coeur = `Et si les défenseurs de la galaxie se disputaient son avenir ? ${f1.nom} et ${f2.nom} veulent tous deux la liberté, mais pas la même : choc des générations et des méthodes, ${h1} face à ${h2}, chacun persuadé d'être le vrai héritier de l'espoir.`;
  } else if (BORDS[f1.id] === "obscur" && BORDS[f2.id] === "obscur") {
    coeur = `Et si les tyrans se dévoraient entre eux ? ${f1.nom} refuse de céder la galaxie à ${f2.nom} : succession Sith, armées de la peur contre armées de la peur, et ${h1} qui doit briser ${h2} avant que l'autre ne le fasse.`;
  } else if (f1.id === "mandaloriens" || f2.id === "mandaloriens") {
    const autre = f1.id === "mandaloriens" ? f2 : f1;
    coeur = `Et si les clans déclaraient la guerre pour Mandalore ? ${autre.nom} cherche à contrôler les routes, le beskar ou les guerriers mandaloriens ; les clans répondent comme toujours : par les armes, jetpacks au dos, ${h1} face à ${h2}.`;
  } else if (BORDS[f1.id] === "crime" && BORDS[f2.id] === "crime") {
    coeur = `Et si la guerre des cartels embrasait la galaxie ? ${f1.nom} et ${f2.nom} se disputent les routes de contrebande, l'épice, les primes et les mondes qui paient : pas d'idéologie, pas de Force, juste l'argent et la peur, ${h1} face à ${h2}, et un seul syndicat survivra pour taxer la Bordure Extérieure.`;
  } else if (BORDS[f1.id] === "crime" || BORDS[f2.id] === "crime") {
    const crime = BORDS[f1.id] === "crime" ? f1 : f2;
    const autre = crime === f1 ? f2 : f1;
    const enjeu = { "hutts":"briser le palais de Jabba et ses primes", "aube-ecarlate":"démasquer le syndicat fantôme de Maul", "pyke":"couper les routes de l'épice de Kessel", "soleil-noir":"purger les réseaux du Prince Xizor" }[crime.id];
    coeur = `Et si ${autre.nom} déclarait la guerre au crime organisé ? Il faut ${enjeu} ; ${crime.nom} répond par la corruption, les chasseurs de primes et les trahisons, ${h1} face à ${h2}.`;
  } else {
    coeur = `Et si deux époques de la galaxie se rencontraient sur le champ de bataille ? ${f1.nom}, menée par ${h1}, affronte ${f2.nom} et ${h2} : un duel que les films n'ont jamais montré, où chaque camp découvre les armes et les héros d'un autre âge.`;
  }
  return `${coeur} Au premier rang : ${h1} pour ${f1.nom}, ${h2} pour ${f2.nom}. Tout se jouera entre ${cap1} et ${cap2} : qui tiendra les capitales tiendra la galaxie.`;
}

function texteBriefing() {
  if (!etat) return "";
  const c1 = etat.camps[0], c2 = etat.camps[1], f = c1.faction, r = c2.faction;
  const depart1 = etat.planetes.filter(p => p.proprietaire === "joueur").map(p => p.nom).join(", ");
  const depart2 = etat.planetes.filter(p => p.proprietaire === "ennemi").map(p => p.nom).join(", ");
  const modeTxt = etat.mode === "duo" ? "à deux joueurs, même écran, sans IA" : `solo contre l'IA, difficulté ${difficulteChoisie.nom}`;
  return `<p><strong style="color:${f.couleur}">${etiquetteCamp(0)}</strong> contre <strong style="color:${r.couleur}">${etiquetteCamp(1)}</strong> — ${modeTxt}.</p>
    <p class="histoire-alternative">${texteHistoireAlternative(f, r, c1.capitale.nom, c2.capitale.nom)}</p>
    <p>${BRIEFINGS[f.id] || f.desc}</p><p>${BRIEFINGS[r.id] || r.desc}</p>
    <p>${etiquetteCamp(0)} part de <strong>${depart1}</strong> (capitale ★ ${c1.capitale.nom}), héros : ${f.heros.map(h => h.nom).join(", ")}. ${etiquetteCamp(1)} tient <strong>${depart2}</strong> (capitale ★ ${c2.capitale.nom}), héros : ${r.heros.map(h => h.nom).join(", ")}.</p>
    <p>Trésors de départ : <strong>◈ ${entier(c1.credits)} crédits</strong> contre <strong>◈ ${entier(c2.credits)}</strong>, puis chaque camp reçoit le revenu de ses planètes à la fin de son tour (+${revenuCamp(0)} / +${revenuCamp(1)} au départ). Objectif : ${OBJECTIF_PLANETES} planètes sur ${etat.planetes.length}, dont la capitale adverse.</p>`;
}
function afficherRegles(depuisGuerre) {
  reglesDepuisGuerre = !!depuisGuerre;
  const briefing = $("briefing-campagne");
  if (briefing) briefing.innerHTML = texteBriefing();
  $("ecran-choix").hidden = true;
  $("ecran-guerre").hidden = true;
  $("ecran-regles").hidden = false;
  $("bouton-a-la-guerre").textContent = reglesDepuisGuerre ? "Retour à la guerre" : "À la guerre";
  $("bouton-retour-choix").hidden = reglesDepuisGuerre;
  $("ecran-regles").scrollIntoView({ behavior:"smooth", block:"start" });
}
function conseilStratege() {
  if (!etat || etat.fini) return "";
  const camp = campActif(), autre = campAutre(), prop = propCamp(indexActif());
  const prefixe = etat.mode === "duo" ? `Conseil pour le Joueur ${etat.joueurActif}` : "Conseil du stratège";
  if (camp.capitale.garnisonActuelle < 55)
    return `⚠ ${prefixe} : ta capitale ${camp.capitale.nom} est affaiblie (garnison ${entier(camp.capitale.garnisonActuelle)}). Renforce-la ou évite de partir trop loin.`;
  if (camp.credits < 10)
    return `◈ ${prefixe} : trésor presque vide (${entier(camp.credits)} crédits). Tiens tes positions pour encaisser +${revenuCamp(indexActif())} crédits, ou vise une planète riche avec une petite flotte.`;
  if (camp.moral < 35)
    return `♥ ${prefixe} : le moral est bas (${entier(camp.moral)}%). Cherche une victoire jouable et un héros qui remonte le moral.`;
  if (camp.flotte < 35)
    return `${prefixe} : ta flotte est entamée (${entier(camp.flotte)}). Répare en tenant tes positions et choisis des tactiques économes.`;
  const enRoute = (etat.flottesTransit || []).filter(fl => fl.campIndex === indexActif());
  if (enRoute.length >= MAX_FLOTTES_TRANSIT)
    return `▲ ${prefixe} : ${MAX_FLOTTES_TRANSIT} flottes sont déjà en transit (${enRoute.map(fl => fl.cibleNom + " au tour " + fl.tourArrivee).join(", ")}). Renforce ou tiens tes positions en attendant leurs arrivées.`;
  const blesses = camp.heros.filter(h => !h.mort && h.indisponible > 0);
  if (blesses.length)
    return `✚ ${prefixe} : ${blesses.map(h => h.nom).join(", ")} récupère. Adapte ta tactique au héros disponible.`;
  if (cible && cible.proprietaire !== prop) {
    const est = estimationCible();
    if (est && est.chance < 0.4)
      return `${prefixe} : ${cible.nom} semble très risquée (~${Math.round(est.chance * 100)}%). Renforce ton déploiement ou commence par une planète plus faible et riche.`;
    if (est && est.tours >= 2)
      return `▲ ${prefixe} : ${cible.nom} est à ${est.tours} tours de trajet (arrivée au tour ${est.tourArrivee}). Pendant l'attente, sa garnison se renforcera d'environ +${entier(est.renfortEstime)} et l'adversaire pourra réagir : estimation à l'arrivée ~${Math.round(est.chanceArrivee * 100)}% contre ~${Math.round(est.chance * 100)}% aujourd'hui. Pars plus fort, ou vise plus près.`;
    if (est && est.chance >= 0.75)
      return `${prefixe} : ${cible.nom} est favorable (~${Math.round(est.chance * 100)}%), à ${est.tours} tour de trajet, et rapportera ${cible.valeur} crédits/tour.`;
  }
  if (territoiresCamp(indexActif()) >= OBJECTIF_PLANETES - 2 && autre.capitale.proprietaire !== prop)
    return `${prefixe} : la victoire approche. Prépare une grande armada et ton meilleur héros pour ${autre.capitale.nom}, sans laisser ta capitale sans défense.`;
  const riches = etat.planetes.filter(p => p.proprietaire !== prop).sort((a,b) => b.valeur - a.valeur)[0];
  if (!riches) return `${prefixe} : toute la galaxie est à toi. La guerre est gagnée.`;
  return `${prefixe} : ${camp.faction.nom} reçoit +${revenuCamp(indexActif())} crédits/tour. Pour te ravitailler, vise des mondes riches comme ${riches.nom} (${riches.valeur} crédits/tour), en vérifiant l'estimation.`;
}
function sauvegarderPartie() {
  if (typeof localStorage === "undefined" || !etat || etat.fini) return;
  try {
    const data = {
      version:8, renfortFaitCeTour:!!renfortFaitCeTour, mode:etat.mode, joueurActif:etat.joueurActif, flottesTransit:etat.flottesTransit || [], prochainIdFlotte:etat.prochainIdFlotte || 1,
      factionId:etat.camps[0].faction.id, factionEnnemieId:etat.camps[1].faction.id,
      difficulteId:difficulteChoisie.id, tour:etat.tour, batailles:etat.batailles,
      camps:etat.camps.map(c => ({ flotte:c.flotte, moral:c.moral, credits:c.credits,
        victoires:c.victoires, victoiresSuite:c.victoiresSuite,
        heros:c.heros.map(h => ({ nom:h.nom, indisponible:h.indisponible, mort:!!h.mort, blessureTour:h.blessureTour, blessureCamp:h.blessureCamp, enTransit:!!h.enTransit })) })),
      historique:etat.historique,
      journalHtml:$("journal") ? $("journal").innerHTML : "",
      cibleNom:cible ? cible.nom : null, departNom:departChoisi ? departChoisi.nom : null,
      tactiqueId:tactiqueChoisie.id, deploiementId:deploiementChoisi.id,
      herosNom:herosChoisi ? herosChoisi.nom : null,
      planetes:etat.planetes.map(p => ({ nom:p.nom, proprietaire:p.proprietaire,
        garnisonActuelle:p.garnisonActuelle, capitaleJoueur:!!p.capitaleJoueur, capitaleEnnemi:!!p.capitaleEnnemi }))
    };
    localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify(data));
  } catch (e) { /* sauvegarde indisponible : le jeu continue sans bloquer */ }
}
function migrerIdFaction(id) { return id === "syndicats" ? "hutts" : id; } // ancienne faction unique -> Cartel des Hutts
function lireSauvegarde() {
  try {
    const brut = localStorage.getItem(CLE_SAUVEGARDE);
    if (!brut) return null;
    const data = JSON.parse(brut);
    if (data) { data.factionId = migrerIdFaction(data.factionId); data.factionEnnemieId = migrerIdFaction(data.factionEnnemieId); }
    return data;
  } catch (e) { return null; }
}
function effacerSauvegarde() {
  try { localStorage.removeItem(CLE_SAUVEGARDE); } catch (e) {}
  afficherReprise();
}
function afficherReprise() {
  const zone = $("reprise-partie");
  if (!zone) return;
  const data = lireSauvegarde();
  // Sauvegardes d'avant la correction du clic planete / des tours bloques :
  // elles peuvent contenir un etat coince, on les efface tout seul avec un mot clair.
  let brutPresent = false;
  try { brutPresent = !!localStorage.getItem(CLE_SAUVEGARDE); } catch (e) {}
  if (brutPresent && (!data || data.version !== 8)) {
    try { localStorage.removeItem(CLE_SAUVEGARDE); } catch (e) {}
    zone.hidden = false;
    zone.innerHTML = `<strong>Ancienne sauvegarde effacée</strong>
      <span>Ta partie sauvegardée venait d'une version cassée du jeu (tours bloqués), elle a été effacée automatiquement pour repartir propre. Choisis ton mode ci-dessous et lance une nouvelle guerre : tout fonctionne maintenant.</span>`;
    return;
  }
  if (!data || !FACTIONS.some(f => f.id === data.factionId) || !Number.isFinite(data.tour) || data.tour < 1 || !Array.isArray(data.planetes) || data.planetes.length !== PLANETES.length || !data.planetes.every(sp => sp && PLANETES.some(pl => pl.nom === sp.nom))) { zone.hidden = true; zone.innerHTML = ""; return; }
  const f = FACTIONS.find(x => x.id === data.factionId);
  const rival = FACTIONS.find(x => x.id === data.factionEnnemieId) || FACTIONS.find(x => x.id === f.rival);
  const diff = DIFFICULTES.find(d => d.id === data.difficulteId) || DIFFICULTES[1];
  const nb = (data.planetes || []).filter(p => p.proprietaire === "joueur").length;
  const creditsSauves = data.camps && data.camps[0] ? data.camps[0].credits : data.credits;
  const modeTxt = data.mode === "duo" ? `à deux joueurs, au tour du Joueur ${data.joueurActif || 1}` : diff.nom;
  zone.hidden = false;
  zone.style.setProperty("--couleur-faction", f.couleur);
  zone.innerHTML = `<strong>Partie sauvegardée</strong>
    <span><span class="pastille-camp" style="background:${f.couleur}"></span>${f.nom} contre ${rival.nom} — ${modeTxt}, tour ${data.tour}, ${nb} planètes, ◈ ${entier(creditsSauves || 0)} crédits.</span>
    <span class="rangee-boutons"><button type="button" id="bouton-reprendre" class="bouton-guerre">Reprendre la guerre</button>
    <button type="button" id="bouton-effacer-sauvegarde" class="bouton-guerre bouton-secondaire">Effacer la sauvegarde</button></span>`;
  $("bouton-reprendre").addEventListener("click", () => restaurerPartie(data));
  $("bouton-effacer-sauvegarde").addEventListener("click", effacerSauvegarde);
}
function restaurerPartie(data) {
  factionChoisie = FACTIONS.find(f => f.id === data.factionId);
  factionEnnemieChoisie = FACTIONS.find(f => f.id === data.factionEnnemieId)
    || FACTIONS.find(f => f.id === factionChoisie.rival); // anciennes sauvegardes solo
  modeChoisi = data.mode === "duo" ? "duo" : "solo";
  difficulteChoisie = DIFFICULTES.find(d => d.id === data.difficulteId) || DIFFICULTES[1];
  nouvelleCampagne({ sansRegles:true });
  const nombreSur = (v, defaut, min, max) => Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : defaut;
  etat.tour = Math.round(nombreSur(data.tour, 1, 1, 10000)); etat.batailles = Math.round(nombreSur(data.batailles, 0, 0, 100000));
  renfortFaitCeTour = !!data.renfortFaitCeTour;
  etat.joueurActif = etat.mode === "duo" && data.joueurActif === 2 ? 2 : 1;
  etat.historique = (Array.isArray(data.historique) ? data.historique : []).filter(h => h && typeof h.texte === "string").slice(0, 200);
  if (Array.isArray(data.camps)) {
    data.camps.forEach((sc, i) => {
      const camp = etat.camps[i]; if (!camp || !sc) return;
      camp.flotte = nombreSur(sc.flotte, camp.flotte, 0, 100000); camp.moral = nombreSur(sc.moral, camp.moral, 0, 100);
      camp.credits = nombreSur(sc.credits, camp.credits, 0, 1000000);
      camp.victoires = nombreSur(sc.victoires, 0, 0, 100000); camp.victoiresSuite = nombreSur(sc.victoiresSuite, 0, 0, 1000);
    });
  } else { // ancien format solo
    etat.camps[0].flotte = nombreSur(data.flotte, etat.camps[0].flotte, 0, 100000);
    etat.camps[0].moral = nombreSur(data.moral, etat.camps[0].moral, 0, 100);
    etat.camps[0].credits = nombreSur(data.credits, etat.camps[0].credits, 0, 1000000);
    etat.camps[0].victoires = nombreSur(data.victoires, 0, 0, 100000); etat.camps[0].victoiresSuite = nombreSur(data.victoiresSuite, 0, 0, 1000);
  }
  (data.planetes || []).forEach(sp => {
    const p = etat.planetes.find(x => x.nom === sp.nom);
    if (!p) return;
    p.proprietaire = ["joueur","ennemi","neutre"].includes(sp.proprietaire) ? sp.proprietaire : "neutre";
    p.garnisonActuelle = nombreSur(sp.garnisonActuelle, p.garnisonActuelle, 5, 250);
    p.capitaleJoueur = !!sp.capitaleJoueur; p.capitaleEnnemi = !!sp.capitaleEnnemi; p.assiegee = false;
    if (p.capitaleJoueur) { etat.capJoueur = p; etat.camps[0].capitale = p; }
    if (p.capitaleEnnemi) { etat.capEnnemi = p; etat.camps[1].capitale = p; }
  });
  if (etat.camps[0].capitale === etat.camps[1].capitale) etat.camps[1].capitale = etat.capEnnemi;
  const restaurerHeros = (liste, sauves) => (sauves || []).forEach(sh => {
    const h = liste.find(x => x.nom === sh.nom);
    if (!h) return;
    h.mort = !!sh.mort;
    h.indisponible = h.mort ? 0 : Math.round(nombreSur(sh.indisponible, 0, 0, 2));
    h.blessureTour = sh.blessureTour != null ? sh.blessureTour : null; h.blessureCamp = sh.blessureCamp;
  });
  if (Array.isArray(data.camps)) data.camps.forEach((sc, i) => restaurerHeros(etat.camps[i].heros, sc.heros));
  else { restaurerHeros(etat.camps[0].heros, data.herosJoueur); restaurerHeros(etat.camps[1].heros, data.herosEnnemi); }
  etat.flottesTransit = (Array.isArray(data.flottesTransit) ? data.flottesTransit : [])
    .filter(fl => fl && (fl.campIndex === 0 || fl.campIndex === 1)
      && etat.planetes.some(p => p.nom === fl.cibleNom) && etat.planetes.some(p => p.nom === fl.departNom))
    .filter((fl, i, arr) => arr.filter(x => x.campIndex === fl.campIndex).indexOf(fl) < MAX_FLOTTES_TRANSIT)
    .map(fl => ({ ...fl, enBataille:false,
      tourArrivee: Math.round(nombreSur(fl.tourArrivee, etat.tour + 1, 1, 10000)),
      dureeTours: Math.round(nombreSur(fl.dureeTours, 1, 1, 3)),
      tactique: TACTIQUES.find(t => fl.tactique && t.id === fl.tactique.id) || TACTIQUES[0],
      deploiement: DEPLOIEMENTS.find(d => fl.deploiement && d.id === fl.deploiement.id) || DEPLOIEMENTS[1],
      forceIA: Number.isFinite(fl.forceIA) ? Math.min(200, Math.max(0, fl.forceIA)) : null,
      herosNom: (() => { const h = etat.camps[fl.campIndex].heros.find(x => x.nom === fl.herosNom); return h && !h.mort ? fl.herosNom : null; })() }));
  etat.prochainIdFlotte = data.prochainIdFlotte || etat.flottesTransit.length + 1;
  etat.camps.forEach(camp => camp.heros.forEach(h => { h.enTransit = false; }));
  etat.flottesTransit.forEach(fl => {
    const h = etat.camps[fl.campIndex] && etat.camps[fl.campIndex].heros.find(x => x.nom === fl.herosNom);
    if (h && !h.mort) h.enTransit = true;
  });
  cible = etat.planetes.find(p => p.nom === data.cibleNom) || null;
  departChoisi = etat.planetes.find(p => p.nom === data.departNom && p.proprietaire === propCamp(indexActif())) || null;
  const camp = campActif();
  const toutesTactiques = [...TACTIQUES, { id:"speciale", nom:"★ " + camp.faction.speciale.nom, desc:camp.faction.speciale.desc, mult:camp.faction.speciale.bonus, pertes:0.8, cout:camp.faction.speciale.cout }];
  tactiqueChoisie = toutesTactiques.find(t => t.id === data.tactiqueId) || TACTIQUES[0];
  deploiementChoisi = DEPLOIEMENTS.find(d => d.id === data.deploiementId) || DEPLOIEMENTS[1];
  herosChoisi = camp.heros.find(h => h.nom === data.herosNom && !h.mort && h.indisponible <= 0 && !h.enTransit) || herosDisponibles(camp.heros)[0] || null;
  if (data.journalHtml) $("journal").innerHTML = data.journalHtml;
  journal(`Partie reprise au tour ${etat.tour}${etat.mode === "duo" ? ", au tour du Joueur " + etat.joueurActif : ""}. La guerre continue.`, "journal-evenement");
  $("ecran-choix").hidden = true; $("ecran-regles").hidden = true; $("ecran-guerre").hidden = false;
  afficherTout();
  if (verifierFin()) return; // sauvegarde deja terminee : ecran de fin, pas de partie fantome
  if (etat.mode === "duo") afficherPassage();
  else {
    if ((etat.flottesTransit || []).some(fl => fl.campIndex === 0 && fl.tourArrivee <= etat.tour)) {
      debutBataille("arrivees"); afficherTout();
      resoudreArrivees(0).catch(() => {}).finally(() => terminerSequenceBataille());
    }
  }
}

function territoires() { return territoiresCamp(0); }
function territoiresEnnemi() { return territoiresCamp(1); }
function revenu() { return revenuCamp(indexActif()); }
function planeteDepart(ciblePlanete, camp) {
  // Le joueur peut choisir sa planete de depart en cliquant une de ses planetes.
  if (departChoisi && departChoisi.proprietaire === camp && camp === propCamp(indexActif())) return departChoisi;
  const miennes = etat.planetes.filter(p => p.proprietaire === camp);
  if (!miennes.length) return camp === "joueur" ? etat.capJoueur : etat.capEnnemi;
  return miennes.sort((a,b) => distancePlanetes(a,ciblePlanete) - distancePlanetes(b,ciblePlanete))[0];
}
function herosEnnemiPour(planete) {
  const dispo = herosDisponibles(etat.camps[1].heros);
  if (!dispo.length) return null;
  if (planete.capitaleEnnemi) return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  // En difficile, l'ennemi envoie plus souvent son meilleur heros.
  if (difficulteChoisie.id === "difficile" && Math.random() < 0.55)
    return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  return choixHasard(dispo);
}
function estimationCible() {
  const camp = campActif(), prop = propCamp(indexActif());
  if (!cible || cible.proprietaire === prop) return null;
  const depart = planeteDepart(cible, prop);
  const fAtt = forceAttaque({ deploiement:deploiementChoisi.force, faction:camp.faction,
    tactiqueMult:tactiqueChoisie.mult, heros:herosChoisi, moral:camp.moral });
  const multCamp = etat.mode === "solo" && cible.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 1.0;
  const fDef = forceDefense({ garnison:cible.garnisonActuelle, defensePlanete:cible.defense,
    multCamp, herosDefenseur: herosDefenseurDe(cible) });
  const tours = toursTrajet(depart, cible);
  const renfortEstime = cible.proprietaire === "neutre" ? Math.min(tours, Math.max(0, 80 - cible.garnisonActuelle))
    : tours * (1.5 + cible.valeur / 8) *
    (etat.mode === "solo" && cible.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 1);
  const fDefArrivee = forceDefense({ garnison:cible.garnisonActuelle + renfortEstime,
    defensePlanete:cible.defense, multCamp, herosDefenseur: herosDefenseurDe(cible) });
  return { depart, duree:dureeTrajetMs(depart, cible), distance:distancePlanetes(depart, cible),
    distanceCases:distanceCases(depart, cible), tours, tourArrivee:etat.tour + tours,
    renfortEstime, chance:probabiliteVictoire(fAtt, fDef),
    chanceArrivee:probabiliteVictoire(fAtt, fDefArrivee) };
}


function menacePlanete(p) {
  const score = p.garnisonActuelle * p.defense;
  if (score < 42) return { niveau:1, nom:"faible" };
  if (score < 62) return { niveau:2, nom:"modérée" };
  if (score < 85) return { niveau:3, nom:"forte" };
  return { niveau:4, nom:"redoutable" };
}
function herosDefenseurDe(p) {
  if (!p || p.proprietaire === "neutre") return null;
  const liste = etat.camps[p.proprietaire === "joueur" ? 0 : 1].heros;
  const dispo = herosDisponibles(liste);
  if (!dispo.length) return null;
  if (p.capitaleJoueur || p.capitaleEnnemi)
    return dispo.slice().sort((a,b) => b.puissance - a.puissance)[0];
  // Un heros, une planete : les plus fortes garnisons recoivent un defenseur.
  const miennes = etat.planetes.filter(x => x.proprietaire === p.proprietaire)
    .sort((a,b) => b.garnisonActuelle - a.garnisonActuelle);
  const rang = miennes.indexOf(p);
  return rang >= 0 && rang < dispo.length ? dispo[rang] : null;
}
function initiales(nom) {
  return nom.replace(/^(Général|Générale|Grand Moff|Comte|Capitaine|Amiral|Grand Amiral|Empereur|Dark) /, "")
    .split(/[ -]/).filter(Boolean).slice(0,2).map(m => m[0]).join("").toUpperCase();
}
function noterHistorique(texte, classe) {
  if (etat) { etat.historique.unshift({ tour:etat.tour, texte, classe:classe || "" }); etat.historique.length = Math.min(etat.historique.length, 200); }
}

// ---- Zoom / deplacement de la carte de guerre (comme l'onglet Carte) ----
let vueGuerre = { echelle:1, x:0, y:0 };
let glissementCarte = null;
const doigtsCarte = new Map();
let distanceDoigtsCarte = 0;
let clicSupprimeCarte = false;
function mondeCarte() { return document.querySelector("#carte-guerre .carte-guerre-monde"); }
function appliquerVueGuerre() {
  const carte = $("carte-guerre"), monde = mondeCarte();
  if (!carte || !monde) return;
  const w = carte.clientWidth, h = carte.clientHeight;
  vueGuerre.echelle = Math.min(3.2, Math.max(1, vueGuerre.echelle));
  vueGuerre.x = Math.min(0, Math.max(w - w * vueGuerre.echelle, vueGuerre.x));
  vueGuerre.y = Math.min(0, Math.max(h - h * vueGuerre.echelle, vueGuerre.y));
  monde.style.transform = `translate(${vueGuerre.x}px, ${vueGuerre.y}px) scale(${vueGuerre.echelle})`;
  // Contre-echelle partielle : les etiquettes grandissent a peine quand on zoome
  // (taille ecran x zoom^0.28, soit x1,36 a zoom 3 au lieu de x3).
  carte.style.setProperty("--contre-zoom", (1 / Math.pow(vueGuerre.echelle, 0.72)).toFixed(4));
  carte.classList.toggle("carte-zoomee", vueGuerre.echelle > 1.01);
  carte.classList.toggle("zoom-fort", vueGuerre.echelle >= 1.8);
  carte.classList.toggle("zoom-tres-fort", vueGuerre.echelle >= 2.6);
}
function zoomerGuerre(facteur, centreX, centreY) {
  const carte = $("carte-guerre"); if (!carte) return;
  const rect = carte.getBoundingClientRect();
  const cx = centreX == null ? rect.width / 2 : centreX;
  const cy = centreY == null ? rect.height / 2 : centreY;
  const avant = vueGuerre.echelle;
  const apres = Math.min(3.2, Math.max(1, avant * facteur));
  if (apres === avant) return;
  // Le point sous le curseur / les doigts reste sous le curseur.
  vueGuerre.x = cx - (cx - vueGuerre.x) * (apres / avant);
  vueGuerre.y = cy - (cy - vueGuerre.y) * (apres / avant);
  vueGuerre.echelle = apres;
  appliquerVueGuerre();
}
function recentrerGuerre() { vueGuerre = { echelle:1, x:0, y:0 }; appliquerVueGuerre(); }
function brancherZoomGuerre() {
  const carte = $("carte-guerre"); if (!carte || carte.dataset.zoomBranche) return;
  carte.dataset.zoomBranche = "1";
  const plus = $("zoom-guerre-plus"), moins = $("zoom-guerre-moins"), reset = $("zoom-guerre-reset");
  const plein = $("zoom-guerre-plein");
  if (plus) plus.addEventListener("click", () => zoomerGuerre(1.35));
  if (moins) moins.addEventListener("click", () => zoomerGuerre(1 / 1.35));
  if (reset) reset.addEventListener("click", recentrerGuerre);
  if (plein) plein.addEventListener("click", () => {
    const cadre = carte.closest(".carte-guerre-cadre") || carte;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (cadre.requestFullscreen) cadre.requestFullscreen().catch(() => {});
    else cadre.scrollIntoView({ behavior:"smooth", block:"start" }); // iPhone : pas de plein ecran, on cadre la carte
  });
  document.addEventListener("fullscreenchange", () => {
    if (plein) plein.textContent = document.fullscreenElement ? "⛶ Quitter" : "⛶ Plein écran";
    // La taille change : on replace etiquettes/badges a la nouvelle echelle.
    requestAnimationFrame(() => { try { if (etat && !etat.fini) afficherTout(); } catch (e) {} appliquerVueGuerre(); });
  });
  carte.addEventListener("wheel", e => {
    if (!e.ctrlKey) return; // molette normale = defilement libre de la page
    e.preventDefault();
    const rect = carte.getBoundingClientRect();
    zoomerGuerre(e.deltaY < 0 ? 1.16 : 1 / 1.16, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive:false });
  carte.addEventListener("dblclick", e => {
    const rect = carte.getBoundingClientRect();
    zoomerGuerre(1.6, e.clientX - rect.left, e.clientY - rect.top);
  });
  carte.addEventListener("pointerdown", e => {
    // Pas de setPointerCapture ici : il detournerait le clic vers la carte et
    // le bouton planete ne recevrait jamais le clic (planete impossible a choisir).
    // La capture ne se fait que quand un vrai glisser/pincement commence.
    doigtsCarte.set(e.pointerId, e);
    if (doigtsCarte.size === 2) {
      try { carte.setPointerCapture(e.pointerId); } catch (err) {}
      const [a, b] = [...doigtsCarte.values()];
      distanceDoigtsCarte = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      glissementCarte = null;
    } else if (vueGuerre.echelle > 1.01) {
      glissementCarte = { x:e.clientX, y:e.clientY, vueX:vueGuerre.x, vueY:vueGuerre.y, bouge:false };
    }
  });
  carte.addEventListener("pointermove", e => {
    if (doigtsCarte.has(e.pointerId)) doigtsCarte.set(e.pointerId, e);
    if (doigtsCarte.size === 2) {
      const [a, b] = [...doigtsCarte.values()];
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const rect = carte.getBoundingClientRect();
      if (distanceDoigtsCarte > 0) zoomerGuerre(d / distanceDoigtsCarte,
        (a.clientX + b.clientX) / 2 - rect.left, (a.clientY + b.clientY) / 2 - rect.top);
      distanceDoigtsCarte = d;
      clicSupprimeCarte = true;
      return;
    }
    if (!glissementCarte) return;
    const dx = e.clientX - glissementCarte.x, dy = e.clientY - glissementCarte.y;
    if (Math.hypot(dx, dy) > 6 && !glissementCarte.bouge) {
      glissementCarte.bouge = true; clicSupprimeCarte = true;
      try { carte.setPointerCapture(e.pointerId); } catch (err) {} // vrai glisser : on garde le pointeur
    }
    if (glissementCarte.bouge) {
      vueGuerre.x = glissementCarte.vueX + dx;
      vueGuerre.y = glissementCarte.vueY + dy;
      appliquerVueGuerre();
    }
  });
  const oublier = e => {
    doigtsCarte.delete(e.pointerId);
    if (doigtsCarte.size < 2) distanceDoigtsCarte = 0;
    glissementCarte = null;
    setTimeout(() => { clicSupprimeCarte = false; }, 60);
  };
  carte.addEventListener("pointerup", oublier);
  carte.addEventListener("pointercancel", oublier);
  // Un glisser/pincement ne doit pas selectionner une planete au relacher.
  carte.addEventListener("click", e => {
    if (clicSupprimeCarte) { e.stopPropagation(); e.preventDefault(); }
  }, true);
}

// Placement anti-chevauchement des etiquettes : repulsion iterative des boites
// nom+garnison (modele conservateur), puis badge heros place du cote oppose
// a l'etiquette, angle choisi pour ne couvrir aucun nom.
function placerEtiquettesCarte(items, carte) {
  const W = carte.clientWidth || 1200, H = carte.clientHeight || W;
  const telephone = W <= 820;
  const facteurOffset = telephone ? 0.72 : 1;
  const echelleTexte = telephone ? 0.82 : 1;
  items.forEach(it => {
    const posA = posAffichage(it.p); it.px = posA.x / 100 * W; it.py = posA.y / 100 * H;
    it.cx = it.px + it.ex * facteurOffset; it.cy = it.py + it.ey * facteurOffset;
    it.w = (it.p.nom.length * 7.4 + 58) * echelleTexte;
    it.h = 22 * echelleTexte;
  });
  const borner = it => {
    it.cx = Math.min(W - it.w / 2 - 2, Math.max(it.w / 2 + 2, it.cx));
    it.cy = Math.min(H - it.h / 2 - 2, Math.max(it.h / 2 + 2, it.cy));
  };
  items.forEach(borner);
  for (let tour = 0; tour < 240; tour++) {
    let bouge = false;
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      const dx = b.cx - a.cx, dy = b.cy - a.cy;
      const ox = (a.w + b.w) / 2 + 6 - Math.abs(dx);
      const oy = (a.h + b.h) / 2 + 5 - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      bouge = true;
      // Poussee doublee : les etiquettes se separent franchement, sans rester collees
      // dans les zones denses (verifie par calcul : 0 chevauchement bureau et telephone).
      if (ox < oy) { const pas = ox * (dx >= 0 ? 1 : -1); a.cx -= pas; b.cx += pas; }
      else { const pas = oy * (dy >= 0 ? 1 : -1); a.cy -= pas; b.cy += pas; }
      borner(a); borner(b);
    }
    // L'etiquette ne doit pas non plus couvrir la sphere d'une autre planete.
    items.forEach(it => items.forEach(o => {
      if (it === o) return;
      const rayon = (telephone ? o.taille * 0.4 : o.taille) / 2 + 7;
      const dx = it.cx - o.px, dy = it.cy - o.py;
      const ox = it.w / 2 + rayon - Math.abs(dx);
      const oy = it.h / 2 + rayon - Math.abs(dy);
      if (ox <= 0 || oy <= 0) return;
      bouge = true;
      if (ox < oy) it.cx += ox * 2 * (dx >= 0 ? 1 : -1);
      else it.cy += oy * 2 * (dy >= 0 ? 1 : -1);
      borner(it);
    }));
    if (!bouge) break;
  }
  items.forEach(it => {
    const ox = (it.cx - it.px) / facteurOffset, oy = (it.cy - it.py) / facteurOffset;
    it.b.style.setProperty("--etiquette-x", ox.toFixed(1) + "px");
    it.b.style.setProperty("--etiquette-y", oy.toFixed(1) + "px");
    it.b.style.setProperty("--rappel-longueur",
      Math.max(0, Math.hypot(it.cx - it.px, it.cy - it.py) - it.taille / 2 - 4) / facteurOffset + "px");
    it.b.style.setProperty("--rappel-angle", (Math.atan2(it.cy - it.py, it.cx - it.px) * 180 / Math.PI) + "deg");
    const badge = it.b.querySelector(".badge-heros");
    if (!badge) return;
    const rayonBase = (telephone ? it.taille * 0.45 : it.taille) / 2;
    const base = Math.atan2(it.cy - it.py, it.cx - it.px) + Math.PI;
    let meilleur = null;
    for (const rayon of [rayonBase + 10, rayonBase + 17, rayonBase + 25])
    for (let k = 0; k < 24; k++) {
      const ang = base + k * Math.PI / 12 * (k % 2 ? 1 : -1) * Math.ceil(k / 2);
      const bx = it.px + Math.cos(ang) * rayon, by = it.py + Math.sin(ang) * rayon;
      const bw = 40 * echelleTexte, bh = 17 * echelleTexte;
      let score = Math.abs(k) * 0.5 + (rayon - rayonBase - 10) * 0.4;
      if (bx < bw / 2 || bx > W - bw / 2 || by < bh / 2 || by > H - bh / 2) score += 4000;
      items.forEach(o => {
        const ox2 = (bw + o.w) / 2 + 2 - Math.abs(bx - o.cx);
        const oy2 = (bh + o.h) / 2 + 2 - Math.abs(by - o.cy);
        if (ox2 > 0 && oy2 > 0) score += ox2 * oy2;
        if (o.badgeX != null) {
          const ox3 = bw + 2 - Math.abs(bx - o.badgeX);
          const oy3 = bh + 2 - Math.abs(by - o.badgeY);
          if (ox3 > 0 && oy3 > 0) score += ox3 * oy3;
        }
      });
      if (!meilleur || score < meilleur.score) meilleur = { score, bx, by };
    }
    it.badgeX = meilleur.bx; it.badgeY = meilleur.by;
    badge.style.setProperty("--badge-x", (meilleur.bx - it.px).toFixed(1) + "px");
    badge.style.setProperty("--badge-y", (meilleur.by - it.py).toFixed(1) + "px");
  });
}
// Fond hologramme rouge coherent avec l'onglet Carte galactique :
// grille A-U / 1-21, anneaux de regions autour du Noyau (Coruscant L-9), etoiles.
function fondGuerreSVG(carte) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "fond-guerre");
  // viewBox au format reel du cadre : aucun texte ni cercle deforme, meme en rectangle.
  const aspect = carte && carte.clientHeight ? carte.clientWidth / carte.clientHeight : 1.9;
  const L = 100 * aspect;
  svg.setAttribute("viewBox", `0 0 ${L.toFixed(1)} 100`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  // Conversion coordonnees grille -> coordonnees du dessin recadre.
  const X = v => ((v - CADRE_VUE.x0) / (CADRE_VUE.x1 - CADRE_VUE.x0) * L).toFixed(2);
  const Y = v => ((v - CADRE_VUE.y0) / (CADRE_VUE.y1 - CADRE_VUE.y0) * 100).toFixed(2);
  const R = v => (v / (CADRE_VUE.y1 - CADRE_VUE.y0) * 100).toFixed(2);
  const cleFond = L.toFixed(1);
  if (fondGuerreSVG.cache && fondGuerreSVG.cache.cle === cleFond) { svg.innerHTML = fondGuerreSVG.cache.html; return svg; }
  let html = "";
  let graine = 42;
  const hasardFond = () => { graine = (graine * 1103515245 + 12345) % 2147483648; return graine / 2147483648; };
  const cx = 54.38, cy = 41.24; // Coruscant L-9
  html += `<circle cx="${X(cx)}" cy="${Y(cy)}" r="${R(6)}" class="lueur-noyau-guerre"/><circle cx="${X(cx)}" cy="${Y(cy)}" r="${R(2)}" class="coeur-noyau-guerre"/>`;
  for (let bras = 0; bras < 4; bras++) for (let i = 0; i < 130; i++) {
    const t = hasardFond(), rayon = 3.5 + t * 45;
    const angle = bras * Math.PI / 2 + t * 2.6 + (hasardFond() - 0.5) * 0.55;
    const x = cx + Math.cos(angle) * rayon, y = cy + Math.sin(angle) * rayon * 0.92;
    if (x < CADRE_VUE.x0 + 1 || x > CADRE_VUE.x1 - 1 || y < CADRE_VUE.y0 + 1 || y > CADRE_VUE.y1 - 1) continue;
    html += `<circle cx="${X(x)}" cy="${Y(y)}" r="${R(0.09 + hasardFond() * 0.2)}" class="etoile-guerre" opacity="${((0.16 + hasardFond() * 0.62) * (1 - t * 0.45)).toFixed(2)}"/>`;
  }
  [7, 13, 19.5, 26.5, 34, 45].forEach(r => { html += `<circle cx="${X(cx)}" cy="${Y(cy)}" r="${R(r)}" class="anneau-region-guerre"/>`; });
  html += `<text x="${X(24)}" y="${Y(30)}" class="nom-region-guerre">Régions Inconnues</text>`;
  html += `<text x="${X(95)}" y="${Y(95)}" text-anchor="end" class="nom-region-guerre">Bordure Extérieure</text>`;
  html += `<text x="${X(cx - 15)}" y="${Y(cy + 10)}" class="nom-region-guerre">Noyau</text>`;
  // Grille A-U / 1-21 recalculee sur la vue recadree : seules les colonnes/lignes
  // visibles sont dessinees, lettres en haut et chiffres a gauche, dans le cadre.
  for (let i = 0; i <= 20; i++) {
    const pos = 6.2 + i * 4.38;
    if (pos >= CADRE_VUE.x0 && pos <= CADRE_VUE.x1) {
      html += `<line x1="${X(pos)}" y1="${Y(CADRE_VUE.y0)}" x2="${X(pos)}" y2="${Y(CADRE_VUE.y1)}" class="ligne-grille-guerre"/>`;
      html += `<text x="${X(pos)}" y="${Y(CADRE_VUE.y0 + 2.4)}" class="etiquette-grille-guerre">${String.fromCharCode(65 + i)}</text>`;
    }
    if (pos >= CADRE_VUE.y0 && pos <= CADRE_VUE.y1) {
      html += `<line x1="${X(CADRE_VUE.x0)}" y1="${Y(pos)}" x2="${X(CADRE_VUE.x1)}" y2="${Y(pos)}" class="ligne-grille-guerre"/>`;
      html += `<text x="${X(CADRE_VUE.x0 + 1.8)}" y="${Y(pos + 0.5)}" class="etiquette-grille-guerre">${i + 1}</text>`;
    }
  }
  fondGuerreSVG.cache = { cle:cleFond, html };
  svg.innerHTML = html;
  return svg;
}

function afficherTout() {
  if (!etat) return;
  const f = etat.camps[0].faction, r = etat.camps[1].faction;
  const actif = campActif(), fa = actif.faction, propActif = propCamp(indexActif());
  const jaugeCamp = i => { const c = etat.camps[i];
    return `<span><span class="pastille-camp" style="background:${c.faction.couleur}"></span><strong style="color:${c.faction.couleur}">${etiquetteCamp(i)}</strong> ${territoiresCamp(i)} planètes · Flotte ${entier(c.flotte)} · Moral ${entier(c.moral)}% · ◈ ${entier(c.credits)} (+${revenuCamp(i)}/tour)</span>`; };
  $("jauges").style.borderColor = fa.couleur;
  $("jauges").innerHTML =
    `<span>Tour <strong>${etat.tour}</strong>${etat.mode === "duo" ? ` — <strong style="color:${fa.couleur}">au Joueur ${etat.joueurActif} de jouer</strong>` : ""}</span>
     ${jaugeCamp(0)}${jaugeCamp(1)}
     <span>Objectif <strong>${OBJECTIF_PLANETES}/${etat.planetes.length}</strong> + capitale adverse</span>`;
  const domination = $("domination");
  if (domination) {
    const total = etat.planetes.length;
    const pj = territoires() / total * 100, pe = territoiresEnnemi() / total * 100;
    const pn = 100 - pj - pe;
    domination.innerHTML =
      `<div class="domination-titre"><span style="color:${f.couleur}">${etiquetteCamp(0)} — ${territoires()}</span>` +
      `<span>Domination galactique (objectif ${OBJECTIF_PLANETES} + capitale adverse)</span>` +
      `<span style="color:${r.couleur}">${territoiresEnnemi()} — ${etiquetteCamp(1)}</span></div>` +
      `<div class="domination-barre" role="img" aria-label="${f.nom} ${territoires()} planètes, neutres ${total - territoires() - territoiresEnnemi()}, ${r.nom} ${territoiresEnnemi()} planètes">` +
      `<span class="domination-joueur" style="width:${pj}%;background:linear-gradient(90deg,${f.couleur}88,${f.couleur})"></span>` +
      `<span class="domination-neutre" style="width:${pn}%"></span>` +
      `<span class="domination-ennemi" style="width:${pe}%;background:linear-gradient(90deg,${r.couleur},${r.couleur}88)"></span></div>`;
  }
  const histo = $("historique");
  if (histo) {
    histo.innerHTML = etat.historique.length
      ? etat.historique.map(h => `<p class="${h.classe}"><strong>Tour ${h.tour}</strong> — ${h.texte}</p>`).join("")
      : "<p>Aucune bataille pour l'instant. La première offensive écrira l'histoire.</p>";
  }
  const legende = $("legende-guerre");
  if (legende) legende.innerHTML =
    `<span class="pastille" style="background:${f.couleur};box-shadow:0 0 8px ${f.couleur}"></span> ${etiquetteCamp(0)}${etat.mode === "solo" ? " (toi)" : ""}
     <span class="pastille" style="background:${r.couleur};box-shadow:0 0 8px ${r.couleur}"></span> ${etiquetteCamp(1)}${etat.mode === "solo" ? " (IA)" : ""}
     <span class="pastille" style="background:#a1a1aa"></span> Neutre. Clique une de tes planètes = départ 🚀, une planète ennemie ou neutre = cible 🎯 (sphère ou nom, ordre libre). ★ = capitale. Les flottes en route ne sont pas dessinées : le journal et le panneau donnent destinations et tours d'arrivée.`;


  // Carte : routes hyperspatiales + planetes aux couleurs des camps
  const carte = $("carte-guerre");
  carte.style.borderColor = fa.couleur;
  carte.innerHTML = "";
  brancherZoomGuerre();
  const monde = document.createElement("div");
  monde.className = "carte-guerre-monde";
  carte.appendChild(monde);
  monde.appendChild(fondGuerreSVG(carte));
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "routes-guerre");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  etat.planetes.forEach((a, i) => {
    etat.planetes.slice(i + 1).forEach(b => {
      if (distancePlanetes(a, b) < 15) {
        const ligne = document.createElementNS("http://www.w3.org/2000/svg", "line");
        const aA = posAffichage(a), bA = posAffichage(b);
        ligne.setAttribute("x1", aA.x); ligne.setAttribute("y1", aA.y);
        ligne.setAttribute("x2", bA.x); ligne.setAttribute("y2", bA.y);
        const memeCamp = a.proprietaire !== "neutre" && a.proprietaire === b.proprietaire;
        ligne.setAttribute("class", "route-guerre" + (memeCamp ? " route-camp" : ""));
        if (memeCamp) { const c = a.proprietaire === "joueur" ? f.couleur : r.couleur; ligne.style.stroke = c; ligne.style.color = c; }
        svg.appendChild(ligne);
      }
    });
  });
  monde.appendChild(svg);
  const etiquettesCarte = [];
  etat.planetes.forEach(p => {
    const b = document.createElement("button");
    b.type = "button";
    const couleur = p.proprietaire === "joueur" ? f.couleur : p.proprietaire === "ennemi" ? r.couleur : "#a1a1aa";
    const campNom = p.proprietaire === "neutre" ? "Neutre" : etiquetteCamp(p.proprietaire === "joueur" ? 0 : 1);
    const menace = menacePlanete(p);
    const herosDef = herosDefenseurDe(p);
    const capitale = p.capitaleJoueur || p.capitaleEnnemi;
    const taille = Math.round(Math.min(p.plafond || 44, Math.max(26, 22 + p.garnisonActuelle / 4.5 + (capitale ? 5 : 0))));
    b.className = "planete-guerre proprietaire-" + p.proprietaire + (cible === p ? " ciblee" : "") + (departChoisi === p ? " depart" : "")
      + (capitale ? " capitale" : "") + (p.assiegee ? " assiegee" : "");
    const posP = posAffichage(p); b.style.left = posP.x + "%"; b.style.top = posP.y + "%";
    b.style.setProperty("--couleur-planete", couleur);
    b.style.setProperty("--planete-clair", p.couleurs[0]);
    b.style.setProperty("--planete-base", p.couleurs[1]);
    b.style.setProperty("--planete-sombre", p.couleurs[2]);
    b.style.setProperty("--taille-planete", taille + "px");
    const [ex, ey] = p.etiquette || [0, 34];
    b.style.setProperty("--etiquette-x", ex + "px");
    b.style.setProperty("--etiquette-y", ey + "px");
    b.style.setProperty("--rappel-longueur", Math.max(0, Math.hypot(ex, ey) - taille / 2 - 4) + "px");
    b.style.setProperty("--rappel-angle", (Math.atan2(ey, ex) * 180 / Math.PI) + "deg");
    const pointsMenace = "●".repeat(menace.niveau) + "○".repeat(4 - menace.niveau);
    b.innerHTML =
      `<span class="sphere-planete"><span class="anneau-camp"></span><span class="point-planete"></span>` +
      (capitale ? `<span class="couronne-capitale" aria-hidden="true">★</span>` : "") +
      (herosDef ? `<span class="badge-heros" title="${herosDef.nom} défend ${p.nom}">⚔${initiales(herosDef.nom)}</span>` : "") +
      (p.assiegee ? `<span class="badge-siege">ASSIÉGÉE</span>` : "") +
      `</span><span class="rappel-etiquette" aria-hidden="true"></span>` +
      `<span class="etiquette-planete"><span class="nom-planete">${p.nom}</span>` +
      `<span class="garnison-planete">${entier(p.garnisonActuelle)} <span class="menace menace-${menace.niveau}" title="Menace ${menace.nom}">${pointsMenace}</span></span></span>` +
      `<span class="infobulle-planete${p.y < 26 ? " infobulle-bas" : ""}${p.x < 20 ? " infobulle-gauche" : ""}${p.x > 80 ? " infobulle-droite" : ""}">` +
      `<strong>${p.nom}</strong>${capitale ? " ★ capitale" : ""} · grille ${p.grille}<br>${campNom}<br>` +
      `Garnison ${entier(p.garnisonActuelle)} · menace ${menace.nom}<br>` +
      `Revenu ${p.valeur}/tour · ${p.terrain}` +
      (herosDef ? `<br>Défendue par ${herosDef.nom}` : "") +
      (p.assiegee ? `<br>⚠ Bataille en cours !` : "") + `</span>`;
    b.setAttribute("aria-label", `${p.nom}, grille galactique ${p.grille}, ${campNom}, garnison ${entier(p.garnisonActuelle)}, menace ${menace.nom}`);
    b.addEventListener("click", () => {
      if (enBataille || etat.fini) return;
      // Sa planete = depart de la flotte (et renfort possible) ; ennemie/neutre = cible.
      // Dans les deux cas, l'autre choix est garde : l'ordre des clics ne compte pas.
      if (p.proprietaire === propActif) departChoisi = p; else cible = p;
      afficherTout();
    });
    monde.appendChild(b);
    etiquettesCarte.push({ p, b, ex, ey, taille });
  });
  placerEtiquettesCarte(etiquettesCarte, carte);
  appliquerVueGuerre();
  // Panneau cible + estimation honnete
  const info = $("cible-info");
  if (!cible) {
    info.style.borderLeftColor = fa.couleur;
    info.textContent = (departChoisi ? `Départ : ${departChoisi.nom} (ta planète). ` : "")
      + (etat.mode === "duo" ? `Joueur ${etat.joueurActif}, clique` : "Clique")
      + " une planète ennemie ou neutre sur la carte (la sphère ou son nom) pour la viser."
      + (departChoisi ? "" : " Tu peux aussi d'abord cliquer une de tes planètes pour choisir le départ.");
  } else {
    const camp = cible.proprietaire === "neutre" ? "neutre" : etiquetteCamp(cible.proprietaire === "joueur" ? 0 : 1);
    const couleurCamp = cible.proprietaire === "joueur" ? f.couleur : cible.proprietaire === "ennemi" ? r.couleur : "#a1a1aa";
    info.style.borderLeftColor = couleurCamp;
    const menaceCible = menacePlanete(cible);
    const herosCible = herosDefenseurDe(cible);
    let html = `<strong style="color:${couleurCamp}">${cible.nom}</strong> (${camp}, grille galactique ${cible.grille}) — garnison ${entier(cible.garnisonActuelle)}, menace ${menaceCible.nom}, défense du terrain ×${cible.defense.toFixed(2)}, revenu ${cible.valeur}/tour.<br>${cible.terrain}. ${cible.desc}` +
      (herosCible ? `<br>⚔ Défendue par <strong>${herosCible.nom}</strong> (${herosCible.titre}).` : "");
    const est = estimationCible();
    if (est) {
      const pct = Math.round(est.chance * 100);
      const mot = pct >= 75 ? "favorable" : pct >= 55 ? "jouable" : pct >= 40 ? "risqué" : "très risqué";
      html += `<br><strong>Estimation :</strong> ~${pct}% de victoire (${mot}) avec ${herosChoisi ? herosChoisi.nom : "aucun héros"}, ${tactiqueChoisie.nom.toLowerCase()}, ${deploiementChoisi.nom.toLowerCase()}.`;
      html += `<br><strong>Trajet :</strong> départ de ${est.depart.nom} (${est.depart.grille}) vers ${cible.nom} (${cible.grille}), distance ${est.distanceCases.toFixed(1).replace(".", ",")} cases de grille galactique = <strong>${est.tours} tour(s) d'attente</strong>, arrivée et bataille au <strong>tour ${est.tourArrivee}</strong>. Crédits et héros engagés dès le départ ; pendant l'attente, la garnison se renforcera d'environ +${entier(est.renfortEstime)} (estimation à l'arrivée ~${Math.round(est.chanceArrivee * 100)}%).`;
    }
    info.innerHTML = html;
  }
  // Heros du joueur
  const zoneH = $("choix-heros");
  if (zoneH) {
    zoneH.innerHTML = "";
    actif.heros.forEach(h => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carte-heros" + (herosChoisi === h ? " choisi" : "") + (h.mort ? " mort" : h.enTransit ? " transit" : h.indisponible > 0 ? " blesse" : "");
      b.style.setProperty("--couleur-faction", fa.couleur);
      b.disabled = h.mort || h.indisponible > 0 || h.enTransit || enBataille;
      const bonusP = Math.round((h.puissance - 1) * 100);
      const bonusPertes = Math.round((1 - h.pertes) * 100);
      b.innerHTML = `<strong>${h.mort ? "☠ " : ""}${h.nom}</strong><span>${h.titre}</span>
        <span class="forces">${h.mort ? "Tombé au combat — perdu pour toute la campagne." : h.enTransit ? "▲ En transit avec sa flotte — indisponible jusqu'à la bataille d'arrivée." : h.indisponible > 0 ? "✚ Blessé — indisponible encore " + h.indisponible + " tour(s), puis il revient." : h.desc}</span>
        ${h.pouvoir ? `<span class="pouvoir-heros">⚡ ${h.pouvoir.nom} — ${h.pouvoir.desc}.</span>` : ""}
        <span class="stats-heros">Puissance +${bonusP}% · Pertes ${bonusPertes >= 0 ? "-" + bonusPertes : "+" + Math.abs(bonusPertes)}% · Moral +${h.moral}</span>`;
      b.addEventListener("click", () => { herosChoisi = h; afficherTout(); });
      zoneH.appendChild(b);
    });
  }
  // Tactiques (+ speciale)
  const zoneT = $("choix-tactique"); zoneT.innerHTML = "";
  const toutes = [...TACTIQUES, { id:"speciale", nom:"★ " + fa.speciale.nom, desc:fa.speciale.desc, mult:fa.speciale.bonus, pertes:0.8, cout:fa.speciale.cout }];
  toutes.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (tactiqueChoisie.id === t.id ? " choisi" : "");
    if (tactiqueChoisie.id === t.id) { b.style.background = fa.couleur; b.style.borderColor = fa.couleur; b.style.color = "#050505"; }
    b.textContent = t.nom; b.title = t.desc;
    b.disabled = enBataille;
    b.addEventListener("click", () => { tactiqueChoisie = t; afficherTout(); });
    zoneT.appendChild(b);
  });
  const zoneD = $("choix-deploiement"); zoneD.innerHTML = "";
  DEPLOIEMENTS.forEach(d => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bouton-choix" + (deploiementChoisi === d ? " choisi" : "");
    if (deploiementChoisi === d) { b.style.background = fa.couleur; b.style.borderColor = fa.couleur; b.style.color = "#050505"; }
    b.textContent = `${d.nom} (${d.cout} crédits)`;
    b.disabled = enBataille;
    b.addEventListener("click", () => { deploiementChoisi = d; afficherTout(); });
    zoneD.appendChild(b);
  });
  const coutTotal = deploiementChoisi.cout + (tactiqueChoisie.cout || 0);
  const herosOk = !herosChoisi || (!herosChoisi.mort && herosChoisi.indisponible <= 0 && !herosChoisi.enTransit);
  const transitActif = (etat.flottesTransit || []).filter(fl => fl.campIndex === indexActif());
  const flotteEngagee = transitActif.reduce((somme, fl) => somme + (fl.deploiement ? fl.deploiement.force * 0.5 : 15), 0);
  const peutAttaquer = cible && cible.proprietaire !== propActif && !renfortFaitCeTour && actif.credits >= coutTotal
    && actif.flotte - flotteEngagee >= 15 && transitActif.length < MAX_FLOTTES_TRANSIT
    && herosOk && !enBataille && !etat.fini;
  const boutonAttaque = $("bouton-attaquer");
  boutonAttaque.disabled = !peutAttaquer;
  boutonAttaque.style.background = fa.couleur;
  boutonAttaque.style.borderColor = fa.couleur;
  boutonAttaque.style.color = "#050505";
  const estBouton = cible && cible.proprietaire !== propActif ? estimationCible() : null;
  const departAffiche = estBouton ? estBouton.depart : departChoisi;
  boutonAttaque.textContent = enBataille ? "Flotte en mouvement…"
    : cible && cible.proprietaire !== propActif
      ? `Lancer la flotte sur ${cible.nom} (${coutTotal} crédits, arrivée tour ${estBouton ? estBouton.tourArrivee : "?"})` : "Lancer l'offensive";
  // Selection depart -> cible, toujours visible au-dessus du bouton.
  const zoneSelection = $("selection-attaque");
  if (zoneSelection) zoneSelection.innerHTML =
    `<span>🚀 <strong>Départ :</strong> ${departAffiche ? departAffiche.nom : "ta planète la plus proche de la cible (clique une de tes planètes pour choisir)"}</span>`
    + `<span>🎯 <strong>Cible :</strong> ${cible ? cible.nom + (cible.proprietaire === propActif ? " (déjà à toi)" : "") : "aucune — clique une planète ennemie ou neutre"}</span>`
    + `<span>💰 <strong>Coût total :</strong> ${coutTotal} crédits (${deploiementChoisi.nom.toLowerCase()} ${deploiementChoisi.cout} + ${tactiqueChoisie.nom.toLowerCase()} ${tactiqueChoisie.cout || 0}) · tu as ${entier(actif.credits)} crédits</span>`;
  // Raison ecrite en direct : le bouton n'est jamais grise sans explication.
  const zoneRaison = $("raison-attaque");
  if (zoneRaison) {
    const coutTactique = tactiqueChoisie.cout || 0;
    zoneRaison.textContent = etat.fini ? "La partie est terminée."
      : enBataille ? "⏳ Une bataille ou un tour est en cours : attends la fin de la séquence, puis à toi de jouer."
      : renfortFaitCeTour ? "🛡 Tu as déjà renforcé une garnison ce tour-ci : on ne peut pas renforcer ET attaquer le même tour. Clique « ⏭ Fin du tour », tu attaqueras au prochain tour."
      : !cible ? "🎯 Choisis une planète à attaquer sur la carte : clique une planète ennemie ou neutre (la sphère ou son nom). Ta tactique et ta flotte choisies sont gardées."
      : cible.proprietaire === propActif ? `🏳 ${cible.nom} est déjà à toi : clique une planète ennemie ou neutre pour l'attaquer (ta planète sert de départ).`
      : transitActif.length >= MAX_FLOTTES_TRANSIT ? `▲ Tes ${MAX_FLOTTES_TRANSIT} flottes sont déjà en route (${transitActif.map(fl => fl.cibleNom + " au tour " + fl.tourArrivee).join(", ")}) : attends une arrivée, ou clique Fin du tour.`
      : actif.credits < coutTotal ? `💰 Il te manque ${entier(coutTotal - actif.credits)} crédits : ${deploiementChoisi.nom.toLowerCase()} ${deploiementChoisi.cout} + ${tactiqueChoisie.nom.toLowerCase()} ${coutTactique} = ${coutTotal} crédits, et tu en as ${entier(actif.credits)}. Choisis une flotte moins chère ou clique Fin du tour pour encaisser ton revenu (+${revenuCamp(indexActif())}/tour).`
      : actif.flotte - flotteEngagee < 15 ? `🚀 Pas assez de vaisseaux libres : ta flotte est de ${entier(actif.flotte)}, dont ${entier(flotteEngagee)} déjà engagés en transit. Attends le retour d'une flotte ou clique Fin du tour.`
      : !herosOk ? `⚔ ${herosChoisi ? herosChoisi.nom : "Ton héros"} ne peut pas mener cette flotte (mort, blessé ou déjà en transit) : choisis un autre héros ci-dessus.`
      : `✅ Prêt : ${departAffiche ? departAffiche.nom : "ta planète la plus proche"} → ${cible.nom}, ${coutTotal} crédits, arrivée et bataille au tour ${estBouton ? estBouton.tourArrivee : "?"}. Clique le bouton pour lancer la flotte.`;
    zoneRaison.classList.toggle("raison-prete", !!peutAttaquer);
  }
  const planeteRenfort = departChoisi && departChoisi.proprietaire === propActif ? departChoisi
    : (cible && cible.proprietaire === propActif ? cible : null);
  $("bouton-defendre").hidden = !planeteRenfort;
  $("bouton-defendre").disabled = actif.credits < 15 || enBataille || etat.fini || renfortFaitCeTour;
  $("bouton-defendre").textContent = renfortFaitCeTour ? "Garnison renforcée ✓ — clique Fin du tour"
    : planeteRenfort ? `Renforcer la garnison de ${planeteRenfort.nom} (15 crédits)` : "Renforcer la garnison (15 crédits)";
  majBoutonsFinTour(); // Fin du tour : toujours disponible pendant le tour
  const conseil = $("conseil-stratege");
  if (conseil) { conseil.textContent = conseilStratege(); conseil.style.borderLeftColor = fa.couleur; }
  sauvegarderPartie(); // toujours : un rechargement ne doit pas annuler l'action lancee
}

// ---- Trajet visible des vaisseaux ----
// Les flottes en route ne sont plus dessinees sur la carte (demande de Nicolas) :
// l'info reste dans le journal et sous le bouton. Petite pause de rythme seulement.
async function trajetFlotte() { await attendre(350); }
function explosions(planete) {
  const carte = mondeCarte() || $("carte-guerre");
  const posE = posAffichage(planete);
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "explosion";
    s.style.left = (posE.x + hasard(-4, 4)) + "%";
    s.style.top = (posE.y + hasard(-5, 5)) + "%";
    s.style.animationDelay = (i * 0.12) + "s";
    carte.appendChild(s);
    setTimeout(() => s.remove(), 2400);
  }
}
function ondeConquete(planete, couleur) {
  const carte = mondeCarte() || $("carte-guerre");
  if (!carte) return;
  for (let i = 0; i < 2; i++) {
    const onde = document.createElement("span");
    onde.className = "onde-conquete";
    const posO = posAffichage(planete); onde.style.left = posO.x + "%"; onde.style.top = posO.y + "%";
    onde.style.borderColor = couleur;
    onde.style.boxShadow = `0 0 24px ${couleur}, inset 0 0 24px ${couleur}`;
    onde.style.animationDelay = (i * 0.35) + "s";
    carte.appendChild(onde);
    setTimeout(() => onde.remove(), 2200);
  }
}
function renfortsVisuels(liste) {
  const carte = mondeCarte() || $("carte-guerre");
  if (!carte) return;
  liste.forEach(({ planete, gain, couleur }) => {
    const s = document.createElement("span");
    s.className = "renfort-visuel";
    s.textContent = "+" + entier(gain);
    const posR = posAffichage(planete); s.style.left = posR.x + "%"; s.style.top = (posR.y - 4) + "%";
    s.style.color = couleur;
    carte.appendChild(s);
    setTimeout(() => s.remove(), 2600);
  });
}
function effetEcran(classe) {
  const e = $("effet-ecran");
  e.className = "effet-ecran " + classe;
  e.hidden = false;
  setTimeout(() => { e.hidden = true; }, 1600);
}

// Pouvoir special : se declenche au hasard pendant la bataille, effet visible.
function declencherPouvoir(heros, campNom, planeteNom) {
  const neutre = { puissance:1, pertes:1, moral:0 };
  if (!heros || !heros.pouvoir || Math.random() >= heros.pouvoir.chance) return neutre;
  const p = heros.pouvoir;
  journal(`⚡ Pouvoir — ${heros.nom} (${campNom}) : ${p.nom} ! ${p.desc} à ${planeteNom}.`, "journal-pouvoir");
  return { puissance:p.puissance, pertes:p.pertes, moral:p.moral };
}
// Sort du heros apres la bataille : mort definitive (rare) ou blessure 1-2 tours.
const RISQUES_HEROS = {
  attaquant:{ "victoire-ecrasante":[0.01,0.08], "victoire":[0.02,0.12], "victoire-couteuse":[0.05,0.28],
    "defaite-serree":[0.07,0.32], "defaite":[0.10,0.35], "deroute":[0.16,0.40] },
  defenseur:{ "victoire-ecrasante":[0.10,0.32], "victoire":[0.06,0.28], "victoire-couteuse":[0.04,0.22],
    "defaite-serree":[0.02,0.15], "defaite":[0.015,0.10], "deroute":[0.01,0.07] }
};
function sortHeros(heros, role, issue, campNom, planeteNom, campIndex) {
  if (!heros || heros.mort) return null;
  const [pMort, pBlessure] = (RISQUES_HEROS[role] || {})[issue] || [0.02, 0.15];
  const tirage = Math.random();
  if (tirage < pMort) {
    heros.mort = true; heros.indisponible = 0; heros.blessureTour = null;
    journal(`☠ ${heros.nom} (${campNom}) est TOMBÉ AU COMBAT à ${planeteNom}. Perdu définitivement pour toute la campagne : son nom rejoint les héros morts.`, "journal-mort");
    noterHistorique(`☠ ${heros.nom} (${campNom}) tombe au combat à ${planeteNom}.`, "journal-mort");
    return "mort";
  }
  if (tirage < pMort + pBlessure) {
    const grave = ["victoire-couteuse","defaite-serree","defaite","deroute"].includes(issue)
      || (role === "defenseur" && issue === "victoire-ecrasante");
    heros.indisponible = grave && Math.random() < 0.65 ? 2 : 1;
    heros.blessureTour = etat.tour; heros.blessureCamp = campIndex;
    journal(`✚ ${heros.nom} (${campNom}) est blessé à ${planeteNom} : évacué, indisponible ${heros.indisponible} tour(s), puis il reviendra au front.`, "journal-evenement");
    return "blesse";
  }
  return null;
}

// ---- Flottes en transit : 1 a 3 tours d'attente selon la distance ----
// Lancement au tour T, arrivee et bataille au debut du tour T + duree du camp
// attaquant (avant son action de ce tour-la). Pendant l'attente : credits deja
// payes, heros embarque indisponible, flotte engagee, defense qui se renforce.
async function lancerFlotte(indexCamp, humain, options) {
  const opts = options || {};
  const camp = etat.camps[indexCamp];
  const planete = opts.cible || cible;
  const depart = planeteDepart(planete, propCamp(indexCamp));
  const heros = opts.heros !== undefined ? opts.heros : herosChoisi;
  const tactique = opts.tactique || tactiqueChoisie;
  const deploiement = opts.deploiement || deploiementChoisi;
  const cout = opts.cout != null ? opts.cout : deploiement.cout + (tactique.cout || 0);
  if (!planete || planete.proprietaire === propCamp(indexCamp)) return null;
  if ((etat.flottesTransit || []).filter(fl => fl.campIndex === indexCamp).length >= MAX_FLOTTES_TRANSIT) return null;
  if (camp.credits < cout) return null;
  const tours = toursTrajet(depart, planete);
  camp.credits = Math.max(0, camp.credits - cout);
  if (heros && !heros.mort && heros.indisponible <= 0 && !heros.enTransit) heros.enTransit = true; else if (heros) return null;
  const flotte = { id:etat.prochainIdFlotte++, campIndex:indexCamp, humain:!!humain,
    departNom:depart.nom, cibleNom:planete.nom, herosNom:heros ? heros.nom : null,
    tactique:{ id:tactique.id, nom:tactique.nom, desc:tactique.desc, mult:tactique.mult, pertes:tactique.pertes, cout:tactique.cout || 0 },
    deploiement:{ id:deploiement.id, nom:deploiement.nom, force:deploiement.force, cout:deploiement.cout },
    cout, forceIA:opts.forceIA || null, distanceCases:distanceCases(depart, planete),
    dureeTours:tours, tourDepart:etat.tour, tourArrivee:etat.tour + tours };
  etat.flottesTransit.push(flotte);
  if (humain && typeof toastProduit === "function") toastProduit(`Flotte lancée : ${depart.nom} → ${planete.nom}, arrivée au tour ${flotte.tourArrivee}.`, "succes");
  if (humain && typeof sonProduit === "function") sonProduit("laser");
  journal(`▲ Tour ${etat.tour} — ${etiquetteCamp(indexCamp)} lance sa flotte de ${depart.nom} (${depart.grille}) vers ${planete.nom} (${planete.grille})${heros ? ", menée par " + heros.nom : ""} : ${flotte.distanceCases.toFixed(1).replace(".", ",")} cases de grille galactique, ${tours} tour(s) de trajet, arrivée et bataille au tour ${flotte.tourArrivee}. ${cout} crédits engagés dès maintenant${heros ? ", " + heros.nom + " est indisponible pendant le voyage" : ""}.`, "journal-evenement");
  journal(`Pendant l'attente, ${planete.nom} se renforcera et l'adversaire pourra réagir : c'est le risque des longs trajets. ${etiquetteCamp(indexCamp)} peut agir à ses prochains tours (renforcer, tenir, ou lancer une autre flotte, ${MAX_FLOTTES_TRANSIT} maximum en transit).`);
  noterHistorique(`▲ ${etiquetteCamp(indexCamp)} lance une flotte ${depart.nom} → ${planete.nom} (${tours} tour(s), arrivée tour ${flotte.tourArrivee}).`, "journal-evenement");
  if (herosChoisi && herosChoisi.enTransit)
    herosChoisi = herosDisponibles(campActif().heros)[0] || null;
  afficherTout();
  const etape = { x:depart.x + (planete.x - depart.x) * 0.16, y:depart.y + (planete.y - depart.y) * 0.16 };
  await trajetFlotte(depart, etape, camp.faction,
    deploiement.id === "grande" ? 7 : deploiement.id === "petite" ? 3 : 5, 900);
  afficherTout();
  return flotte;
}
async function resoudreArrivees(indexCamp) {
  let arrivee;
  while (!etat.fini && (arrivee = (etat.flottesTransit || [])
      .filter(fl => fl.campIndex === indexCamp && fl.tourArrivee <= etat.tour)
      .sort((a,b) => a.tourArrivee - b.tourArrivee || a.id - b.id)[0])) {
    arrivee.enBataille = true; // gardee dans la sauvegarde jusqu'a l'issue
    const camp = etat.camps[indexCamp];
    const heros = camp.heros.find(h => h.nom === arrivee.herosNom) || null;
    if (heros) heros.enTransit = false;
    const planete = etat.planetes.find(p => p.nom === arrivee.cibleNom);
    if (!planete) continue;
    if (planete.proprietaire === propCamp(indexCamp)) {
      journal(`▲ La flotte de ${etiquetteCamp(indexCamp)} arrive à ${planete.nom} au tour ${etat.tour}… mais la planète est déjà à elle. Les vaisseaux se mettent en orbite de garde${heros ? ", " + heros.nom + " est de nouveau disponible" : ""}.`, "journal-evenement");
      noterHistorique(`▲ Flotte de ${etiquetteCamp(indexCamp)} arrivée à ${planete.nom}, déjà conquise : pas de bataille.`, "journal-evenement");
      etat.flottesTransit = etat.flottesTransit.filter(fl => fl.id !== arrivee.id);
      afficherTout();
      continue;
    }
    journal(`▲ ARRIVÉE au tour ${etat.tour} : la flotte de ${etiquetteCamp(indexCamp)} sort de l'hyperespace devant ${planete.nom} après ${arrivee.dureeTours} tour(s) de trajet. La garnison a eu le temps de se renforcer (${entier(planete.garnisonActuelle)}).`, "journal-titre");
    afficherTout();
    await bataille(planete, indexCamp, etat.mode === "duo" || indexCamp === 0, arrivee);
    etat.flottesTransit = etat.flottesTransit.filter(fl => fl.id !== arrivee.id);
    if (verifierFin()) return;
  }
  afficherTout();
}


// ---- Petites videos de bataille : cinematique canvas victoire / defaite ----
// Tout est dessine en code, aucune image officielle ni externe. Passe
// realisme : vaisseaux ombres et detailles par faction, planete procedurale
// (terminateur, atmosphere, surface selon terrain), espace en parallaxe,
// tirs a coeur blanc, boucliers, explosions en particules, camera cinema.
// Couleurs : tout vient de faction.couleur (carte/pastilles/panneau), aucune
// couleur de tir separee : coque, bandeau, tirs, bouclier, moteurs, nebuleuse.
const IDENTITES_CINEMA = {
  "republique":{ forme:"venator", vaisseau:"croiseurs Venator et chasseurs ARC-170" },
  "separatistes":{ forme:"vautour", vaisseau:"vaisseaux-mères Lucrehulk et chasseurs vautours" },
  "empire":{ forme:"destroyer", vaisseau:"destroyers stellaires et chasseurs TIE" },
  "rebelles":{ forme:"xwing", vaisseau:"croiseurs Mon Calamari et X-wing" },
  "nouvelle-republique":{ forme:"t70", vaisseau:"croiseurs Starhawk et X-wing T-70" },
  "premier-ordre":{ forme:"tiefo", vaisseau:"destroyers Resurgent et chasseurs TIE/fo" },
  "resistance":{ forme:"awing", vaisseau:"croiseurs Raddus et A-wing" },
  "mandaloriens":{ forme:"gantelet", vaisseau:"Kom'rk et chasseurs Fang" },
  "hutts":{ forme:"barge", vaisseau:"barges de cartel des Hutts" },
  "aube-ecarlate":{ forme:"yacht", vaisseau:"yachts type First Light" },
  "pyke":{ forme:"convoi", vaisseau:"convois d'épice blindés et escorteurs" },
  "soleil-noir":{ forme:"dague", vaisseau:"StarViper du Soleil Noir" },
  "neutre":{ forme:"milice", vaisseau:"cargos et intercepteurs de milice" }
};
let cinematiqueEnCours = false;

// Petits utilitaires couleur (hex -> melanges pour ombres et lumieres).
function rgbHex(hex) { const s = String(hex);
  if (s.startsWith("rgb")) return s.match(/\d+/g).slice(0,3).map(Number);
  const n = parseInt(s.replace("#",""), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function melange(hexA, hexB, f) { const a = rgbHex(hexA), b = rgbHex(hexB);
  return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*f)).join(",")})`; }
function rgbaHex(hex, alpha) { const [r,g,b] = rgbHex(hex); return `rgba(${r},${g},${b},${alpha})`; }

// Vaisseaux refaits (demande de Nicolas) : vue 3/4 legerement plongeante,
// proportions credibles, capital + chasseur propres a chaque faction.
// Coques realistes (gris, organique, sombre...) et accents exactement a la
// couleur de la faction du jeu. Nez vers +x, boite environ 116x76.
function dessinerVaisseauCinema(ctx, v, camp, idt, t, lumiere) {
  const forme = idt.forme, capital = (v.rang ?? 0) < 2;
  const acc = camp.couleur;
  const accClair = melange(acc, "#ffffff", .45), accSombre = melange(acc, "#000000", .45);
  ctx.save(); ctx.translate(v.x, v.y); ctx.rotate(v.angle);
  const ech = v.taille / 80 * (capital ? 1.04 : 1.05);
  ctx.scale(ech, ech);
  // --- Outils de dessin ---
  const chemin = pts => { ctx.beginPath();
    pts.forEach((p,i)=> i ? ctx.lineTo(p[0],p[1]) : ctx.moveTo(p[0],p[1])); ctx.closePath(); };
  const poly = (pts, rempl, trait) => { chemin(pts); ctx.fillStyle = rempl; ctx.fill();
    if (trait !== false) { ctx.strokeStyle = "rgba(4,6,12,.72)"; ctx.lineWidth = 1.3; ctx.stroke(); } };
  // Polygone ombre : degrade du bord eclaire (haut) vers le bord sombre (bas).
  const polyOmbre = (pts, clair, sombre) => {
    const ys = pts.map(p=>p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, clair); g.addColorStop(.55, melange(clair, sombre, .45)); g.addColorStop(1, sombre);
    poly(pts, g); };
  const ligne = (x1,y1,x2,y2,coul,larg) => { ctx.strokeStyle = coul; ctx.lineWidth = larg || 1.1;
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); };
  const ell = (x,y,rx,ry,rempl,rot) => { ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,rot||0,0,7); ctx.fillStyle = rempl; ctx.fill();
    ctx.strokeStyle = "rgba(4,6,12,.6)"; ctx.lineWidth = 1.1; ctx.stroke(); };
  const circ = (x,y,r,rempl) => ell(x,y,r,r,rempl);
  // Panneaux : lignes fines decoupees dans une coque.
  const panneaux = (pts, pas) => { ctx.save(); chemin(pts); ctx.clip();
    ctx.strokeStyle = "rgba(8,12,20,.34)"; ctx.lineWidth = .8;
    for (let lx = -58; lx <= 60; lx += (pas||10)) { ctx.beginPath();
      ctx.moveTo(lx, -42); ctx.lineTo(lx - 9, 42); ctx.stroke(); }
    for (let ly = -34; ly <= 34; ly += 8) { ctx.beginPath();
      ctx.moveTo(-62, ly); ctx.lineTo(62, ly + 4); ctx.stroke(); }
    // Reflet de lumiere sur le haut de la coque.
    const r = ctx.createLinearGradient(0,-40,0,4);
    r.addColorStop(0,"rgba(255,255,255,.30)"); r.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle = r; ctx.fillRect(-62,-42,124,46);
    ctx.restore(); };
  // Rangee de fenetres eclairees.
  const fenetres = (x0,x1,y,n) => { ctx.fillStyle = "rgba(255,240,200,.92)";
    for (let i=0;i<n;i++) { const x = x0 + (x1-x0)*(n<2?0:i/(n-1));
      if ((i + Math.floor(v.graine*7)) % 6 === 5) continue;
      ctx.fillRect(x, y, 2.1, 1.5); } };
  // Moteur : tuyere + lueur + trainee scintillante vers -x.
  const flick = .8 + .2 * Math.sin(t*29 + v.graine*19);
  const moteur = (x,y,r,coul) => { const c = coul || acc;
    const tr = ctx.createLinearGradient(x,0,x-34*flick,0);
    tr.addColorStop(0, rgbaHex(c,.6)); tr.addColorStop(1, rgbaHex(c,0));
    ctx.fillStyle = tr; ctx.beginPath();
    ctx.moveTo(x, y-r*.75); ctx.lineTo(x-34*flick, y); ctx.lineTo(x, y+r*.75);
    ctx.closePath(); ctx.fill();
    ell(x,y,r*.72,r,"#232a36");
    const g = ctx.createRadialGradient(x-1,y,0,x-1,y,r*1.7*flick);
    g.addColorStop(0,"rgba(255,255,255,.96)"); g.addColorStop(.4, rgbaHex(c,.9));
    g.addColorStop(1, rgbaHex(c,0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x-1,y,r*1.7*flick,0,7); ctx.fill(); };
  const lisere = pts => { if (!camp.lisere) return;
    chemin(pts); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); };
  // Ombre portee douce sous le vaisseau.
  ctx.save(); ctx.translate(lumiere.x*6, 10 + lumiere.y*4);
  ctx.fillStyle = "rgba(0,0,0,.34)";
  ctx.beginPath(); ctx.ellipse(0,0,capital?52:36,capital?15:11,0,0,7); ctx.fill(); ctx.restore();

  // ================= CAPITAL =================
  if (capital) {
    if (forme === "destroyer" || forme === "tiefo") { // destroyer / Resurgent
      const sombre = forme === "tiefo";
      const haut = sombre ? "#5b6472" : "#c9d1dc", bas = sombre ? "#20262f" : "#5d6774";
      const coque = [[60,2],[6,-13],[-40,-27],[-47,-14],[-40,4],[-47,20],[-38,30],[4,17]];
      const flanc = [[60,2],[4,17],[-38,30],[-34,38],[8,26],[52,11]];
      polyOmbre(flanc, melange(bas,"#000000",.1), melange(bas,"#000000",.55)); // flanc sombre
      polyOmbre(coque, haut, bas); panneaux(coque, 9);
      // Terrasses decalees vers l'arriere.
      polyOmbre([[34,0],[2,-9],[-30,-18],[-34,-6],[-30,6],[-32,16],[0,11]], melange(haut,"#ffffff",.12), bas);
      polyOmbre([[14,-1],[-8,-7],[-30,-12],[-32,-3],[-30,7],[-10,7]], melange(haut,"#ffffff",.2), melange(bas,"#ffffff",.08));
      // Tranchee laterale + liseres faction le long des aretes.
      ligne(56,4,-38,27,accSombre,2.4); ligne(56,0,-40,-24,acc,2.2);
      ligne(30,-4,-28,13,"rgba(10,14,22,.5)",1.4);
      fenetres(-26,26,9,9); fenetres(-30,8,-13,7);
      // Tour de commandement en T + deux globes.
      poly([[-36,-3],[-28,-3],[-28,5],[-36,5]], melange(bas,"#000000",.2));
      polyOmbre([[-44,-19],[-38,-19],[-38,17],[-44,17]], haut, bas);
      circ(-41,-19,5.2,melange(haut,"#ffffff",.15)); circ(-41,17,5.2,melange(haut,"#ffffff",.15));
      ligne(-44,-1,-38,-1,acc,2);
      moteur(-46,-12,4.6, forme==="destroyer" ? "#7cc4ff" : acc);
      moteur(-48,1,5.4, forme==="destroyer" ? "#7cc4ff" : acc);
      moteur(-46,14,4.6, forme==="destroyer" ? "#7cc4ff" : acc);
      lisere(coque);
    }
    else if (forme === "venator") {
      const haut = "#cfd6df", bas = "#626c7a";
      const coque = [[60,1],[14,-12],[-34,-24],[-46,-12],[-38,2],[-46,16],[-32,26],[12,15]];
      polyOmbre([[60,1],[12,15],[-32,26],[-28,34],[16,23],[52,9]], bas, melange(bas,"#000000",.5));
      polyOmbre(coque, haut, bas); panneaux(coque, 9);
      // Hangar dorsal central aux couleurs de la faction.
      poly([[44,0],[8,-5],[-30,-5],[-34,1],[-30,7],[8,6]], acc);
      ligne(44,0,-33,1,accClair,1.6);
      ligne(56,-1,-36,-21,acc,2.2); ligne(56,3,-34,23,accSombre,2.2);
      fenetres(-28,24,11,8);
      // Deux tours de commandement jumelles.
      [-13,9].forEach(dy => { poly([[-40,dy],[-32,dy],[-32,dy+7],[-40,dy+7]], melange(bas,"#000000",.15));
        polyOmbre([[-46,dy-3],[-36,dy-3],[-36,dy+10],[-46,dy+10]], haut, bas);
        ligne(-46,dy+3,-36,dy+3,acc,1.8); });
      moteur(-45,-7,4.4); moteur(-47,2,5); moteur(-45,11,4.4);
      lisere(coque);
    }
    else if (forme === "vautour") { // Lucrehulk : anneau + noyau
      const haut = "#b9a98e", bas = "#5e5340";
      ctx.save(); ctx.rotate(-.06);
      // Anneau (ellipse epaisse) ouvert vers l'avant.
      ctx.lineWidth = 15; ctx.strokeStyle = melange(bas,"#ffffff",.18);
      ctx.beginPath(); ctx.ellipse(-4,0,44,30,0,.5,Math.PI*2-.5); ctx.stroke();
      ctx.lineWidth = 15; ctx.strokeStyle = "rgba(255,255,255,.16)";
      ctx.beginPath(); ctx.ellipse(-4,-3,44,30,0,Math.PI*1.05,Math.PI*1.75); ctx.stroke();
      ctx.lineWidth = 3; ctx.strokeStyle = acc;
      ctx.beginPath(); ctx.ellipse(-4,0,51,36.5,0,.55,Math.PI*2-.55); ctx.stroke();
      ctx.lineWidth = 1.4; ctx.strokeStyle = "rgba(8,10,16,.55)";
      for (let i=0;i<10;i++){ const a=.7+i*.55;
        ligne(-4+Math.cos(a)*37, Math.sin(a)*24, -4+Math.cos(a)*51, Math.sin(a)*36.5, "rgba(8,10,16,.5)", 1.2); }
      // Bras d'amarrage vers l'avant.
      polyOmbre([[34,-20],[52,-13],[50,-6],[32,-11]], haut, bas);
      polyOmbre([[34,20],[52,13],[50,6],[32,11]], haut, bas);
      // Noyau central spherique + antenne.
      const g = ctx.createRadialGradient(-12,-9,3,-4,0,22);
      g.addColorStop(0,"#e6dcc4"); g.addColorStop(.6,haut); g.addColorStop(1,bas);
      circ(-4,0,19,g); ligne(-4,-19,-4,-30,bas,2.4); circ(-4,-31,2.6,acc);
      fenetres(-16,8,5,6);
      ctx.restore();
      moteur(-50,-14,4); moteur(-52,0,4.6); moteur(-50,14,4);
    }
    else if (forme === "xwing" || forme === "t70" || forme === "awing") { // Mon Calamari / Starhawk / Raddus
      const haut = forme==="awing" ? "#c8b8a4" : "#b7c3c9", bas = "#525e66";
      // Coque organique bosselee (courbe de Bezier).
      const coqueChemin = () => { ctx.beginPath();
        ctx.moveTo(62,1);
        ctx.bezierCurveTo(44,-11, 12,-18, -20,-16);
        ctx.bezierCurveTo(-42,-14, -54,-6, -52,2);
        ctx.bezierCurveTo(-50,12, -32,19, -4,20);
        ctx.bezierCurveTo(28,21, 52,12, 62,1); ctx.closePath(); };
      ctx.save(); ctx.translate(0,7); coqueChemin();
      ctx.fillStyle = melange(bas,"#000000",.45); ctx.fill(); ctx.restore();
      const g = ctx.createLinearGradient(0,-26,0,28);
      g.addColorStop(0, melange(haut,"#ffffff",.28)); g.addColorStop(.5,haut); g.addColorStop(1,bas);
      coqueChemin(); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = "rgba(4,6,12,.65)"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.save(); coqueChemin(); ctx.clip();
      // Bosses organiques + marquages faction.
      [[26,-7,10],[2,-11,12],[-26,-6,9],[14,8,11],[-14,9,10],[40,3,7]].forEach(([x,y,r],i)=>{
        const bg = ctx.createRadialGradient(x-r*.4,y-r*.4,1,x,y,r);
        bg.addColorStop(0,"rgba(255,255,255,.22)"); bg.addColorStop(1,"rgba(0,0,0,.12)");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); });
      ctx.globalAlpha = .9;
      ligne(52,-2,-34,-9,acc,3.2); ligne(50,5,-36,12,accSombre,3);
      ligne(30,-12,-6,-15,accClair,1.8);
      ctx.globalAlpha = 1; ctx.restore();
      // Ailerons arriere + poupe effilee.
      polyOmbre([[-40,-10],[-58,-24],[-52,-4],[-38,-2]], haut, bas);
      polyOmbre([[-40,13],[-58,27],[-52,7],[-38,5]], haut, bas);
      // Dome de commandement + antennes.
      ell(-16,-13,11,7.5,melange(haut,"#ffffff",.18));
      ligne(-20,-19,-24,-29,bas,1.8); circ(-24,-30,2,acc);
      fenetres(-34,30,14,10); fenetres(-20,18,-17,7);
      if (forme === "awing") { // Raddus : ailerons arriere
        polyOmbre([[-38,-14],[-56,-30],[-48,-8],[-34,-4]], haut, bas);
        polyOmbre([[-38,16],[-56,32],[-48,10],[-34,6]], haut, bas); }
      moteur(-50,-8,4.6); moteur(-52,3,5.4); moteur(-50,14,4.6);
    }
    else if (forme === "gantelet") { // Kom'rk : ailes relevees
      const haut = "#aeb9c6", bas = "#49525f";
      // Aile lointaine (derriere, plus sombre) relevee.
      polyOmbre([[2,-8],[-26,-38],[-40,-36],[-24,-6]], melange(haut,"#000000",.25), bas);
      ligne(-24,-34,-4,-10,accSombre,3);
      // Fuselage central.
      const fus = [[56,0],[30,-8],[-6,-11],[-34,-8],[-44,0],[-34,9],[-4,12],[30,8]];
      polyOmbre(fus, haut, bas); panneaux(fus, 10);
      poly([[40,-3],[6,-5],[-20,-4],[-20,2],[8,4],[38,3]], acc); // bandeau
      ell(30,-3,10,5.5,"#10161f"); // verriere
      // Aile proche relevee vers le bas de l'image (perspective 3/4).
      polyOmbre([[6,7],[-16,40],[-32,38],[-20,8]], haut, bas);
      ligne(-28,35,2,10,acc,3.4);
      fenetres(-30,16,7,6);
      moteur(-44,-5,4.2); moteur(-46,3,4.8);
      lisere(fus);
    }
    else if (forme === "barge") { // barge de cartel trapue + voiles
      const haut = "#c2a878", bas = "#5f4c2c";
      polyOmbre([[-6,-10],[-30,-36],[-44,-34],[-30,-8]], melange(acc,"#ffffff",.25), accSombre); // voile
      const coque = [[52,-6],[30,-16],[-28,-18],[-48,-6],[-48,12],[-26,22],[30,18],[52,8]];
      polyOmbre([[52,8],[30,18],[-26,22],[-22,30],[32,25],[50,15]], bas, melange(bas,"#000000",.5));
      polyOmbre(coque, haut, bas); panneaux(coque, 11);
      ell(-2,-10,20,10,melange(haut,"#ffffff",.2)); // dôme de pont
      ligne(-20,-14,16,-14,acc,3);
      fenetres(-36,34,10,10);
      polyOmbre([[8,14],[-16,34],[-30,32],[-18,13]], melange(acc,"#ffffff",.1), accSombre); // voile basse
      moteur(-49,-4,4.6); moteur(-50,7,5);
      lisere(coque);
    }
    else if (forme === "yacht") { // First Light effile
      const haut = "#d8d2c4", bas = "#5c5648";
      const coque = [[62,0],[34,-7],[-14,-10],[-42,-16],[-34,-2],[-42,14],[-12,11],[34,7]];
      polyOmbre(coque, haut, bas); panneaux(coque, 12);
      ligne(58,-1,-36,-13,acc,2.6); ligne(58,2,-36,11,accSombre,2.6);
      ell(18,-4,15,5,"#141a24"); // verriere panoramique
      fenetres(-28,30,6,9);
      // Anneau moteur arriere.
      ctx.lineWidth = 5; ctx.strokeStyle = melange(bas,"#ffffff",.15);
      ctx.beginPath(); ctx.ellipse(-42,0,7,13,0,0,7); ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = acc;
      ctx.beginPath(); ctx.ellipse(-42,0,10.5,16.5,0,0,7); ctx.stroke();
      moteur(-48,0,5.6);
      lisere(coque);
    }
    else if (forme === "convoi") { // remorqueur + conteneurs
      const haut = "#b08a5e", bas = "#54402a";
      // Conteneurs en train, decales en perspective.
      [[-44,-16],[-44,4],[-20,-19],[-20,1]].forEach(([x,y],i)=>{
        polyOmbre([[x,y],[x+22,y-3],[x+22,y+13],[x,y+16]], i%2?melange(haut,"#ffffff",.1):haut, bas);
        ligne(x+3,y+3,x+19,y+1,acc,2.4); ligne(x+11,y-2,x+11,y+14,"rgba(8,10,16,.45)",1.2); });
      // Remorqueur blinde devant.
      const tug = [[58,0],[38,-13],[8,-15],[0,-6],[0,9],[10,16],[38,13]];
      polyOmbre(tug, melange(haut,"#ffffff",.16), bas); panneaux(tug, 9);
      ell(34,-6,11,6,"#12181f"); ligne(52,-2,4,-12,acc,2.6);
      fenetres(6,36,9,5);
      moteur(-52,-8,4.4); moteur(-52,12,4.4);
      lisere(tug);
    }
    else if (forme === "dague") { // StarViper agrandi, sombre
      const haut = "#6d6478", bas = "#241d30";
      polyOmbre([[10,-6],[-22,-36],[-36,-33],[-18,-4]], melange(haut,"#000000",.2), bas); // aile haute
      const coque = [[62,0],[26,-8],[-18,-10],[-44,-20],[-36,0],[-44,20],[-16,11],[26,8]];
      polyOmbre(coque, haut, bas); panneaux(coque, 10);
      ligne(58,-1,-38,-16,acc,2.8); ligne(58,2,-38,16,accSombre,2.8);
      ell(24,-3,12,5,"#0d0a16");
      polyOmbre([[12,7],[-14,36],[-28,33],[-16,8]], haut, bas); // aile basse
      ligne(-24,30,8,10,acc,3);
      fenetres(-26,14,6,6);
      moteur(-45,-6,4.2); moteur(-47,3,4.8);
      lisere(coque);
    }
    else { // milice : cargo generique
      const haut = "#a9b0b8", bas = "#4c545e";
      const coque = [[52,0],[34,-13],[-30,-15],[-46,-6],[-46,12],[-28,19],[32,15]];
      polyOmbre(coque, haut, bas); panneaux(coque, 11);
      poly([[30,-12],[30,14],[16,15],[16,-13]], melange(bas,"#ffffff",.12));
      ligne(48,-2,-42,-12,acc,2.6); ell(38,-6,9,5,"#12181f");
      fenetres(-34,10,9,7);
      moteur(-47,-3,4.4); moteur(-48,8,4.8);
      lisere(coque);
    }
  }
  // ================= CHASSEUR =================
  else {
    if (forme === "destroyer" || forme === "tiefo") { // TIE / TIE/fo
      const panneau = (cx,cy) => { const pts = [];
        for (let i=0;i<6;i++){ const a = Math.PI/6 + i*Math.PI/3;
          pts.push([cx + Math.cos(a)*13, cy + Math.sin(a)*24]); }
        polyOmbre(pts, "#4a525e", "#141a22");
        ctx.save(); chemin(pts); ctx.clip();
        ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 1;
        for (let k=-2;k<=2;k++){ ligne(cx-14,cy+k*9,cx+14,cy+k*9,"rgba(0,0,0,.5)",1); }
        ctx.restore();
        ligne(cx,cy-23,cx,cy+23,acc,2.2); };
      panneau(-16,-4); // panneau lointain decale (perspective)
      ligne(-16,-4,0,0,"#2c333e",5); ligne(16,4,0,0,"#2c333e",5);
      const g = ctx.createRadialGradient(-4,-5,2,0,0,15);
      g.addColorStop(0,"#d5dce4"); g.addColorStop(.55,"#7d8794"); g.addColorStop(1,"#2b323c");
      circ(0,0,14,g);
      ell(5,0,7.5,8.5,"#0b0f16"); // hublot avant
      ligne(5,-8,5,8,acc,1.6); ligne(-2,-6,11,5,"rgba(255,255,255,.35)",1.2);
      panneau(17,5);
      if (forme === "tiefo") ligne(24,-14,27,16,acc,4); // bandeau special du TIE/fo
      moteur(-13,0,3.4, forme==="destroyer" ? "#7cc4ff" : acc);
    }
    else if (forme === "xwing" || forme === "t70") {
      const haut = "#d3d8dd", bas = "#5d666f";
      // Ailes en X : deux paires ouvertes.
      polyOmbre([[-2,-4],[-30,-34],[-40,-32],[-14,-3]], melange(haut,"#000000",.18), bas);
      polyOmbre([[-6,-3],[-34,-20],[-42,-17],[-16,-2]], haut, bas);
      ligne(-38,-31,-8,-5,acc,3); ligne(-40,-17,-12,-4,accSombre,2.4);
      const fus = [[58,0],[30,-5],[-18,-7],[-34,-3],[-34,4],[-16,8],[30,6]];
      polyOmbre(fus, haut, bas);
      poly([[44,-3],[16,-4],[16,3],[42,3]], acc); // nez colore faction
      ell(8,-4,11,5,"#10161f"); // cockpit
      polyOmbre([[-4,5],[-32,34],[-42,31],[-14,4]], haut, bas);
      polyOmbre([[-8,4],[-36,19],[-44,16],[-16,3]], melange(haut,"#000000",.12), bas);
      ligne(-40,30,-8,6,acc,3); ligne(-42,16,-12,5,accSombre,2.4);
      // Canons au bout des ailes.
      [[-40,-32],[-42,-17],[-42,31],[-44,16]].forEach(([x,y])=> ligne(x,y,x+13,y+(y<0?-2:2),"#222a34",2.2));
      moteur(-35,-4,3.6); moteur(-36,3,3.8);
      lisere(fus);
    }
    else if (forme === "awing") {
      const haut = "#d8d2c6", bas = "#5e584c";
      polyOmbre([[-14,-6],[-40,-30],[-48,-26],[-30,-3]], melange(haut,"#000000",.15), bas);
      const coque = [[58,0],[24,-9],[-26,-12],[-42,-4],[-42,7],[-24,14],[24,10]];
      polyOmbre(coque, haut, bas); panneaux(coque, 12);
      poly([[50,-3],[14,-6],[14,4],[48,4]], acc);
      ell(16,-4,12,5.5,"#10161f");
      polyOmbre([[-12,9],[-38,32],[-47,28],[-28,7]], haut, bas);
      ligne(-44,27,-16,10,acc,3);
      moteur(-43,-5,4); moteur(-44,6,4.2);
      lisere(coque);
    }
    else if (forme === "venator") { // chasseur ARC-170 / V-wing
      const haut = "#cdd5de", bas = "#5b6572";
      polyOmbre([[-4,-5],[-34,-32],[-43,-28],[-16,-3]], melange(haut,"#000000",.16), bas);
      const fus = [[56,0],[26,-7],[-22,-8],[-38,-3],[-38,5],[-20,9],[26,7]];
      polyOmbre(fus, haut, bas);
      poly([[42,-4],[12,-5],[12,4],[40,4]], acc);
      ell(10,-4,12,5.5,"#10161f"); ell(-12,-3,8,4.5,"#1a222d");
      polyOmbre([[-2,6],[-32,33],[-42,29],[-14,5]], haut, bas);
      ligne(-40,28,-8,7,acc,3); ligne(-41,-27,-10,-5,accSombre,2.6);
      moteur(-39,-3,3.8); moteur(-40,4,4);
      lisere(fus);
    }
    else if (forme === "vautour") { // chasseur vautour, croissant
      const haut = "#c4b294", bas = "#5e5340";
      // Ailes en croissant vers l'avant.
      polyOmbre([[34,-26],[6,-14],[-16,-16],[-30,-30],[-8,-34],[22,-34]], haut, bas);
      polyOmbre([[34,26],[6,14],[-16,16],[-30,30],[-8,34],[22,34]], melange(haut,"#000000",.12), bas);
      ligne(28,-30,-20,-20,acc,2.8); ligne(28,30,-20,20,accSombre,2.8);
      const corps = [[40,0],[14,-8],[-24,-9],[-38,0],[-24,10],[14,9]];
      polyOmbre(corps, melange(haut,"#ffffff",.14), bas);
      ell(22,-2,9,5,"#171208"); // oeil capteur
      circ(26,-2,2.6,acc);
      moteur(-39,0,4.2);
      lisere(corps);
    }
    else if (forme === "gantelet") { // Fang fighter
      const haut = "#b4bfcc", bas = "#49525f";
      polyOmbre([[0,-7],[-24,-38],[-38,-35],[-20,-5]], melange(haut,"#000000",.2), bas);
      ligne(-34,-33,-6,-9,accSombre,3);
      const fus = [[54,0],[28,-8],[-14,-10],[-36,-5],[-36,6],[-12,11],[28,8]];
      polyOmbre(fus, haut, bas);
      poly([[40,-4],[8,-5],[8,4],[38,4]], acc);
      ell(22,-3,10,5,"#10161f");
      polyOmbre([[4,8],[-18,40],[-32,37],[-18,9]], haut, bas);
      ligne(-28,34,0,10,acc,3.4);
      moteur(-37,0,4.2);
      lisere(fus);
    }
    else if (forme === "barge") { // esquif / chasseur de cartel
      const haut = "#c9ae7c", bas = "#5f4c2c";
      polyOmbre([[-8,-8],[-30,-32],[-42,-29],[-26,-6]], melange(acc,"#ffffff",.2), accSombre);
      const coque = [[50,-4],[26,-13],[-28,-14],[-44,-4],[-44,10],[-24,18],[28,14],[50,6]];
      polyOmbre(coque, haut, bas); panneaux(coque, 11);
      ell(2,-7,15,8,melange(haut,"#ffffff",.18));
      ligne(-14,-11,18,-11,acc,2.8); fenetres(-30,28,8,7);
      moteur(-45,2,4.4);
      lisere(coque);
    }
    else if (forme === "yacht") { // chasseur effile de l'Aube
      const haut = "#ddd6c8", bas = "#5c5648";
      polyOmbre([[-2,-5],[-36,-28],[-45,-24],[-18,-3]], melange(haut,"#000000",.14), bas);
      const coque = [[60,0],[30,-6],[-20,-8],[-42,-14],[-34,0],[-42,14],[-18,9],[30,6]];
      polyOmbre(coque, haut, bas);
      ligne(56,-1,-36,-11,acc,2.6); ligne(56,2,-36,11,accSombre,2.6);
      ell(18,-3,12,4.6,"#141a24");
      polyOmbre([[0,6],[-34,29],[-43,25],[-16,5]], haut, bas);
      moteur(-40,0,4);
      lisere(coque);
    }
    else if (forme === "convoi") { // escorteur Pyke
      const haut = "#b8905f", bas = "#54402a";
      polyOmbre([[-6,-7],[-34,-30],[-44,-26],[-24,-5]], melange(haut,"#000000",.16), bas);
      const coque = [[54,0],[32,-11],[-24,-13],[-42,-5],[-42,9],[-22,16],[32,12]];
      polyOmbre(coque, haut, bas); panneaux(coque, 10);
      poly([[42,-5],[10,-7],[10,5],[40,5]], acc);
      ell(24,-4,10,5,"#12181f");
      polyOmbre([[-4,8],[-32,31],[-42,27],[-22,7]], haut, bas);
      moteur(-43,1,4.2);
      lisere(coque);
    }
    else if (forme === "dague") { // StarViper
      const haut = "#766c84", bas = "#241d30";
      polyOmbre([[8,-5],[-24,-36],[-38,-32],[-18,-3]], melange(haut,"#000000",.18), bas);
      const coque = [[60,0],[26,-7],[-20,-9],[-44,-18],[-36,0],[-44,18],[-18,10],[26,7]];
      polyOmbre(coque, haut, bas);
      ligne(56,-1,-38,-14,acc,2.8); ligne(56,2,-38,14,accSombre,2.8);
      ell(22,-3,11,4.8,"#0d0a16");
      polyOmbre([[10,6],[-16,37],[-30,33],[-16,7]], haut, bas);
      ligne(-26,30,6,9,acc,3);
      moteur(-43,0,4.2);
      lisere(coque);
    }
    else { // milice : intercepteur generique
      const haut = "#b2b9c1", bas = "#4c545e";
      polyOmbre([[-4,-5],[-34,-28],[-43,-24],[-18,-3]], melange(haut,"#000000",.15), bas);
      const coque = [[54,0],[28,-8],[-24,-9],[-40,-3],[-40,6],[-22,11],[28,8]];
      polyOmbre(coque, haut, bas);
      poly([[40,-4],[10,-5],[10,4],[38,4]], acc);
      ell(16,-3,10,5,"#12181f");
      polyOmbre([[-2,6],[-32,29],[-41,25],[-16,5]], haut, bas);
      moteur(-41,1,4);
      lisere(coque);
    }
  }
  // Feux de bord aux couleurs de la faction.
  [[-30,-20],[-30,20]].forEach(([fx,fy],i)=>{
    ctx.globalAlpha = .5 + .5*Math.abs(Math.sin(t*3.2 + i*2.2 + v.graine*8));
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(fx,fy,2,0,7); ctx.fill(); });
  ctx.globalAlpha = 1;
  ctx.restore();
}

// Type de surface pour la planete procedurale.
function typePlaneteCinema(planete) {
  const nom = planete.nom, terrain = (planete.terrain || "").toLowerCase();
  if (nom === "Coruscant") return "ville";
  if (nom === "Mustafar" || terrain.includes("lave")) return "lave";
  if (nom === "Dagobah") return "marais";
  if (nom === "Naboo") return "lac";
  if (nom === "Utapau") return "gouffres";
  if (nom === "Corellia") return "chantier";
  if (nom === "Mandalore") return "verre";
  if (nom === "Scarif") return "archipel";
  if (nom === "Felucia") return "fongique";
  if (terrain.includes("glace")) return "glace";
  if (terrain.includes("désert") || terrain.includes("desert")) return "desert";
  if (terrain.includes("océan") || terrain.includes("ocean") || terrain.includes("archipel")
      || terrain.includes("îles") || terrain.includes("iles")) return "ocean";
  if (terrain.includes("forêt") || terrain.includes("foret") || terrain.includes("jungle")
      || terrain.includes("marais")) return "jungle";
  if (terrain.includes("nuages")) return "gaz";
  if (terrain.includes("sombre") || terrain.includes("sith")) return "sombre";
  return "plaine";
}

function jouerCinematiqueBataille(opts) {
  const zone = $("cinematique-bataille");
  if (typeof ReglagesProduit !== "undefined" && !ReglagesProduit.cinematiques) {
    if (typeof toastProduit === "function") toastProduit(opts.victoire ? "Victoire : la planète est prise. Détail dans le rapport." : "Défaite : la planète tient. Détail dans le rapport.", opts.victoire ? "succes" : "alerte");
    if (typeof sonProduit === "function") sonProduit(opts.victoire ? "victoire" : "defaite");
    return Promise.resolve();
  }
  if (!zone || cinematiqueEnCours) return Promise.resolve();
  if (typeof sonProduit === "function") {
    sonProduit("laser");
    setTimeout(() => sonProduit("explosion"), mouvementReduit() ? 250 : 2600);
    setTimeout(() => sonProduit(opts.victoire ? "victoire" : "defaite"), mouvementReduit() ? 700 : 4300);
  }
  cinematiqueEnCours = true;
  const att = opts.attaquant, def = opts.defenseur; // {id,nom,couleur,etiquette}
  if (att.id === def.id) def.lisere = true; // miroir : liseré blanc sur le bandeau du second camp
  const idAtt = IDENTITES_CINEMA[att.id] || IDENTITES_CINEMA.neutre;
  const idDef = IDENTITES_CINEMA[def.id] || IDENTITES_CINEMA.neutre;
  const titre = opts.titre || (opts.victoire
    ? `VICTOIRE — ${att.etiquette} prend ${opts.planete.nom}`
    : `DÉFAITE — ${def.etiquette} tient ${opts.planete.nom}`);
  const herosTxt = [opts.herosAtt ? `${opts.herosAtt} mène l'assaut` : null,
    opts.herosDef ? `${opts.herosDef} défend ${opts.planete.nom}` : null].filter(Boolean).join(" · ");
  zone.dataset.victoire = opts.victoire ? "1" : "0";
  zone.dataset.attaquant = att.id; zone.dataset.defenseur = def.id;
  zone.dataset.planete = opts.planete.nom;
  const elTitre = $("cinematique-titre"), elSous = $("cinematique-sous-titre");
  const gagnant = opts.victoire ? att : def;
  elTitre.style.color = gagnant.couleur;
  elTitre.innerHTML = titre
    .replace(att.etiquette, `<span style="color:${att.couleur}">${att.etiquette}</span>`)
    .replace(def.etiquette, `<span style="color:${def.couleur}">${def.etiquette}</span>`);
  elSous.innerHTML =
    `${idAtt.vaisseau} (<span style="color:${att.couleur};font-weight:700">${att.nom}</span>) contre ${idDef.vaisseau} (<span style="color:${def.couleur};font-weight:700">${def.nom}</span>)${herosTxt ? " — " + herosTxt : ""}`;
  zone.hidden = false;
  // Pause les animations de la page derriere : la video reste fluide.
  document.documentElement.classList.add("cine-active");
  const canvas = $("cinematique-canvas"), ctx = canvas.getContext("2d");
  // Resolution de rendu plafonnee (le CSS etire en plein cadre) : fluide partout.
  const echelleRendu = Math.min(1, 1280 / (zone.clientWidth || 1200));
  const W = Math.max(320, Math.round((zone.clientWidth || 1200) * echelleRendu));
  const H = Math.max(320, Math.round((zone.clientHeight || 700) * echelleRendu));
  const dpr = 1; // plein ecran deja grand : 1 suffit et reste fluide
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  canvas.style.width = "100vw"; canvas.style.height = "100vh";
  const petit = W < 640; // telephone : moins de particules, meme rendu
  const NB = petit ? 0.45 : 1;
  // Hasard stable pour cette bataille : pas de scintillement entre images.
  let graine = 7; const rnd = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
  // Espace : 3 couches d'etoiles (parallaxe), nebuleuse, poussiere proche.
  const couches = [0.25, 0.55, 1].map((prof, ci) => ({ prof,
    etoiles: Array.from({length: Math.round((90 - ci * 22) * NB) + 30}, () =>
      ({ x: rnd() * W, y: rnd() * H, r: .5 + rnd() * (0.7 + ci * .8),
         teinte: ["#ffffff","#cfe4ff","#ffe9c9"][Math.floor(rnd() * 3)], phase: rnd() * 7 })) }));
  const nebuleuses = Array.from({length:5}, (_, i) => ({ x: rnd() * W, y: rnd() * H,
    r: (0.25 + rnd() * .4) * Math.max(W, H),
    couleur: i % 2 ? att.couleur : def.couleur, alpha: .05 + rnd() * .05 }));
  const poussieres = Array.from({length: Math.round(26 * NB) + 8}, () =>
    ({ x: rnd() * W, y: rnd() * H, v: 60 + rnd() * 160, l: 14 + rnd() * 40 }));
  // Grain cinema pre-rendu, decale a chaque image.
  const grain = document.createElement("canvas"); grain.width = grain.height = 140;
  const gctx = grain.getContext("2d"), img = gctx.createImageData(140, 140);
  for (let i = 0; i < img.data.length; i += 4) { const v = 110 + Math.random() * 90;
    img.data[i] = img.data[i+1] = img.data[i+2] = v; img.data[i+3] = 14; }
  gctx.putImageData(img, 0, 0);
  // Planete : surface procedurale stable + nuages qui derivent.
  const typeP = typePlaneteCinema(opts.planete);
  const taches = Array.from({length: Math.round(90 * NB) + 40}, () => {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .92;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d, r: .035 + rnd() * .15, s: rnd() }; });
  const nuages = Array.from({length: Math.round(16 * NB) + 7}, () => {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .8;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d, r: .14 + rnd() * .3, v: .004 + rnd() * .01 }; });
  const lumieresVille = typeP === "ville"
    ? Array.from({length: Math.round(260 * NB) + 90}, () => {
        const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .95;
        return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: rnd() }; }) : [];
  // Escadres : 2 gros vaisseaux + 3 chasseurs par camp. Les perdants en
  // perdent deux (explosion + chute), un gagnant fume.
  const escadre = cote => [0,1,2,3,4].map(i => ({
    cote, graine: rnd(), rang: i,
    yBase: (0.16 + i * 0.17) * H + (rnd() - .5) * 26,
    taille: (i < 2 ? 142 + rnd() * 48 : 72 + rnd() * 30) * (petit ? .6 : 1),
    retard: i * .16 + rnd() * .1, x: 0, y: 0, angle: cote < 0 ? 0 : Math.PI,
    chute: 0, fume: false }));
  const flotteAtt = escadre(-1), flotteDef = escadre(1);
  const perdants = opts.victoire ? flotteDef : flotteAtt;
  const gagnants = opts.victoire ? flotteAtt : flotteDef;
  perdants[1].chute = 2.55; perdants[3].chute = 3.5; gagnants[0].fume = true;
  // Explosions : evenements + particules precalculees (feu, fumee, debris).
  const explosions = [];
  const ajouterExplosion = (x, y, t0, puissance) => {
    const particules = Array.from({length: Math.round(46 * puissance * NB) + 14}, () => {
      const a = rnd() * Math.PI * 2, v = (30 + rnd() * 190) * puissance;
      return { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 18, vie: .5 + rnd() * 1.15,
        taille: 2.4 + rnd() * 6.2 * puissance, genre: rnd() }; });
    explosions.push({ x, y, t0, puissance, particules }); };
  // Positions approximatives des vaisseaux au moment des impacts.
  const posApprox = (v, t) => { const av = Math.min(1, Math.max(0, (t - v.retard) / 1.25));
    const ease = 1 - Math.pow(1 - av, 3);
    return { x: (v.cote < 0 ? -0.12 + ease * 0.34 : 1.12 - ease * 0.34) * W,
             y: v.yBase }; };
  [[perdants[1], 2.55, 1.15], [perdants[3], 3.5, 1.7], [gagnants[0], 2.1, .55],
   [perdants[0], 3.05, .7], [gagnants[2], 2.85, .5]].forEach(([v, t0, p]) => {
    const pos = posApprox(v, t0); ajouterExplosion(pos.x, pos.y, t0, p); });
  for (let i = 0; i < 7; i++)
    ajouterExplosion(W/2 + (rnd()-.5) * W * .5, H/2 + (rnd()-.5) * H * .55,
      1.5 + rnd() * 2.1, .4 + rnd() * .5);
  // Tirs : salves deterministes d'un camp vers l'autre, impacts + boucliers.
  const tirs = [];
  for (let i = 0; i < 34; i++) {
    const deAtt = i % 2 === 0;
    tirs.push({ deAtt, t0: 1.15 + i * .082 + rnd() * .05, duree: .34 + rnd() * .16,
      src: (deAtt ? flotteAtt : flotteDef)[Math.floor(rnd() * 5)],
      dst: (deAtt ? flotteDef : flotteAtt)[Math.floor(rnd() * 5)],
      ecart: (rnd() - .5) * 44 }); }
  // Escadrille de chasseurs qui traverse en diagonale.
  const traversee = Array.from({length:5}, (_, i) => ({ decal: i * 34, dy: (i % 3 - 1) * 26 }));
  // Fond pre-rendu une fois : degrade, nebuleuses, etoiles, vignettage.
  const fondC = document.createElement("canvas"); fondC.width = W; fondC.height = H;
  { const f = fondC.getContext("2d");
    const fond = f.createRadialGradient(W/2, H*0.42, 60, W/2, H/2, Math.max(W,H) * .75);
    fond.addColorStop(0, "#0a1122"); fond.addColorStop(.55, "#050914"); fond.addColorStop(1, "#01030a");
    f.fillStyle = fond; f.fillRect(0, 0, W, H);
    nebuleuses.forEach(n => { const g = f.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      g.addColorStop(0, rgbaHex(n.couleur, n.alpha)); g.addColorStop(1, rgbaHex(n.couleur, 0));
      f.fillStyle = g; f.fillRect(n.x - n.r, n.y - n.r, n.r*2, n.r*2); });
    couches.forEach(c => c.etoiles.forEach(e => { f.globalAlpha = .45 + e.r * .3;
      f.fillStyle = e.teinte; f.beginPath(); f.arc(e.x, e.y, e.r, 0, 7); f.fill(); }));
    f.globalAlpha = 1;
    const vig = f.createRadialGradient(W/2, H/2, Math.min(W,H) * .42, W/2, H/2, Math.max(W,H) * .72);
    vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.52)");
    f.fillStyle = vig; f.fillRect(0, 0, W, H); }
  const motifGrain = ctx.createPattern(grain, "repeat");
  // Sprites vaisseaux pre-rendus (coque detaillee dessinee une seule fois).
  const spriteVaisseau = (taille, graineV, camp, idt, rang) => {
    const dim = Math.ceil(taille * 2.9), c = document.createElement("canvas");
    c.width = c.height = dim;
    dessinerVaisseauCinema(c.getContext("2d"),
      { x: dim/2, y: dim/2, taille, angle: 0, graine: graineV, rang: rang ?? 0 }, camp, idt, 1.3, {x:.55,y:.55});
    return c; };
  [...flotteAtt].forEach(v => v.sprite = spriteVaisseau(v.taille, v.graine, att, idAtt, v.rang));
  [...flotteDef].forEach(v => v.sprite = spriteVaisseau(v.taille, v.graine, def, idDef, v.rang));
  const spriteTraversee = spriteVaisseau(petit ? 34 : 46, .4,
    opts.victoire ? att : def, opts.victoire ? idAtt : idDef, 2);

  // Planete pre-rendue une fois : halo, surface, terminateur, lumieres.
  const pr0 = Math.min(W, H) * (petit ? .21 : .235);
  const planeteC = document.createElement("canvas");
  planeteC.width = planeteC.height = Math.ceil(pr0 * 2.9);
  { const f = planeteC.getContext("2d"), c = planeteC.width / 2, pr = pr0;
    const coul = opts.planete.couleurs;
    if (opts.planete.nom === "Tatooine") [[.13,.24,14],[.25,.1,9]].forEach(([fx,fy,r]) => {
      const sx = planeteC.width * fx, sy = planeteC.height * fy;
      const sg = f.createRadialGradient(sx, sy, 0, sx, sy, r * 3.2);
      sg.addColorStop(0, "rgba(255,246,214,.98)"); sg.addColorStop(.32, "rgba(255,205,120,.75)");
      sg.addColorStop(1, "rgba(255,170,70,0)");
      f.fillStyle = sg; f.beginPath(); f.arc(sx, sy, r * 3.2, 0, 7); f.fill(); });
    const halo = f.createRadialGradient(c, c, pr * .92, c, c, pr * 1.34);
    halo.addColorStop(0, rgbaHex(coul[1], .5)); halo.addColorStop(.55, rgbaHex(coul[1], .16));
    halo.addColorStop(1, rgbaHex(coul[1], 0));
    f.fillStyle = halo; f.beginPath(); f.arc(c, c, pr * 1.34, 0, 7); f.fill();
    f.save(); f.beginPath(); f.arc(c, c, pr, 0, 7); f.clip();
    const surf = f.createRadialGradient(c - pr*.55, c - pr*.55, pr*.1, c, c, pr*1.25);
    surf.addColorStop(0, coul[0]); surf.addColorStop(.5, coul[1]); surf.addColorStop(1, coul[2]);
    f.fillStyle = surf; f.fillRect(c - pr, c - pr, pr*2, pr*2);
    const teinteTache = { glace:"#ffffff", desert:"#a9743a", ocean:"#7fd4a8", jungle:"#1d5c2e",
      ville:"#8a5a24", lave:"#ff5a1a", gaz:"#fff0dd", sombre:"#171126", plaine:"#2e6b3e",
      marais:"#243d1a", lac:"#2e7fb8", gouffres:"#3a2412", chantier:"#7fa8cc",
      verre:"#cfe0ee", archipel:"#ffe9b8", fongique:"#b45fd0" }[typeP];
    taches.forEach(tc => { f.globalAlpha = typeP === "lave" ? .45 + tc.s * .45 : .07 + tc.s * .17;
      f.fillStyle = tc.s > .72 ? coul[0] : teinteTache;
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr, tc.r*pr*.62, tc.s*3, 0, 7); f.fill(); });
    f.globalAlpha = 1;
    if (typeP === "glace") { f.fillStyle = "rgba(255,255,255,.92)";
      f.beginPath(); f.ellipse(c, c - pr*.93, pr*.52, pr*.2, 0, 0, 7); f.fill();
      f.beginPath(); f.ellipse(c, c + pr*.95, pr*.44, pr*.17, 0, 0, 7); f.fill(); }
    if (typeP === "lave") { f.strokeStyle = "rgba(255,140,30,.9)"; f.lineWidth = 2;
      taches.slice(0, 16).forEach(tc => { f.beginPath();
        f.moveTo(c + tc.x*pr, c + tc.y*pr);
        f.lineTo(c + (tc.x + .16) * pr, c + (tc.y + .1) * pr); f.stroke(); }); }
    // Details reconnaissables propres a la planete visee.
    const nomP = opts.planete.nom;
    if (typeP === "gouffres") taches.slice(0, 14).forEach(tc => { // Utapau : gouffres-cites
      f.globalAlpha = .85; f.fillStyle = "#241407";
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr*.8, tc.r*pr*.5, 0, 0, 7); f.fill();
      f.globalAlpha = .8; f.strokeStyle = "#ffca7a"; f.lineWidth = 1.4;
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr*.8, tc.r*pr*.5, 0, Math.PI, Math.PI*2); f.stroke(); });
    if (typeP === "marais") for (let i = 0; i < 7; i++) { // Dagobah : brume
      f.globalAlpha = .2; f.fillStyle = "#dfe8d2";
      f.beginPath(); f.ellipse(c, c + (i - 3) * pr * .24, pr * .95, pr * .09, 0, 0, 7); f.fill(); }
    if (typeP === "lac" || typeP === "archipel") taches.slice(0, 18).forEach(tc => {
      f.globalAlpha = .55; f.fillStyle = typeP === "lac" ? "#2e7fb8" : "#ffe9b8";
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr*1.15, tc.r*pr*.6, tc.s*3, 0, 7); f.fill(); });
    if (typeP === "fongique") taches.slice(0, 16).forEach(tc => { // Felucia : champignons geants
      f.globalAlpha = .75; f.fillStyle = "#ff8fd8";
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr*.9, tc.r*pr*.42, 0, Math.PI, Math.PI*2); f.fill(); });
    if (typeP === "verre") taches.slice(0, 10).forEach(tc => { // Mandalore : domes de verre
      f.globalAlpha = .8; f.strokeStyle = "rgba(240,248,255,.9)"; f.lineWidth = 1.6;
      f.beginPath(); f.arc(c + tc.x*pr, c + tc.y*pr, tc.r*pr*.95, Math.PI, Math.PI*2); f.stroke(); });
    if (typeP === "chantier") { // Corellia : anneau de chantiers orbitaux
      f.globalAlpha = .9; f.strokeStyle = "rgba(190,220,255,.85)"; f.lineWidth = 2;
      f.beginPath(); f.ellipse(c, c, pr * .94, pr * .34, -.28, 0, 7); f.stroke();
      for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2;
        f.fillStyle = i % 3 ? "#cfe8ff" : "#ffd9a0";
        f.fillRect(c + Math.cos(a)*pr*.94 - 1.6, c + Math.sin(a)*pr*.34 - 1.6, 3.2, 3.2); } }
    if (nomP === "Kamino") { f.globalAlpha = .5; f.strokeStyle = "#dff4ff"; f.lineWidth = 1.3;
      taches.forEach(tc => { f.beginPath(); // pluie battante
        f.moveTo(c + tc.x*pr, c + tc.y*pr); f.lineTo(c + tc.x*pr - 7, c + tc.y*pr + 15); f.stroke(); }); }
    if (nomP === "Exegol") { f.globalAlpha = .95; f.strokeStyle = "#c4b0ff"; f.lineWidth = 2;
      taches.slice(0, 7).forEach(tc => { let x = c + tc.x*pr, y = c + tc.y*pr - pr*.16;
        f.beginPath(); f.moveTo(x, y); // eclairs de la tempete
        for (let k = 0; k < 4; k++) { x += (k % 2 ? -9 : 11); y += pr * .09; f.lineTo(x, y); } f.stroke(); }); }
    if (nomP === "Jakku" || nomP === "Geonosis") taches.slice(0, 12).forEach(tc => {
      f.globalAlpha = .75; f.fillStyle = nomP === "Jakku" ? "#54402a" : "#7a3c18";
      f.beginPath(); const x = c + tc.x*pr, y = c + tc.y*pr; // epaves / pitons rocheux
      f.moveTo(x - tc.r*pr, y); f.lineTo(x, y - tc.r*pr*1.5); f.lineTo(x + tc.r*pr, y); f.closePath(); f.fill(); });
    if (nomP === "Bespin") for (let i = 0; i < 6; i++) { // bandes de gaz orange/creme
      f.globalAlpha = .3; f.fillStyle = i % 2 ? "#fff0dd" : "#e08a4c";
      f.beginPath(); f.ellipse(c, c + (i - 2.5) * pr * .3, pr * .98, pr * .11, 0, 0, 7); f.fill(); }
    if (nomP === "Alderaan") taches.slice(0, 10).forEach(tc => { // montagnes enneigees
      f.globalAlpha = .9; f.fillStyle = "#ffffff"; const x = c + tc.x*pr, y = c + tc.y*pr;
      f.beginPath(); f.moveTo(x - tc.r*pr, y); f.lineTo(x, y - tc.r*pr*1.3);
      f.lineTo(x + tc.r*pr, y); f.closePath(); f.fill(); });
    if (nomP === "Ahch-To") taches.slice(0, 14).forEach(tc => { // ilots rocheux
      f.globalAlpha = .85; f.fillStyle = "#2e4a3a";
      f.beginPath(); f.ellipse(c + tc.x*pr, c + tc.y*pr, tc.r*pr*.8, tc.r*pr*.45, 0, 0, 7); f.fill(); });
    f.globalAlpha = 1;
    const term = f.createLinearGradient(c - pr, c - pr, c + pr, c + pr);
    term.addColorStop(0, "rgba(0,0,10,0)"); term.addColorStop(.52, "rgba(0,0,12,.08)");
    term.addColorStop(.78, "rgba(0,0,14,.62)"); term.addColorStop(1, "rgba(0,0,16,.94)");
    f.fillStyle = term; f.fillRect(c - pr, c - pr, pr*2, pr*2);
    lumieresVille.forEach(l => { const nuit = (l.x + l.y) / 2; if (nuit < .05) return;
      f.globalAlpha = Math.min(1, nuit * 1.7) * (.55 + l.s * .45);
      f.fillStyle = l.s > .8 ? "#fff3c4" : "#ffb45e";
      f.fillRect(c + l.x*pr, c + l.y*pr, 2.1, 1.5); });
    f.globalAlpha = 1;
    const refletSoleil = f.createRadialGradient(c - pr*.52, c - pr*.52, 0, c - pr*.52, c - pr*.52, pr*.42);
    refletSoleil.addColorStop(0, "rgba(255,255,255,.5)"); refletSoleil.addColorStop(1, "rgba(255,255,255,0)");
    f.fillStyle = refletSoleil; f.beginPath(); f.arc(c - pr*.52, c - pr*.52, pr*.42, 0, 7); f.fill();
    f.strokeStyle = rgbaHex(coul[0], .75); f.lineWidth = 2.4;
    f.beginPath(); f.arc(c, c, pr - 1.2, Math.PI * .72, Math.PI * 1.62); f.stroke();
    f.restore(); }
  const reduit = mouvementReduit();
  const duree = reduit ? 1600 : 5800;
  const debut = performance.now();
  let frames = 0, dernier = debut; const intervalles = [];
  return new Promise(resolve => {
    let fini = false, raf = 0;
    const terminer = () => { if (fini) return; fini = true; cancelAnimationFrame(raf);
      zone.hidden = true; cinematiqueEnCours = false;
      document.documentElement.classList.remove("cine-active");
      const tries = [...intervalles].sort((a,b)=>a-b);
      const mediane = tries.length ? tries[Math.floor(tries.length/2)] : 0;
      window.__cineStats = { frames, fps: mediane ? Math.round(1000 / mediane) : 0,
        msParImage: Math.round(mediane * 10) / 10 };
      resolve(); };
    $("cinematique-passer").onclick = terminer;
    setTimeout(terminer, duree + 1500); // filet si onglet en arriere-plan
    const dessiner = maintenant => {
      const t = reduit ? 4.9 : (maintenant - debut) / 1000;
      frames++; if (frames > 1) intervalles.push(maintenant - dernier); dernier = maintenant;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Camera : travelling lent + zoom, secousse aux grosses explosions.
      const zoom = reduit ? 1.05 : 1 + Math.min(1, t / 5.8) * .085;
      let secX = 0, secY = 0;
      explosions.forEach(e => { const age = t - e.t0;
        if (age > 0 && age < .45 && e.puissance > 1) { const f = (1 - age / .45) * 7 * e.puissance;
          secX += Math.sin(t * 91) * f; secY += Math.cos(t * 83) * f; } });
      const camX = Math.sin(Math.min(1, t / 5.8) * Math.PI) * W * .012;
      ctx.translate(W/2 + secX, H/2 + secY); ctx.scale(zoom, zoom);
      ctx.translate(-W/2 + camX, -H/2);
      ctx.drawImage(fondC, -W*.06, -H*.06, W*1.12, H*1.12);
      couches[2].etoiles.slice(0, 34).forEach(e => {
        const x = ((e.x - t * 9 - camX * 2) % W + W) % W;
        ctx.globalAlpha = .3 + .65 * Math.abs(Math.sin(t * 1.6 + e.phase));
        ctx.fillStyle = e.teinte; ctx.beginPath(); ctx.arc(x, e.y, e.r + .4, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      // Planete pre-rendue, nuages dynamiques par-dessus.
      const px = W/2, py = H*0.47, pr = Math.min(W, H) * (petit ? .21 : .235);
      ctx.drawImage(planeteC, px - planeteC.width/2, py - planeteC.height/2);
      ctx.save(); ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.clip();
      nuages.forEach(n => { const nx = px + (((n.x + t * n.v + 1) % 2) - 1) * pr;
        ctx.globalAlpha = .16; ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.ellipse(nx, py + n.y*pr, n.r*pr, n.r*pr*.4, 0, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1; ctx.restore();
      // Anneau de l'issue, discret, une fois la bataille decidee.
      if (t > 3.9) { ctx.globalAlpha = Math.min(1, (t - 3.9) / .7) * .8;
        ctx.strokeStyle = opts.victoire ? att.couleur : def.couleur; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(px, py, pr + 7, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
      ctx.fillStyle = "rgba(255,255,255,.92)";
      ctx.font = `700 ${Math.max(15, pr * .17)}px Orbitron, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0,0,0,.75)";
      ctx.fillText(opts.planete.nom.toUpperCase(), px + 2, py + pr + Math.max(26, pr * .24) + 2);
      ctx.fillStyle = "rgba(255,255,255,.94)";
      ctx.fillText(opts.planete.nom.toUpperCase(), px, py + pr + Math.max(26, pr * .24));
      // Positions des vaisseaux selon le rythme : arrivee, combat, retraite.
      const placer = flotte => flotte.forEach((v, i) => {
        const av = Math.min(1, Math.max(0, (t - v.retard) / 1.25));
        const ease = 1 - Math.pow(1 - av, 3);
        let x = (v.cote < 0 ? -0.12 + ease * 0.34 : 1.12 - ease * 0.34) * W;
        let y = v.yBase + Math.sin(t * 1.15 + i * 1.9 + v.graine * 6) * 6;
        v.angle = (v.cote < 0 ? 0 : Math.PI) + Math.sin(t * .9 + i * 2.2) * .035;
        const gagnant = flotte === gagnants;
        if (t > 3.95 && !gagnant && !v.chute) { // perdants qui fuient
          const f = Math.min(1, (t - 3.95) / 1.5);
          x += v.cote * f * f * W * .3; y += (i % 2 ? 1 : -1) * f * 60;
          v.angle += v.cote * f * .22; }
        if (t > 3.95 && gagnant) x += -v.cote * Math.min(1, (t - 3.95) / 1.5) * W * .035;
        if (v.chute && t > v.chute) { // touche : tournoie, fume, tombe
          const age = t - v.chute;
          y += age * age * 66; x += v.cote * age * 26;
          v.angle += (v.cote < 0 ? 1 : -1) * age * 1.5; }
        v.x = x; v.y = y; });
      placer(flotteAtt); placer(flotteDef);
      const lumiere = { x: .55, y: .55 }; // ombre opposee au terminateur
      const dessinerFlotte = (flotte, camp, idt) => flotte.forEach(v => {
        if (v.chute && t > v.chute + 1.65) return; // epave disloquee
        ctx.save(); ctx.translate(v.x, v.y); ctx.rotate(v.angle);
        ctx.drawImage(v.sprite, -v.sprite.width/2, -v.sprite.height/2); ctx.restore();
        // Fumee des vaisseaux touches.
        if ((v.fume && t > 2.1) || (v.chute && t > v.chute)) {
          for (let k = 0; k < Math.round(13 * NB) + 5; k++) {
            const age = ((t * .85 + k * .19 + v.graine) % 1.15);
            const sx = v.x - Math.cos(v.angle) * v.taille * .3 + Math.sin(k * 7.3) * 9 - age * 34 * v.cote;
            const sy = v.y - Math.sin(v.angle) * v.taille * .3 - age * 52;
            ctx.globalAlpha = .34 * (1 - age / 1.15);
            ctx.fillStyle = k % 3 ? "#3a3f47" : "#15181e";
            ctx.beginPath(); ctx.arc(sx, sy, 4 + age * 17, 0, 7); ctx.fill(); }
          ctx.globalAlpha = 1; } });
      dessinerFlotte(flotteAtt, att, idAtt);
      dessinerFlotte(flotteDef, def, idDef);
      // Escadrille qui traverse en diagonale pendant l'echange.
      if (t > 1.7 && t < 3.5) { const f = (t - 1.7) / 1.8;
        traversee.forEach(tr => { const x = (opts.victoire ? f : 1 - f) * W * 1.15 - W * .07
            + (opts.victoire ? -tr.decal : tr.decal);
          const y = H * .78 - f * H * .5 + tr.dy;
          ctx.save(); ctx.translate(x, y);
          ctx.rotate(opts.victoire ? -0.42 : Math.PI + 0.42);
          ctx.drawImage(spriteTraversee, -spriteTraversee.width/2, -spriteTraversee.height/2);
          ctx.restore(); }); }
      // Tirs laser : coeur blanc + halo couleur, impact flash + bouclier.
      ctx.lineCap = "round";
      tirs.forEach(tir => { const age = t - tir.t0; if (age < 0 || age > tir.duree + .22) return;
        const sx = tir.src.x + (tir.deAtt ? 1 : -1) * tir.src.taille * .42, sy = tir.src.y;
        const dx = tir.dst.x, dy = tir.dst.y + tir.ecart;
        const ph = Math.min(1, age / tir.duree);
        const bx = sx + (dx - sx) * ph, by = sy + (dy - sy) * ph;
        const couleurTir = tir.deAtt ? att.couleur : def.couleur;
        if (ph < 1) { const ux = (dx - sx), uy = (dy - sy), long = Math.hypot(ux, uy) || 1;
          const lx = ux / long * 34, ly = uy / long * 34;
          ctx.strokeStyle = rgbaHex(couleurTir, .4); ctx.lineWidth = 7;
          ctx.beginPath(); ctx.moveTo(bx - lx, by - ly); ctx.lineTo(bx, by); ctx.stroke();
          ctx.strokeStyle = couleurTir; ctx.lineWidth = 3.4;
          ctx.beginPath(); ctx.moveTo(bx - lx, by - ly); ctx.lineTo(bx, by); ctx.stroke();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(bx - lx * .8, by - ly * .8); ctx.lineTo(bx, by); ctx.stroke(); }
        else { const ia = (age - tir.duree) / .22; // impact
          const g = ctx.createRadialGradient(dx, dy, 0, dx, dy, 30 * (1 - ia * .4));
          g.addColorStop(0, `rgba(255,255,255,${.9 * (1 - ia)})`);
          g.addColorStop(.4, rgbaHex(couleurTir, .65 * (1 - ia)));
          g.addColorStop(1, rgbaHex(couleurTir, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(dx, dy, 30, 0, 7); ctx.fill();
          if (tir.dst.rang < 2) { // bouclier qui ondule sur les gros vaisseaux
            ctx.globalAlpha = .55 * (1 - ia);
            ctx.strokeStyle = tir.deAtt ? def.couleur : att.couleur; ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.ellipse(tir.dst.x, tir.dst.y, tir.dst.taille * (.58 + ia * .1),
              tir.dst.taille * .34, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; } } });
      // Explosions en particules : flash, feu, fumee, debris, onde de choc.
      explosions.forEach(e => { const age = t - e.t0; if (age < 0 || age > 1.7) return;
        if (age < .16) { const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, 66 * e.puissance);
          g.addColorStop(0, "rgba(255,255,240,.96)"); g.addColorStop(.35, "rgba(255,190,90,.75)");
          g.addColorStop(1, "rgba(255,90,20,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, 66 * e.puissance, 0, 7); ctx.fill(); }
        const onde = age / 1.1;
        if (onde < 1) { ctx.globalAlpha = .4 * (1 - onde); ctx.strokeStyle = "#ffd9a0";
          ctx.lineWidth = 2.6; ctx.beginPath();
          ctx.arc(e.x, e.y, 14 + onde * 118 * e.puissance, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
        e.particules.forEach(p => { if (age > p.vie) return; const f = age / p.vie;
          const x = e.x + p.vx * age * (1 - f * .35), y = e.y + p.vy * age + age * age * 34;
          if (p.genre < .55) { // feu
            ctx.globalAlpha = (1 - f) * .95;
            ctx.fillStyle = f < .3 ? "#fff3c4" : f < .62 ? "#ff9a2e" : "#e63c14";
            ctx.beginPath(); ctx.arc(x, y, p.taille * (1.5 - f), 0, 7); ctx.fill(); }
          else if (p.genre < .85) { // fumee
            ctx.globalAlpha = .3 * (1 - f); ctx.fillStyle = "#262b33";
            ctx.beginPath(); ctx.arc(x, y - age * 22, p.taille * (2.4 + f * 3.4), 0, 7); ctx.fill(); }
          else { // debris incandescent
            ctx.globalAlpha = 1 - f; ctx.strokeStyle = "#ffc46b"; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(x, y);
            ctx.lineTo(x - p.vx * .05, y - p.vy * .05); ctx.stroke(); } });
        ctx.globalAlpha = 1; });
      // Poussiere au premier plan, rapide et floue.
      ctx.strokeStyle = "rgba(220,232,255,.28)"; ctx.lineWidth = 1.4;
      poussieres.forEach(p => { const x = ((p.x - t * p.v) % (W + 120) + W + 120) % (W + 120) - 60;
        ctx.beginPath(); ctx.moveTo(x, p.y); ctx.lineTo(x + p.l, p.y + p.l * .14); ctx.stroke(); });
      // Grain cinema (motif decale) + bandes.
      ctx.save(); ctx.globalAlpha = .5;
      ctx.translate(-Math.floor(Math.random() * 70), -Math.floor(Math.random() * 70));
      ctx.fillStyle = motifGrain; ctx.fillRect(0, 0, W + 140, H + 140);
      ctx.restore();
      const bande = Math.min(64, H * .075) * Math.min(1, t / .55);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, bande); ctx.fillRect(0, H - bande, W, bande);
      // Titre en fondu a la resolution.
      const fondu = reduit ? 1 : Math.min(1, Math.max(0, (t - 4.0) / .75));
      elTitre.style.opacity = fondu; elSous.style.opacity = fondu;
      elTitre.style.transform = `translateY(${(1 - fondu) * 16}px)`;
      if (maintenant - debut >= duree) { terminer(); return; }
      raf = requestAnimationFrame(dessiner);
    };
    raf = requestAnimationFrame(dessiner);
  });
}
if (typeof window !== "undefined") window.jouerCinematiqueBataille = jouerCinematiqueBataille;

async function bataille(planete, indexAttaquant, humain, flotteTransit) {
  const campAtt = etat.camps[indexAttaquant];
  const campDef = etat.camps[1 - indexAttaquant];
  const f = campAtt.faction;
  const defenseur = campDef.faction;
  const etiquetteAtt = etiquetteCamp(indexAttaquant);
  const etiquetteDef = etiquetteCamp(1 - indexAttaquant);
  const unite = i => f.unites[i % f.unites.length];
  const UNITES_NEUTRES = ["milices locales","chasseurs de la garnison","batteries de défense planétaire","volontaires du monde libre"];
  const uniteDef = i => planete.proprietaire === "neutre" ? UNITES_NEUTRES[i % UNITES_NEUTRES.length] : defenseur.unites[i % defenseur.unites.length];
  const depart = flotteTransit
    ? etat.planetes.find(p => p.nom === flotteTransit.departNom) || planeteDepart(planete, propCamp(indexAttaquant))
    : planeteDepart(planete, propCamp(indexAttaquant));
  const herosAtt = flotteTransit
    ? campAtt.heros.find(h => h.nom === flotteTransit.herosNom) || null
    : humain ? herosChoisi : herosEnnemiPour(planete);
  const herosDef = herosDefenseurDe(planete);
  const tactique = flotteTransit ? flotteTransit.tactique : tactiqueChoisie;
  const deploiement = flotteTransit ? flotteTransit.deploiement : deploiementChoisi;

  journal(`— Tour ${etat.tour}${etat.mode === "duo" ? " · Joueur " + (indexAttaquant + 1) : ""} : bataille de ${etiquetteAtt} pour ${planete.nom} —`, "journal-titre");
  if (flotteTransit) {
    journal(`La flotte partie de ${depart.nom} au tour ${flotteTransit.tourDepart}${herosAtt ? ", menée par " + herosAtt.nom : ""}, achève son trajet de ${flotteTransit.dureeTours} tour(s) et fonce sur ${planete.nom}.`);
    const pos = positionTransit({ ...flotteTransit, tourArrivee:etat.tour + 1 }, etat.planetes);
    await trajetFlotte(pos || depart, planete, f,
      deploiement.id === "grande" ? 7 : deploiement.id === "petite" ? 3 : 5, 1000);
  } else {
    await trajetFlotte(depart, planete, f, 5);
  }
  planete.assiegee = true; afficherTout();
  journal(`Arrivée en orbite de ${planete.nom} : les ${unite(0)} sortent de l'hyperespace. L'alarme retentit dans toute la garnison${herosDef ? ", " + herosDef.nom + " prend le commandement de la défense" : ""}.`);
  await attendre(900);
  journal(`Combat spatial : les ${unite(1)} plongent sur les défenses. Les ${uniteDef(0)} ripostent, l'espace se remplit de traits de turbolasers et d'épaves en feu.`);
  explosions(planete);
  await attendre(1100);
  if (humain) {
    if (tactique.id === "speciale") journal(`Tactique spéciale : ${f.speciale.nom} ! ${f.speciale.desc}`);
    else journal(`Tactique : ${tactique.nom}. ${tactique.desc}`);
  }
  journal(`Débarquement : les ${unite(2)} touchent le sol sous le feu des ${uniteDef(2)}${herosAtt ? ". " + herosAtt.nom + " est signalé au cœur des combats" : ""}.`);
  await attendre(1100);

  // Pouvoirs speciaux des heros, avant la resolution
  const pouvoirAtt = declencherPouvoir(herosAtt, etiquetteAtt, planete.nom);
  const pouvoirDef = declencherPouvoir(herosDef, etiquetteDef, planete.nom);
  const herosAttEff = herosAtt ? { ...herosAtt, puissance:herosAtt.puissance * pouvoirAtt.puissance, pertes:herosAtt.pertes * pouvoirAtt.pertes } : null;
  const herosDefEff = herosDef ? { ...herosDef, puissance:herosDef.puissance * pouvoirDef.puissance } : null;
  campAtt.moral = Math.min(100, campAtt.moral + pouvoirAtt.moral);
  if (planete.proprietaire === propCamp(1 - indexAttaquant)) campDef.moral = Math.max(0, campDef.moral - pouvoirAtt.moral * 0.5);
  if (pouvoirDef.moral) campDef.moral = Math.min(100, campDef.moral + pouvoirDef.moral);

  // Resolution probabiliste
  let resultat;
  if (humain) {
    if (!flotteTransit) campAtt.credits -= deploiement.cout + (tactique.cout || 0);
    resultat = resoudreBataille({
      deploiement:deploiement.force, faction:f, tactiqueMult:tactique.mult,
      tactiquePertes:tactique.pertes, heros:herosAttEff, moral:campAtt.moral,
      garnison:planete.garnisonActuelle, defensePlanete:planete.defense,
      multCamp: etat.mode === "solo" && planete.proprietaire === "ennemi" ? difficulteChoisie.multEnnemi : 1.0,
      herosDefenseur:herosDefEff
    });
  } else {
    // IA qui s'adapte : plus le joueur gagne, plus la contre-offensive est lourde.
    const adaptation = 1 + Math.min(0.45, etat.camps[0].victoiresSuite * 0.09) + Math.min(0.6, etat.tour * 0.014);
    const forceIA = flotteTransit && flotteTransit.forceIA ? flotteTransit.forceIA : hasard(24, 42) * adaptation;
    resultat = resoudreBataille({
      deploiement:forceIA * difficulteChoisie.multIA, faction:f, tactiqueMult:1.05, tactiquePertes:1,
      heros:herosAttEff, moral:campAtt.moral,
      garnison:planete.garnisonActuelle, defensePlanete:planete.defense,
      multCamp: difficulteChoisie.id === "facile" ? 1.05 : 0.95,
      herosDefenseur:herosDefEff
    });
    // (multIA deja applique a la force avant resolution : issue et pertes coherentes.)
  }
  etat.batailles++;
  const { victoire, issue, pertesAtt, pertesDef } = resultat;
  const vaisseauxAtt = entier(pertesAtt * hasard(0.2, 0.45));
  const soldatsAtt = entier(pertesAtt * hasard(180, 420));
  const vaisseauxDef = entier(pertesDef * hasard(0.2, 0.45));
  const soldatsDef = entier(pertesDef * hasard(180, 420));
  journal(`Combat au sol : rue par rue, tranchée par tranchée. Les ${unite(3)} percent les lignes, les ${uniteDef(3)} tiennent chaque position.`);
  explosions(planete);
  await attendre(1100);

  const textesIssue = {
    "victoire-ecrasante": `VICTOIRE ÉCRASANTE de ${etiquetteAtt} à ${planete.nom} ! La garnison est balayée, le drapeau change sur la capitale planétaire avant la nuit.`,
    "victoire": `VICTOIRE de ${etiquetteAtt} à ${planete.nom} ! La garnison dépose les armes après de durs combats.`,
    "victoire-couteuse": `Victoire coûteuse de ${etiquetteAtt} à ${planete.nom} : la planète tombe, mais les rangs sont décimés et les hôpitaux de campagne débordent.`,
    "defaite-serree": `Défaite serrée pour ${etiquetteAtt} à ${planete.nom} : à quelques heures près, la planète tombait. La garnison, saignée à blanc, tient encore.`,
    "defaite": `L'offensive de ${etiquetteAtt} est repoussée à ${planete.nom} ! Les survivants refluent vers l'orbite, poursuivis par les ${uniteDef(1)}.`,
    "deroute": `DÉROUTE de ${etiquetteAtt} à ${planete.nom} ! La flotte d'assaut est brisée, les épaves pleuvent sur la planète.`
  };
  journal(textesIssue[issue] || textesIssue.victoire, victoire ? "journal-victoire" : "journal-defaite");
  const humainConcerne = etat.mode === "duo" || indexAttaquant === 0;
  const proprietaireAvant = planete.proprietaire; // neutre : le moral adverse ne bouge pas
  if (victoire) {
    planete.proprietaire = propCamp(indexAttaquant);
    planete.garnisonActuelle = Math.max(16, (resultat.forceAtt - resultat.forceDef) * 0.7 + 24);
    campAtt.victoires++; campAtt.victoiresSuite++;
    campAtt.moral = Math.min(100, campAtt.moral + (issue === "victoire-couteuse" ? 3 : 7) + ((herosAtt && herosAtt.moral) || 0) * 0.4);
    if (proprietaireAvant === propCamp(1 - indexAttaquant)) campDef.moral = Math.max(0, campDef.moral - 6);
    effetEcran(humainConcerne ? "effet-victoire" : "effet-defaite");
  } else {
    planete.garnisonActuelle = Math.max(10, planete.garnisonActuelle - pertesDef * (issue === "defaite-serree" ? 0.75 : 0.45));
    campAtt.victoiresSuite = 0;
    campAtt.moral = Math.max(0, campAtt.moral - (issue === "defaite-serree" ? 3 : 5));
    if (proprietaireAvant === propCamp(1 - indexAttaquant)) campDef.moral = Math.min(100, campDef.moral + 4);
    effetEcran(humainConcerne ? "effet-defaite" : "effet-victoire");
  }
  journal(`Pertes — ${etiquetteAtt} : ${vaisseauxAtt} vaisseaux, ${soldatsAtt} soldats. Défenseurs : ${vaisseauxDef} vaisseaux, ${soldatsDef} soldats.`);
  planete.assiegee = false;
  noterHistorique(victoire
    ? `${etiquetteAtt} conquiert ${planete.nom}${herosAtt ? " (menée par " + herosAtt.nom + ")" : ""} — ${({ "victoire-ecrasante":"victoire écrasante","victoire":"victoire","victoire-couteuse":"victoire coûteuse","defaite-serree":"défaite serrée","defaite":"défaite","deroute":"déroute" }[issue] || issue)}.`
    : `${planete.nom} repousse ${etiquetteAtt}${herosAtt ? " (" + herosAtt.nom + ")" : ""} — ${({ "victoire-ecrasante":"victoire écrasante","victoire":"victoire","victoire-couteuse":"victoire coûteuse","defaite-serree":"défaite serrée","defaite":"défaite","deroute":"déroute" }[issue] || issue)}.`,
    victoire ? "journal-victoire" : "journal-defaite");
  campAtt.flotte = Math.max(0, campAtt.flotte - pertesAtt * 0.65); // pertes reelles pour les deux camps
  // Sort des heros : mort definitive rare, blessure 1-2 tours, surtout si bataille serree/perdue.
  sortHeros(herosAtt, "attaquant", issue, etiquetteAtt, planete.nom, indexAttaquant);
  sortHeros(herosDef, "defenseur", issue, etiquetteDef, planete.nom, 1 - indexAttaquant);
  if (herosChoisi && (herosChoisi.mort || herosChoisi.indisponible > 0 || herosChoisi.enTransit)) {
    const rempla = herosDisponibles(campActif().heros)[0];
    herosChoisi = rempla || null;
    if (rempla) journal(`${rempla.nom} prend le commandement des armées.`);
    else journal("Aucun héros disponible pour le camp actif : ses officiers mèneront les prochaines batailles sans héros.", "journal-evenement");
  }
  afficherTout(); // sauvegarde ecrite avant la video : un rechargement ne casse rien
  // En solo, si l'IA attaque une planete du joueur, l'issue est dite de SON point de vue.
  const titreCinema = etat.mode === "solo" && indexAttaquant === 1 && proprietaireAvant === "joueur"
    ? (victoire ? `DÉFAITE — ${etiquetteAtt} prend ${planete.nom}` : `VICTOIRE — ${etiquetteDef} tient ${planete.nom}`)
    : null;
  await jouerCinematiqueBataille({
    victoire, planete, titre:titreCinema,
    attaquant:{ id:f.id, nom:f.nom, couleur:f.couleur, etiquette:etiquetteAtt },
    defenseur: proprietaireAvant === "neutre"
      ? { id:"neutre", nom:"Milice locale", couleur:"#a1a1aa", etiquette:"la milice locale" }
      : { id:defenseur.id, nom:defenseur.nom, couleur:defenseur.couleur, etiquette:etiquetteDef },
    herosAtt:herosAtt ? herosAtt.nom : null,
    herosDef:herosDef ? herosDef.nom : null });
  afficherTout();
  if (victoire) ondeConquete(planete, f.couleur);
  return victoire;
}

function afficherPassage() {
  const passage = $("ecran-passage");
  if (!passage) return;
  const camp = campActif();
  passage.innerHTML = `<div class="passage-carte" style="border-color:${camp.faction.couleur}">
    <p class="regles-kicker">Écran de passage</p>
    <h3>Au tour du Joueur ${etat.joueurActif}</h3>
    <p><strong style="color:${camp.faction.couleur}">${camp.faction.nom}</strong> — tour ${etat.tour}. Passe l'écran au Joueur ${etat.joueurActif}, puis il clique quand il est prêt. Ses choix repartent à zéro : cible, héros, tactique et déploiement.</p>
    <button type="button" id="bouton-passage" class="bouton-guerre bouton-grand" style="background:${camp.faction.couleur};border-color:${camp.faction.couleur};color:#050505">Joueur ${etat.joueurActif}, à toi — afficher mon tour</button></div>`;
  passage.hidden = false;
  $("bouton-passage").addEventListener("click", async () => {
    passage.hidden = true;
    afficherTout();
    if ((etat.flottesTransit || []).some(fl => fl.campIndex === indexActif() && fl.tourArrivee <= etat.tour)) {
      debutBataille("arrivees"); afficherTout();
      try { await resoudreArrivees(indexActif()); }
      finally { await terminerSequenceBataille(); }
    }
  });
}


// Decision de l'IA (fonction pure, testable en simulation) : a CHAQUE fin de
// tour du joueur, l'IA fait une vraie action visible. Elle choisit une cible
// (planete du joueur ou monde neutre a conquerir) selon faiblesse, richesse,
// distance et difficulte ; si ses flottes sont deja toutes en transit ou si
// son tresor est vide, elle renforce sa planete la plus faible au lieu de
// rester passive. Plus aucun tirage "elle ne fait rien ce tour-ci".
function decisionIA(opts) {
  const rng = opts.rng || Math.random;
  const planetes = opts.planetes, credits = opts.credits;
  const difficulte = opts.difficulte || DIFFICULTES[1];
  const miennes = planetes.filter(pl => pl.proprietaire === "ennemi");
  const cibles = planetes.filter(pl => pl.proprietaire !== "ennemi");
  const renfort = raison => {
    const faible = miennes.slice().sort((a,b) => a.garnisonActuelle - b.garnisonActuelle)[0];
    const cout = credits >= 15 ? 15 : 0;
    return { type:"renfort", cibleNom:faible ? faible.nom : null, cout,
      gain:cout ? 22 : 10, raison };
  };
  if (!miennes.length || !cibles.length) return renfort("elle consolide ses positions");
  if ((opts.transitIA || 0) >= MAX_FLOTTES_TRANSIT)
    return renfort(`ses ${MAX_FLOTTES_TRANSIT} flottes sont déjà en transit, elle fortifie en attendant leurs arrivées`);
  if (credits < 10)
    return renfort("son trésor est presque vide, elle fortifie en attendant ses revenus");
  // Taille de flotte selon difficulte et tresor (jamais plus qu'elle ne peut payer).
  let deploiement = DEPLOIEMENTS[1];
  if (difficulte.id === "facile") deploiement = (opts.tour || 1) > 35 && credits >= 55 ? DEPLOIEMENTS[2] : (opts.tour || 1) > 18 && credits >= 35 ? DEPLOIEMENTS[1] : credits >= 55 && rng() < 0.4 ? DEPLOIEMENTS[1] : DEPLOIEMENTS[0];
  else if (difficulte.id === "difficile") deploiement = credits >= 70 && rng() < 0.6 ? DEPLOIEMENTS[2] : DEPLOIEMENTS[1];
  else deploiement = credits >= 90 && rng() < 0.4 ? DEPLOIEMENTS[2] : DEPLOIEMENTS[1];
  if (credits < deploiement.cout) deploiement = DEPLOIEMENTS[0];
  const bonusJoueur = difficulte.id === "facile" ? 0 : difficulte.id === "difficile" ? 18 : 8;
  const dejaVisees = opts.ciblesEnTransit || [];
  const score = pl => {
    const dist = Math.min(...miennes.map(m => Math.hypot(m.x - pl.x, m.y - pl.y)));
    let sc = pl.valeur * 2 - pl.garnisonActuelle * pl.defense * 0.55 - dist * 0.35 + rng() * 18;
    if (pl.proprietaire === "joueur") sc += bonusJoueur;
    if (pl.nom === opts.capitaleJoueurNom) sc += pl.garnisonActuelle < 60 ? 28 : -35;
    if (dejaVisees.includes(pl.nom)) sc -= 45; // pas deux flottes sur la meme cible
    return sc;
  };
  const scores = new Map(cibles.map(pl => [pl, score(pl)]));
  const cible = cibles.slice().sort((a,b) => scores.get(b) - scores.get(a))[0];
  // Pas d'offensive suicide : si meme la meilleure cible est sans espoir,
  // l'IA monte en gamme si elle peut payer, sinon elle fortifie.
  const forceEstimee = d => (d.id === "grande" ? 45 : d.id === "petite" ? 19 : 27) * (difficulte.multIA || 1) * (1 + Math.min(0.6, (opts.tour || 1) * 0.014));
  const defenseEstimee = cible.garnisonActuelle * cible.defense;
  if (forceEstimee(deploiement) < defenseEstimee * 0.55) {
    const plusGros = DEPLOIEMENTS.find(d => d.cout > deploiement.cout && credits >= d.cout
      && forceEstimee(d) >= defenseEstimee * 0.55);
    if (plusGros) deploiement = plusGros;
    else if (forceEstimee(deploiement) < defenseEstimee * 0.38)
      return renfort("aucune offensive jouable ce tour-ci, elle fortifie en attendant une ouverture");
  }
  const adaptation = 1 + Math.min(0.45, (opts.victoiresSuiteJoueur || 0) * 0.09)
    + Math.min(0.6, (opts.tour || 1) * 0.014); // escalade : les longues guerres se terminent
  const base = deploiement.id === "grande" ? [36, 54] : deploiement.id === "petite" ? [14, 24] : [20, 34];
  return { type:"attaque", cibleNom:cible.nom, deploiementId:deploiement.id,
    cout:deploiement.cout, forceIA:(base[0] + rng() * (base[1] - base[0])) * adaptation,
    raison:cible.proprietaire === "joueur"
      ? "offensive contre une de tes planètes" : "expansion vers un monde neutre" };
}

// Tour complet et VISIBLE de l'IA, a chaque fin de tour du joueur en solo :
// revenus encaisses, arrivees de ses flottes resolues en bataille, puis une
// action annoncee (offensive lancee sur la carte, ou renfort explique).
async function tourIA() {
  const campIA = etat.camps[1];
  journal(`🤖 Tour de l'IA — ${campIA.faction.nom} joue (tour ${etat.tour})`, "journal-titre");
  noterHistorique(`🤖 Tour de l'IA : ${campIA.faction.nom} joue.`, "journal-evenement");
  const revenuIA = revenuCamp(1);
  campIA.credits += revenuIA;
  campIA.flotte = Math.min(campIA.faction.flotte + 45, campIA.flotte + 8);
  journal(`💰 ${campIA.faction.nom} encaisse +${revenuIA} crédits de ses ${territoiresEnnemi()} planète(s) (trésor : ${entier(campIA.credits)} crédits), ses garnisons se renforcent et ses flottes en transit avancent.`, "journal-evenement");
  afficherTout();
  await attendre(500);
  await resoudreArrivees(1);
  if (etat.fini) return;
  const transitIA = (etat.flottesTransit || []).filter(fl => fl.campIndex === 1);
  const decision = decisionIA({ planetes:etat.planetes, credits:campIA.credits,
    transitIA:transitIA.length, ciblesEnTransit:transitIA.map(fl => fl.cibleNom),
    difficulte:difficulteChoisie, tour:etat.tour,
    victoiresSuiteJoueur:etat.camps[0].victoiresSuite,
    capitaleJoueurNom:etat.camps[0].capitale.nom });
  const cibleIA = etat.planetes.find(pl => pl.nom === decision.cibleNom);
  if (decision.type === "attaque" && cibleIA) {
    const deploiement = DEPLOIEMENTS.find(d => d.id === decision.deploiementId) || DEPLOIEMENTS[1];
    journal(`⚠ Tour de l'IA : ${campIA.faction.nom} lance une offensive (${decision.raison}) — ${deploiement.nom.toLowerCase()} vers ${cibleIA.nom} !`, "journal-defaite");
    await attendre(400);
    await lancerFlotte(1, false, { cible:cibleIA, heros:herosEnnemiPour(cibleIA),
      tactique:TACTIQUES[0], deploiement, cout:decision.cout, forceIA:decision.forceIA });
    journal(`🤖 Fin du tour de l'IA : flotte en route vers ${cibleIA.nom}, à toi de réagir avant son arrivée.`, "journal-evenement");
  } else if (cibleIA) {
    campIA.credits = Math.max(0, campIA.credits - decision.cout);
    cibleIA.garnisonActuelle = Math.min(150, cibleIA.garnisonActuelle + decision.gain);
    journal(`🛡 Tour de l'IA : ${campIA.faction.nom} renforce ${cibleIA.nom} (garnison portée à ${entier(cibleIA.garnisonActuelle)}) car ${decision.raison}.`, "journal-defaite");
    noterHistorique(`🛡 ${campIA.faction.nom} renforce ${cibleIA.nom}.`, "journal-evenement");
    renfortsVisuels([{ planete:cibleIA, gain:decision.gain, couleur:campIA.faction.couleur }]);
    ondeConquete(cibleIA, campIA.faction.couleur);
    journal(`🤖 Fin du tour de l'IA : positions fortifiées, à toi de jouer.`, "journal-evenement");
  }
  afficherTout();
}

async function finDeTour() {
  renfortFaitCeTour = false;
  const index = indexActif(), camp = campActif(), prop = propCamp(index);
  camp.credits += revenuCamp(index);
  camp.flotte = Math.min(camp.faction.flotte + 45, camp.flotte + 8);
  (etat.mode === "solo" ? [0,1] : [index]).forEach(ci => {
    const c = etat.camps[ci];
    if (c.moral > 0) c.moral = Math.min(100, c.moral + 3);
  });
  const renforts = [];
  etat.planetes.forEach(p => {
    const avant = p.garnisonActuelle;
    if (etat.mode === "solo") {
      if (p.proprietaire === "joueur") p.garnisonActuelle = Math.min(115, p.garnisonActuelle + 1.5 + p.valeur / 8);
      else if (p.proprietaire === "ennemi") p.garnisonActuelle = Math.min(125, p.garnisonActuelle + (1.5 + p.valeur / 8) * difficulteChoisie.multEnnemi);
      else p.garnisonActuelle = Math.min(80, p.garnisonActuelle + 1);
    } else if (p.proprietaire === prop) {
      p.garnisonActuelle = Math.min(115, p.garnisonActuelle + 1.5 + p.valeur / 8);
    } else if (p.proprietaire === "neutre" && index === 1) {
      p.garnisonActuelle = Math.min(80, p.garnisonActuelle + 1);
    }
    const gain = p.garnisonActuelle - avant;
    if (gain >= 2 && p.proprietaire !== "neutre")
      renforts.push({ planete:p, gain, couleur: etat.camps[p.proprietaire === "joueur" ? 0 : 1].faction.couleur });
  });
  // Heros blesses du camp qui vient de jouer : 1 ou 2 de SES tours manques.
  const campsRecuperation = etat.mode === "solo" ? [0,1] : [index];
  campsRecuperation.forEach(ci => etat.camps[ci].heros.forEach(h => {
    if (h.mort || h.indisponible <= 0) return;
    if (h.blessureTour != null && h.blessureTour > etat.tour) return;
    h.indisponible--;
    if (h.indisponible <= 0) { h.blessureTour = null; journal(`✚ ${h.nom} (${etiquetteCamp(ci)}) est rétabli : de retour au front dès son prochain tour.`, "journal-evenement"); }
  }));
  if (Math.random() < 0.55) {
    const ev = choixHasard(EVENEMENTS);
    ev.effet(camp);
    journal(`Événement de guerre (${etiquetteCamp(index)}) : ` + ev.texte, "journal-evenement");
  }
  afficherTout();
  renfortsVisuels(renforts);
  (etat.flottesTransit || []).forEach(fl => {
    const restantes = fl.tourArrivee - etat.tour;
    if (restantes > 0)
      journal(`▲ Flotte de ${etiquetteCamp(fl.campIndex)} en route vers ${fl.cibleNom} : arrivée dans ${restantes} tour(s), au tour ${fl.tourArrivee}.`, "journal-evenement");
  });
  if (verifierFin()) return;
  if (etat.mode === "duo") {
    etat.joueurActif = etat.joueurActif === 1 ? 2 : 1;
    if (etat.joueurActif === 1) etat.tour++;
    cible = null; departChoisi = null; tactiqueChoisie = TACTIQUES[0]; deploiementChoisi = DEPLOIEMENTS[1];
    herosChoisi = herosDisponibles(campActif().heros)[0] || null;
    journal(`Le tour passe au Joueur ${etat.joueurActif} (${campActif().faction.nom}). Revenu du camp précédent encaissé, garnisons renforcées.`, "journal-evenement");
    afficherTout();
    sauvegarderPartie();
    afficherPassage();
    return;
  }
  // Solo : l'IA joue un vrai tour complet et visible a chaque fin de tour.
  await tourIA();
  if (etat.fini) return;
  etat.tour++;
  // Arrivees du joueur au debut de son nouveau tour, avant son action.
  // Phase "arrivees" : un clic Fin du tour pendant ces batailles est mis en file.
  phaseBataille = "arrivees";
  await resoudreArrivees(0);
  phaseBataille = "tour";
  if (etat.fini) return;
  herosChoisi = herosChoisi && !herosChoisi.mort && herosChoisi.indisponible <= 0 && !herosChoisi.enTransit ? herosChoisi : herosDisponibles(etat.camps[0].heros)[0] || null;
  journal(`Le front se stabilise. Tour ${etat.tour} : à toi de jouer, commandant. Revenu +${revenuCamp(0)} crédits, garnisons renforcées.`);
  afficherTout();
  verifierFin();
}

function verifierFin() {
  if (etat.fini) return true;
  let gagnant = -1, raison = "";
  // D'abord les victoires (objectif, capitale prise) : prendre la capitale
  // adverse gagne, meme si sa propre flotte/moral s'effondre dans la bataille.
  for (let i = 0; i < 2 && gagnant < 0; i++) {
    const autre = etat.camps[1 - i];
    if (territoiresCamp(i) >= OBJECTIF_PLANETES && autre.capitale.proprietaire === propCamp(i)) {
      gagnant = i; raison = `${autre.capitale.nom} est tombée et ${etiquetteCamp(i)} tient ${territoiresCamp(i)} planètes.`;
    }
    // Prendre la capitale seule ne suffit pas : il faut aussi les 16 planetes.
  }
  for (let i = 0; i < 2 && gagnant < 0; i++) {
    const camp = etat.camps[i];
    if (territoiresCamp(i) === 0) { gagnant = 1 - i; raison = `${etiquetteCamp(i)} ne tient plus aucune planète.`; }
    else if (camp.moral <= 0) { gagnant = 1 - i; raison = `Le moral de ${etiquetteCamp(i)} s'est effondré : son armée se débande.`; }
    // En solo, seule la flotte du joueur compte (celle de l'IA est abstraite).
    else if ((etat.mode === "duo" || i === 0) && camp.flotte <= 0) { gagnant = 1 - i; raison = `La flotte de ${etiquetteCamp(i)} est anéantie, il ne reste que des épaves.`; }
  }
  if (gagnant < 0) return false;
  etat.fini = true;
  const passage = $("ecran-passage"); if (passage) passage.hidden = true;
  effacerSauvegarde();
  const campG = etat.camps[gagnant], campP = etat.camps[1 - gagnant];
  const fin = $("ecran-fin");
  fin.hidden = false;
  const victoireJoueur = etat.mode === "duo" || gagnant === 0;
  fin.className = "ecran-fin " + (victoireJoueur ? "fin-victoire" : "fin-defaite");
  fin.style.borderColor = campG.faction.couleur;
  const herosPerdusG = campG.heros.filter(h => h.mort).length;
  const herosPerdusP = campP.heros.filter(h => h.mort).length;
  fin.innerHTML = `<p class="kicker-panneau">Fin de la campagne</p>
    <h3>${victoireJoueur ? "🏆" : "☠"} ${etat.mode === "duo" ? `VICTOIRE DU JOUEUR ${gagnant + 1}` : gagnant === 0 ? "VICTOIRE TOTALE" : "EFFONDREMENT"}</h3>
    <p class="fin-resume">${raison} <strong style="color:${campG.faction.couleur}">${etiquetteCamp(gagnant)}</strong> l'emporte sur <strong style="color:${campP.faction.couleur}">${etiquetteCamp(1 - gagnant)}</strong>. ${campG.heros.filter(h=>!h.mort).map(h=>h.nom).join(", ") || "Ses officiers"} entrent dans la légende.</p>
    <div class="fin-statistiques" aria-label="Statistiques de la partie">
      <span><strong>${etat.tour}</strong><small>tours de guerre</small></span>
      <span><strong>${etat.batailles}</strong><small>batailles livrées</small></span>
      <span><strong>${territoiresCamp(gagnant)} – ${territoiresCamp(1 - gagnant)}</strong><small>planètes à la fin</small></span>
      <span><strong>${herosPerdusG} – ${herosPerdusP}</strong><small>héros perdus</small></span>
      <span><strong>${entier(campG.moral)}%</strong><small>moral du vainqueur</small></span>
      <span><strong>◈ ${entier(campG.credits)}</strong><small>trésor restant</small></span>
    </div>
    <div class="fin-actions">
      <button type="button" id="bouton-fin-rejouer" class="bouton-guerre bouton-grand">↻ Rejouer ce duel</button>
      <button type="button" id="bouton-fin-nouvelle" class="bouton-guerre bouton-secondaire">Nouvelle guerre</button>
      <a class="bouton-guerre bouton-secondaire" href="index.html">Retour à l'accueil</a>
    </div>`;
  const boutonFinRejouer = $("bouton-fin-rejouer");
  if (boutonFinRejouer) boutonFinRejouer.addEventListener("click", () => { if (!enBataille) nouvelleCampagne({ sansRegles:true }); });
  const boutonFinNouvelle = $("bouton-fin-nouvelle");
  if (boutonFinNouvelle) boutonFinNouvelle.addEventListener("click", () => {
    if (enBataille) return;
    $("ecran-guerre").hidden = true; $("ecran-regles").hidden = true; fin.hidden = true;
    $("ecran-choix").hidden = false; afficherMenuModes(true);
  });
  if (typeof sonProduit === "function") sonProduit(victoireJoueur ? "victoire" : "defaite");
  if (typeof toastProduit === "function") toastProduit(victoireJoueur ? "Victoire totale : la galaxie est à toi." : "La campagne est perdue. Rejoue le duel ou change de faction.", victoireJoueur ? "succes" : "alerte");
  journal(`FIN DE LA GUERRE — ${etiquetteCamp(gagnant)} l'emporte. ${raison}`, "journal-titre");
  noterHistorique(`🏆 ${etiquetteCamp(gagnant)} remporte la guerre contre ${etiquetteCamp(1 - gagnant)}.`, "journal-victoire");
  effetEcran(victoireJoueur ? "effet-victoire" : "effet-defaite");
  if (victoireJoueur) confettis(gagnant);
  afficherTout();
  return true;
}
function confettis(gagnant) {
  const couleurs = [etat.camps[gagnant || 0].faction.couleur, "#facc15", "#f4f4f5", etat.camps[1 - (gagnant || 0)].faction.couleur];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("span");
    s.className = "confetti";
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = couleurs[i % couleurs.length];
    s.style.animationDelay = (Math.random() * 0.8) + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4200);
  }
}

if (typeof document !== "undefined") {
  const boutonCarte = $("bouton-remonter-carte");
  if (boutonCarte) {
    boutonCarte.addEventListener("click", remonterALaCarte);
    const rapport = $("rapport-guerre");
    if (rapport && "IntersectionObserver" in window) {
      new IntersectionObserver(entrees => {
        boutonCarte.hidden = !entrees.some(e => e.isIntersecting);
      }, { threshold: 0.08 }).observe(rapport);
    }
  }
  $("bouton-commencer").addEventListener("click", () => nouvelleCampagne());
  $("bouton-a-la-guerre").addEventListener("click", () => {
    $("ecran-regles").hidden = true;
    $("ecran-guerre").hidden = false;
    afficherTout();
    $("ecran-guerre").scrollIntoView({ behavior:"smooth", block:"start" });
  });
  $("bouton-retour-choix").addEventListener("click", () => {
    $("ecran-regles").hidden = true;
    $("ecran-guerre").hidden = true;
    $("ecran-choix").hidden = false;
    afficherChoixFactions(true);
  });
  const boutonRetourModes = $("bouton-retour-modes");
  if (boutonRetourModes) boutonRetourModes.addEventListener("click", () => afficherMenuModes(true));
  const boutonRetourModesRegles = $("bouton-retour-modes-regles");
  if (boutonRetourModesRegles) boutonRetourModesRegles.addEventListener("click", () => {
    $("ecran-regles").hidden = true;
    $("ecran-guerre").hidden = true;
    $("ecran-choix").hidden = false;
    afficherMenuModes(true);
  });
  $("bouton-regles").addEventListener("click", () => { if (!enBataille) afficherRegles(true); });
  $("bouton-nouvelle-guerre").addEventListener("click", () => {
    if (enBataille) return;
    effacerSauvegarde();
    $("ecran-guerre").hidden = true;
    $("ecran-regles").hidden = true;
    $("ecran-fin").hidden = true;
    const passage = $("ecran-passage"); if (passage) passage.hidden = true;
    $("ecran-choix").hidden = false;
    afficherMenuModes(true);
  });
  $("bouton-attaquer").addEventListener("click", async () => {
    if (!cible || enBataille) return;
    descendreRapportApresSequence = true;
    debutBataille("tour"); afficherTout();
    try {
      await lancerFlotte(indexActif(), true, { cible });
      if (!verifierFin()) await finDeTour();
    } catch (e) { journal("⚠ Interruption pendant la manoeuvre, le front est stabilisé : à toi de jouer.", "journal-evenement"); }
    finally { await terminerSequenceBataille(); }
  });
  $("bouton-defendre").addEventListener("click", () => {
    const camp = campActif();
    const planete = departChoisi && departChoisi.proprietaire === propCamp(indexActif()) ? departChoisi
      : (cible && cible.proprietaire === propCamp(indexActif()) ? cible : null);
    if (!planete || enBataille || renfortFaitCeTour || camp.credits < 15) return;
    camp.credits -= 15;
    planete.garnisonActuelle = Math.min(150, planete.garnisonActuelle + 32);
    renfortFaitCeTour = true;
    if (typeof toastProduit === "function") toastProduit(`Garnison de ${planete.nom} renforcée. Clique Fin du tour pour valider.`, "succes");
    if (typeof sonProduit === "function") sonProduit("selection");
    journal(`Renforts envoyés par ${etiquetteCamp(indexActif())} sur ${planete.nom} : garnison portée à ${entier(planete.garnisonActuelle)}. ✅ Renforcement fait pour ce tour : clique maintenant « ⏭ Fin du tour » pour valider et passer la main.`);
    noterHistorique(`${etiquetteCamp(indexActif())} renforce ${planete.nom} (garnison ${entier(planete.garnisonActuelle)}).`, "journal-evenement");
    renfortsVisuels([{ planete, gain:32, couleur:camp.faction.couleur }]);
    ondeConquete(planete, camp.faction.couleur);
    afficherTout();
  });
  $("bouton-passer").addEventListener("click", demanderFinDuTour);
  const boutonFinTourHaut = $("bouton-fin-tour-haut");
  if (boutonFinTourHaut) boutonFinTourHaut.addEventListener("click", demanderFinDuTour);
  $("bouton-recommencer").addEventListener("click", () => { if (!enBataille) nouvelleCampagne({ sansRegles:true }); });
  $("bouton-changer").addEventListener("click", () => {
    if (enBataille) return;
    $("ecran-guerre").hidden = true;
    $("ecran-regles").hidden = true;
    $("ecran-fin").hidden = true;
    $("ecran-choix").hidden = false;
    afficherMenuModes(true);
  });
  afficherMenuModes(false);
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FACTIONS, PLANETES, TACTIQUES, DEPLOIEMENTS, DIFFICULTES,
    OBJECTIF_PLANETES, texteHistoireAlternative, forceAttaque, forceDefense, probabiliteVictoire,
    resoudreBataille, decisionIA, IDENTITES_CINEMA, distancePlanetes, distanceCases, toursTrajet, dureeTrajetMs, facteurMoral, menacePlanete, POUVOIRS, RISQUES_HEROS, MAX_FLOTTES_TRANSIT };
}
