<!DOCTYPE html>

<html lang="en">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width,initial-scale=1.0" name="viewport"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000;
    }
  </style>
</head>
<body>
<!-- STITCH_THREEJS_START:ANIMATION_17 class="fixed inset-0 w-full h-full bg-transparent" -->
<div class="fixed inset-0 w-full h-full bg-transparent" style="display:block;">
<script src="https://ajax.googleapis.com/ajax/libs/threejs/r125/three.min.js"></script>
<div id="threejs-container-ANIMATION_17" style="width:100%;height:100%"></div>
<script>
(function() {
  const container = document.getElementById('threejs-container-ANIMATION_17');
  const devicePixelRatio = window.devicePixelRatio || 1;
  // ==========================================================================
// 3è CBCA Mulongwe - Assistant Biblique & Pastoral IA ("NeheM-IA" / Assistant Paroissial)
// Script interactif avec base de connaissances biblique et paroissiale
// Support complet du responsive, navigation mobile, et IA pastorale interactive
// ==========================================================================

const CBCA_DATA = {
  nom: "3è Communauté Baptiste au Centre de l'Afrique — Paroisse de Mulongwe",
  devise: "Ordre et Bienséance (1 Cor 14:40) / Kwa Uzuri na Utaratibu",
  annee_fondation: 1986,
  adresse: "Q. ROMBE1, Avenue du 30 Juin, Mulongwe, Uvira, Sud-Kivu, RDC",
  telephone: "+243 970 096 597",
  email: "contact@cbcamulongwe.org",
  heures_ouverture: "Lundi-Vendredi: 8h-15h | Samedi: 8h-11h | Dimanche: 7h-13h",
  equipe_pastorale: [
    { nom: "Rév. Pasteur NDAGORA PASCAL", role: "Pasteur Principal", experience: "4 ans de service avec dévouement" },
    { nom: "Rév. Pasteur ELI BITINGINGWA", role: "Pasteur Associé", experience: "2 ans de service avec dévouement" },
    { nom: "JOHN NGULWE", role: "Révérend Pasteur Surveillant", experience: "4 ans de service avec dévouement" },
    { nom: "KIDUMU", role: "Ancien de l'église & Président ECODIM", experience: "4 ans de service" },
    { nom: "MATESO SONGOLO", role: "Ancien et Comptable", role_desc: "En charge financier de l'église" },
    { nom: "EMERY WARUGI", role: "Ancien", role_desc: "Engagé dans l'épanouissement spirituel" },
    { nom: "KIZA MWERA", role: "Ancien", role_desc: "Engagé dans l'épanouissement spirituel" }
  ],
  diaconat: [
    { nom: "IBRAHIM KAHETE", role: "Diacre & Président Jeunesse", experience: "4 ans de service" },
    { nom: "BYAMUNGU Alphonse", role: "Diacre", experience: "2 ans de service" },
    { nom: "BYABUSHA NSHOMBO MOISE", role: "Diacre", experience: "4 ans de service" },
    { nom: "SESIRIYA NABIRINGANE Heda", role: "Diacre", role_desc: "Épanouissement spirituel des femmes" },
    { nom: "Aimerance MUKUYANO", role: "Mama Présidente", role_desc: "En charge financière des mamans" },
    { nom: "NANDAMA Dorcas", role: "Vice Mama Présidente", role_desc: "Épanouissement spirituel des femmes" },
    { nom: "KATEMBO ANDRE", role: "Président en charge du Développement", role_desc: "Développement communautaire" }
  ],
  chorales: [
    { nom: "Mwanga Mkuu", chef: "Aline MAISHA Kabona (3 ans de service)", repet: "Lundi, Jeudi, Samedi de 15h00 à 17h00 | Dimanche 12h30" },
    { nom: "Umoja", chef: "Florence KININGA DINA", repet: "Dimanche 12h00-14h00, Jeudi & Samedi 15h00-16h30" },
    { nom: "Wokovu", chef: "Responsable Louange Wokovu", repet: "Mardi, Jeudi, Vendredi 6h00-8h00" },
    { nom: "Women", chef: "Responsable Chorale des Dames", repet: "Dimanche 12h00-14h00, Mardi & Vendredi 15h00-16h00" }
  ],
  horaires: [
    { titre: "Culte Dominical", jours: "Dimanche", heures: "08h00 – 11h30", lieu: "Sanctuaire principal" },
    { titre: "École du Dimanche (ECODIM)", jours: "Dimanche", heures: "07h00 – 08h30", resp: "Freddy BYAMUNGU & Mzee KIDUMU" },
    { titre: "Prière Matinale", jours: "Lundi au Samedi", heures: "05h30 – 06h10", desc: "Intercession pour l'église, Mulongwe, et le monde" },
    { titre: "Culte de Semaine & Enseignement", jours: "Mercredi", heures: "16h00 – 17h00", lieu: "Sanctuaire" },
    { titre: "Rencontre de Prière & Intercession", jours: "Vendredi", heures: "16h00 – 18h00", desc: "Une heure bénie avec l'Éternel" },
    { titre: "Culte de Samedi & Visites pastorales", jours: "Samedi", heures: "06h00 – 07h00", desc: "Visite fraternelle des familles" }
  ],
  evenements: [
    { titre: "Conférence du Représentant Légal", dates: "06 - 07 Mai 2026", lieu: "Poste Uvira / Mulongwe", desc: "Deux jours de feu de l'Esprit, enseignements puissants avec tous les pasteurs du poste Uvira." },
    { titre: "Formation Jeunesse : IA Générative au service de la foi", dates: "26 Avril 2026", formateur: "Ngombo MIBARAKA MICHAEL (Coordinateur Hub Tech DRC)", desc: "L'IA au service de la foi, de la communauté et de l'avenir de la jeunesse d'Uvira." },
    { titre: "Journée de la Jeunesse", dates: "15 Mai 2026", anim: "Président Ibrahim K.", desc: "Soirée de prière, communion fraternelle et louange." },
    { titre: "Journée de la Femme Chrétienne", dates: "08 Mars 2026", anim: "Mama Aimerance MUKUYANO", desc: "La femme vertueuse au cœur de l'Afrique (partage, prière et repas inclus)." }
  ]
};

// Base de connaissances pour le chatbot biblique et paroissial
function repondreAssistantBiblique(question) {
  const q = question.toLowerCase();
  
  if (q.includes("adresse") || q.includes("où se trouve") || q.includes("localisation") || q.includes("situer") || q.includes("contact")) {
    return `📍 **Adresse de la 3è CBCA Mulongwe :**\nQ. ROMBE1, Avenue du 30 Juin, Mulongwe, Ville d'Uvira, Sud-Kivu (RDC).\n📞 Contact : ${CBCA_DATA.telephone} | ✉️ ${CBCA_DATA.email}\nNous sommes ouverts du Lundi au Vendredi de 8h à 15h, Samedi 8h-11h et Dimanche dès 7h.`;
  }
  
  if (q.includes("culte") || q.includes("horaire") || q.includes("dimanche") || q.includes("matinale") || q.includes("prière")) {
    return `🕊️ **Horaires des Cultes & Prières :**\n• **Dimanche :** Culte principal de 08h00 à 11h30 (Sanctuaire) & École du Dimanche (ECODIM) à 07h00.\n• **Prière Matinale :** Du Lundi au Samedi de 05h30 à 06h10.\n• **Mercredi :** Culte de semaine à 16h00-17h00.\n• **Vendredi :** Intercession & Prière à 16h00-18h00.\n• **Samedi :** Visites et prière à 06h00.`;
  }
  
  if (q.includes("pasteur") || q.includes("dirigeant") || q.includes("ndagora") || q.includes("responsable") || q.includes("ancien")) {
    return `👔 **Collège Pastoral & Dirigeants :**\n• **Pasteur Principal :** Rév. Pasteur NDAGORA PASCAL\n• **Pasteur Associé :** Rév. Pasteur ELI BITINGINGWA\n• **Révérend Pasteur Surveillant :** JOHN NGULWE\n• **Anciens :** Mzee KIDUMU (Chef ECODIM), MATESO SONGOLO (Comptable), EMERY WARUGI, KIZA MWERA.\n• **Président Jeunesse :** Diacre IBRAHIM KAHETE\n• **Présidente des Mamans :** Mama Aimerance MUKUYANO.`;
  }
  
  if (q.includes("chorale") || q.includes("chant") || q.includes("louange") || q.includes("mwanga") || q.includes("umoja")) {
    return `🎶 **Nos 4 Chorales Paroissiales :**\n1. **Mwanga Mkuu** (Dir. Aline MAISHA Kabona) — Répétitions : Lun, Jeu, Sam 15h-17h\n2. **Umoja** (Dir. Florence KININGA DINA) — Dimanche 12h-14h, Jeu & Sam 15h-16h30\n3. **Wokovu** — Mar, Jeu, Ven 6h-8h\n4. **Women** — Dim 12h-14h, Mar & Ven 15h-16h.`;
  }
  
  if (q.includes("histoire") || q.includes("fondation") || q.includes("origine") || q.includes("cbca") || q.includes("1986")) {
    return `📖 **Histoire & Identité de l'Église :**\nFondée en **1986**, la 3è CBCA Mulongwe est une paroisse de la Communauté Baptiste au Centre de l'Afrique située à Uvira. Notre devise est inspirée de 1 Corinthiens 14:40 : *« Ordre et Bienséance »* (*« Kwa Uzuri na Utaratibu »* en Swahili). Nous œuvrons pour le salut, l'édification spirituelle et l'action sociale (orphelins, démunis, éducation).`;
  }
  
  if (q.includes("ia") || q.includes("intelligence artificielle") || q.includes("formation") || q.includes("mibaraka")) {
    return `🤖 **Formation Spéciale Jeunesse « IA Générative » :**\nLe 26 Avril 2026, la jeunesse de Mulongwe organise une session animée par M. **Ngombo MIBARAKA MICHAEL**, Coordinateur Hub Tech DRC, sur le thème : *« L'IA au service de la foi, de la communauté et de l'avenir de la jeunesse d'Uvira »*. Participation gratuite !`;
  }

  if (q.includes("verset") || q.includes("paix") || q.includes("pardon") || q.includes("foi") || q.includes("epreuve") || q.includes("salut") || q.includes("bible")) {
    const versets = [
      "« Que la grâce et la paix vous soient données de la part de Dieu notre Père et du Seigneur Jésus-Christ ! » — 1 Corinthiens 1:3",
      "« Que tout se fasse avec bienséance et avec ordre. » — 1 Corinthiens 14:40 (Devise de la CBCA / Kwa Uzuri na Utaratibu)",
      "« Car je connais les projets que j'ai formés sur vous, dit l'Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l'espérance. » — Jérémie 29:11",
      "« Ne vous inquiétez de rien; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces. » — Philippiens 4:6",
      "« L'Éternel est mon berger : je ne manquerai de rien. Il me fait reposer dans de verts pâturages, Il me dirige près des eaux paisibles. » — Psaume 23:1-2"
    ];
    const v = versets[Math.floor(Math.random() * versets.length)];
    return `✝️ **Parole d'Édification Biblique :**\n\n${v}\n\nQue cette parole divine fortifie votre foi et bénisse votre journée à Mulongwe et partout où vous êtes !`;
  }

  return `🙏 Que la paix du Christ soit avec vous ! En tant qu'assistant de la **3è CBCA Mulongwe**, je peux vous renseigner sur nos horaires de culte (Dimanche 8h00), nos pasteurs (Pasteur NDAGORA PASCAL), nos chorales, l'adresse au Q. ROMBE1 Av. du 30 Juin, ou vous partager une méditation biblique. Quelle est votre question ?`;
}

})();
</script>
</div>
<!-- STITCH_THREEJS_END:ANIMATION_17 -->
</body>
</html>
