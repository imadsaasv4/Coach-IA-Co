import { Exercise } from "./types";

export const swimmingExercises: Exercise[] = [
  // Échauffement
  {
    id: "s_ech_1",
    title: "Échauffement complet progressif",
    category: "Échauffement",
    players_min: 1,
    players_max: 50,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m", "Piscine 100m (open water)"],
    intensity: "Faible",
    objectives: ["Technique", "Efficacité"],
    duration: 15,
    instructions: "400m Nage Libre souple. 200m 4 Nages éducatif. 4x50m Nage Libre en accélération progressive de 1 à 4.",
    details: "Se concentrer sur l'amplitude des mouvements et le relâchement.",
    sport: "swimming"
  },
  {
    id: "s_ech_2",
    title: "Réveil musculaire et respiration",
    category: "Échauffement",
    players_min: 1,
    players_max: 30,
    equipment: ["Planche"],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Faible",
    objectives: ["Technique"],
    duration: 10,
    instructions: "200m Jambes uniquement avec planche. 200m Bras uniquement (sans pull buoy) pour chercher les appuis.",
    details: "Respiration bilatérale tous les 3 ou 5 temps.",
    sport: "swimming"
  },

  // Technique / Éducation
  {
    id: "s_tech_1",
    title: "Éducatif Crawl: Rattrapé",
    category: "Technique",
    players_min: 1,
    players_max: 50,
    equipment: ["Pull buoy"],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Moyenne",
    objectives: ["Technique", "Coordination", "Efficacité"],
    duration: 15,
    instructions: "8x50m Crawl rattrapé. Un bras attend l'autre devant avant de lancer le cycle. Utiliser un pull buoy pour stabiliser le bassin.",
    details: "Garder le coude haut sous l'eau et chercher loin devant.",
    sport: "swimming"
  },
  {
    id: "s_tech_2",
    title: "Éducatif Dos: Tasse sur le front",
    category: "Technique",
    players_min: 1,
    players_max: 20,
    equipment: ["Gobelet (Tempo trainer en alternative)"],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Faible",
    objectives: ["Technique", "Coordination"],
    duration: 10,
    instructions: "4x50m Dos crawlé avec un petit gobelet en plastique sur le front. Le but est de nager sans le faire tomber.",
    details: "Excellent pour stabiliser la tête et améliorer l'axe de rotation du corps.",
    sport: "swimming"
  },

  // Physique / Série Principale (Endurance)
  {
    id: "s_phys_1",
    title: "Pyramide Aérobic (Seuil)",
    category: "Physique",
    players_min: 1,
    players_max: 30,
    equipment: ["Plaquettes", "Pull buoy"],
    poolType: ["Piscine 25m", "Piscine 50m", "Piscine 100m (open water)"],
    intensity: "Haute",
    objectives: ["Endurance", "Efficacité"],
    duration: 30,
    instructions: "Série : 100m, 200m, 300m, 400m, 300m, 200m, 100m. Récupération 15 sec entre chaque intervalle. Matériel (Plaquettes+Pull) autorisé sur la descente (300, 200, 100).",
    details: "Garder un rythme cardiaque constant autour de 75-80% de la FC Max.",
    sport: "swimming"
  },
  {
    id: "s_phys_2",
    title: "Tolérance Lactique 10x100m",
    category: "Physique",
    players_min: 1,
    players_max: 20,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Haute",
    objectives: ["Endurance", "Vitesse"],
    duration: 25,
    instructions: "10 x 100m Nage Libre départ toutes les 1min30 (adapter selon le niveau pour avoir ~15sec de repos). Intensité au seuil anaérobie.",
    details: "Maintenir la même allure sur le premier et le dernier 100m.",
    sport: "swimming"
  },

  // Courses (Race-specific sets)
  {
    id: "s_course_1",
    title: "Séries de Courses Courtes (Sprint 25m)",
    category: "Courses",
    players_min: 1,
    players_max: 15,
    equipment: ["Élastique résistance", "Palmes"],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Haute",
    objectives: ["Vitesse", "Coordination"],
    duration: 20,
    instructions: "8x25m Sprint avec départ plongé chronométré. Récupération 2 minutes entre chaque course. Objectif : maintenir le temps cible sur toutes les répétitions.",
    details: "Développer la puissance explosive et le geste de course. Chronométrer chaque répétition.",
    sport: "swimming"
  },
  {
    id: "s_course_2",
    title: "Courses sur distance de compétition (100m)",
    category: "Courses",
    players_min: 1,
    players_max: 20,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Haute",
    objectives: ["Endurance", "Vitesse", "Efficacité"],
    duration: 25,
    instructions: "4x100m Nage libre à allure de compétition. Départ plongé. Récupération 3 minutes. Viser le même temps sur les 4 séries. Analyse de la répartition des 25m.",
    details: "Travailler la gestion de course : 1er 25m contrôlé, 2ème 25m accélération, 50m retour au maximum.",
    sport: "swimming"
  },
  {
    id: "s_course_3",
    title: "Descente et montée de chrono (50m)",
    category: "Courses",
    players_min: 1,
    players_max: 12,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Haute",
    objectives: ["Vitesse", "Endurance"],
    duration: 30,
    instructions: "Série pyramidale : 6x50m. Répartition : 50m allure lente → allure course. Chaque 50m doit être plus rapide que le précédent de 1 à 2 secondes. Récup 1min30 entre chaque.",
    details: "Excellent pour travailler la progressivité et la relâche à haute vitesse.",
    sport: "swimming"
  },
  {
    id: "s_course_4",
    title: "Relais de courses par équipes",
    category: "Courses",
    players_min: 4,
    players_max: 24,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m"],
    intensity: "Haute",
    objectives: ["Vitesse", "Coordination", "Transition"],
    duration: 20,
    instructions: "Relais 4x50m ou 4x100m. Equipes de 4 nageurs. Travailler les départs relais (toucher du mur), les orientations de bloc et l'énergie de groupe.",
    details: "Privilégier l'émulation compétitive tout en travaillant la technique de passage de relais.",
    sport: "swimming"
  },

  // Retour au calme
  {
    id: "s_rec_1",
    title: "Récupération active et godille",
    category: "Retour au calme",
    players_min: 1,
    players_max: 50,
    equipment: [],
    poolType: ["Piscine 25m", "Piscine 50m", "Piscine 100m (open water)"],
    intensity: "Faible",
    objectives: ["Efficacité"],
    duration: 10,
    instructions: "200m Dos à 2 bras souple. 100m godille (sculling) pour retrouver les sensations d'appui. 100m Nage libre très détendu.",
    details: "Faire redescendre la fréquence cardiaque sous les 100 bpm.",
    sport: "swimming"
  }
];
