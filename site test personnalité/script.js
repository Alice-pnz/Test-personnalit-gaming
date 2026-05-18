const categoryMap = {
  A: "visionnaires",
  B: "competiteurs",
  C: "explorateurs",
  D: "createurs",
  E: "reliants",
  F: "transcendants"
};

const categoryLabels = {
  visionnaires: "Les Visionnaires",
  competiteurs: "Les Compétiteurs",
  explorateurs: "Les Explorateurs",
  createurs: "Les Créateurs",
  reliants: "Les Reliants",
  transcendants: "Les Transcendants"
};

const commonQuestions = [
  {
    "q": "Tu arrives dans un jeu sans tutoriel, quelle est la première chose que tu ferais ?",
    "options": {
      "A": "Tu observes les mécaniques et cherches à comprendre le système",
      "B": "Tu cherches rapidement un défi ou une quête",
      "C": "Tu explores",
      "D": "Tu testes les possibilités de création ou de personnalisation",
      "E": "Tu cherches des interactions avec des PNJ",
      "F": "Tu prends le temps de ressentir l’ambiance avant d’agir"
    }
  },
  {
    "q": "Tu arrives dans une nouvelle zone. Ton premier réflexe ?",
    "options": {
      "A": "Observer et planifier",
      "B": "Repérer les dangers",
      "C": "Explorer les alentours",
      "D": "Tester les possibilités",
      "E": "Trouver une instruction par un PNJ, un livre ou un artefact",
      "F": "Y aller à l’instinct"
    }
  },
  {
    "q": "Tu préfères les jeux qui…",
    "options": {
      "A": "Demandent réflexion et logique",
      "B": "Récompensent la performance",
      "C": "Offrent une grande liberté",
      "D": "Laissent créer et personnaliser",
      "E": "Favorisent la coopération",
      "F": "Ont une forte dimension narrative"
    }
  },
  {
    "q": "En équipe, tu es plutôt…",
    "options": {
      "A": "Celui qui planifie",
      "B": "Celui qui fonce",
      "C": "Celui qui explore",
      "D": "Celui qui propose des idées",
      "E": "Celui qui communique le plus",
      "F": "Je ne joue pas à des jeux d’équipe"
    }
  },
  {
    "q": "Dans un jeu long, tu apprécies surtout…",
    "options": {
      "A": "Le moment où tout se relie mécaniquement",
      "B": "Le challenge constant",
      "C": "Le voyage, l’ambiance",
      "D": "La liberté créative",
      "E": "Les relations / les interactions",
      "F": "Le sens profond de l’histoire"
    }
  },
  {
    "q": "Une partie idéale pour toi est…",
    "options": {
      "A": "Structurée et logique",
      "B": "Intense et compétitive",
      "C": "Immersive et libre",
      "D": "Créative et ouverte",
      "E": "Émotionnelle et unique",
      "F": "Calme et enseignante"
    }
  },
  {
    "q": "Quel mot te parle le plus ?",
    "options": {
      "A": "La cohérence",
      "B": "La performance",
      "C": "La curiosité",
      "D": "L’originalité",
      "E": "L’empathie",
      "F": "La compréhension"
    }
  },
  {
    "q": "Tu aimes quand un jeu te pousse à…",
    "options": {
      "A": "Réfléchir",
      "B": "Te dépasser",
      "C": "Voyager",
      "D": "Imaginer",
      "E": "Communiquer",
      "F": "Te questionner"
    }
  },
  {
    "q": "Face à un choix important, tu te bases surtout sur…",
    "options": {
      "A": "La logique",
      "B": "L’efficacité",
      "C": "L’intuition",
      "D": "La créativité",
      "E": "L’impact sur les autres",
      "F": "Ce qui est le mieux pour moi"
    }
  },
  {
    "q": "Ce qui t’ennuie le plus dans un jeu :",
    "options": {
      "A": "Le manque de technicité",
      "B": "L’absence de challenge",
      "C": "Les environnements vides",
      "D": "Les limites imposées",
      "E": "Le jeu en solitaire",
      "F": "Le manque de lore"
    }
  },
  {
    "q": "Pour toi, jouer c’est avant tout…",
    "options": {
      "A": "Analyser",
      "B": "Performer",
      "C": "Découvrir",
      "D": "Créer",
      "E": "Partager",
      "F": "Comprendre"
    }
  },
  {
    "q": "Tu es plus attiré par…",
    "options": {
      "A": "Les systèmes complexes",
      "B": "La compétition",
      "C": "Les mondes ouverts",
      "D": "Les possibilités de personnalisation et création",
      "E": "Les expériences sociales",
      "F": "Les récits marquants"
    }
  },
  {
    "q": "Ta plus grande satisfaction vient de…",
    "options": {
      "A": "La maîtrise complète du jeu",
      "B": "La victoire",
      "C": "La découverte de nouvelle mécanique",
      "D": "La création unique",
      "E": "L’harmonie collective",
      "F": "La compréhension du message transmis dans le jeu"
    }
  },
  {
    "q": "Si tu avais le choix entre ces différents jeux lequel choisirais-tu ?",
    "options": {
      "A": "Minecraft",
      "B": "League of Legends",
      "C": "Red Dead Redemption 2",
      "D": "Life is Strange",
      "E": "It Takes Two",
      "F": "The Last of Us"
    }
  },
  {
    "q": "Ta matière préférée :",
    "options": {
      "A": "Les mathématiques",
      "B": "L’EPS",
      "C": "Histoire-géographie",
      "D": "Arts",
      "E": "SES",
      "F": "Philosophie"
    }
  },
  {
    "q": "Tu te sens plus utile quand :",
    "options": {
      "A": "Tu organises",
      "B": "Tu donnes des résultats",
      "C": "Tu explores",
      "D": "Tu inventes",
      "E": "Tu aides les autres",
      "F": "Tu trouves du sens dans ce que tu fais"
    }
  },
  {
    "q": "Qu’est-ce qui te pousse à relancer le jeu ?",
    "options": {
      "A": "Mieux comprendre",
      "B": "Mieux faire",
      "C": "Découvrir davantage",
      "D": "Tester autrement",
      "E": "Partager un moment",
      "F": "Approfondir sa réflexion"
    }
  },
  {
    "q": "Quand un jeu devient trop facile, tu…",
    "options": {
      "A": "Cherches à complexifier ta manière de jouer",
      "B": "Augmentes la difficulté",
      "C": "Pars explorer autre chose",
      "D": "Te lances un défi créatif",
      "E": "Joues avec d’autres personnes",
      "F": "T’interroges sur l’intérêt du jeu"
    }
  },
  {
    "q": "Quand tu bloques, tu as tendance à…",
    "options": {
      "A": "Revoir le problème étape par étape",
      "B": "Insister jusqu’à réussir",
      "C": "Faire autre chose et revenir plus tard",
      "D": "Tester une solution inattendue",
      "E": "Demander de l’aide",
      "F": "Accepter l’échec comme une leçon"
    }
  },
  {
    "q": "Ton rapport aux règles est plutôt…",
    "options": {
      "A": "Les comprendre pour mieux les utiliser",
      "B": "Les respecter pour gagner",
      "C": "Les contourner intelligemment",
      "D": "Les transformer",
      "E": "Les adapter au mieux",
      "F": "Les remettre en question"
    }
  },
  {
    "q": "Face à un objectif flou, tu préfères…",
    "options": {
      "A": "Clarifier les interactions et objets déjà trouvés dans le jeu",
      "B": "Tester tes limites",
      "C": "Partir sans plan",
      "D": "Improviser",
      "E": "Avancer avec les autres",
      "F": "Prendre le temps de comprendre"
    }
  },
  {
    "q": "Ce qui te frustre le plus dans une expérience :",
    "options": {
      "A": "L’incohérence",
      "B": "Le manque d’exigence",
      "C": "La répétition",
      "D": "Le manque de liberté",
      "E": "L’absence d’humain",
      "F": "La superficialité"
    }
  },
  {
    "q": "Tu progresses surtout grâce à…",
    "options": {
      "A": "L’analyse",
      "B": "L’entraînement",
      "C": "L’expérience",
      "D": "L’expérimentation",
      "E": "L’échange",
      "F": "La réflexion personnelle"
    }
  },
  {
    "q": "Quand tu joues longtemps, tu apprécies surtout…",
    "options": {
      "A": "La profondeur du système",
      "B": "La montée en compétence",
      "C": "Le sentiment de voyage",
      "D": "La liberté d’action",
      "E": "Les liens créés",
      "F": "Le message transmis"
    }
  },
  {
    "q": "Tu te sens le plus à l’aise quand…",
    "options": {
      "A": "Tout est structuré",
      "B": "Tu vois ton objectif être atteint",
      "C": "Tu es libre",
      "D": "Tu peux créer",
      "E": "Tu n’es pas seul",
      "F": "Tu es en paix avec toi-même"
    }
  },
  {
    "q": "Ton instinct naturel est plutôt de…",
    "options": {
      "A": "Prévoir",
      "B": "Réagir vite",
      "C": "Explorer",
      "D": "Inventer",
      "E": "Parler et ressentir",
      "F": "Questionner"
    }
  },
  {
    "q": "Tu fais confiance en priorité à…",
    "options": {
      "A": "Ta logique",
      "B": "Tes compétences",
      "C": "Ton intuition",
      "D": "Ton imagination",
      "E": "Ce que tu vois de l’extérieur",
      "F": "Ton ressenti"
    }
  },
  {
    "q": "Tu quittes une bonne expérience en te disant surtout…",
    "options": {
      "A": "C’était bien pensé",
      "B": "C’était intense",
      "C": "C’était beau",
      "D": "J’ai créé quelque chose",
      "E": "J’ai partagé un moment",
      "F": "Ça m’a marqué"
    }
  },
  {
    "q": "Ton activité idéale en extérieur serait plutôt :",
    "options": {
      "A": "Organiser un projet ou un événement",
      "B": "Un sport compétitif",
      "C": "Voyager sans itinéraire précis",
      "D": "Photographier, dessiner, créer",
      "E": "Passer du temps avec des proches",
      "F": "Marcher seul pour réfléchir"
    }
  },
  {
    "q": "Le type de métier qui t’attire le plus :",
    "options": {
      "A": "Stratège, ingénieur, analyste",
      "B": "Athlète, commercial, e-sport player",
      "C": "Guide, reporter, explorateur",
      "D": "Artiste, designer, créatif",
      "E": "Médiateur, éducateur, manager",
      "F": "Philosophe, écrivain, chercheur"
    }
  },
  {
    "q": "Ce qui te motive le plus dans un projet :",
    "options": {
      "A": "La vision globale",
      "B": "Le résultat",
      "C": "Le chemin",
      "D": "L’idée de départ se réaliser",
      "E": "Réunir les gens autour d’une même idée et la faire progresser",
      "F": "Ce que cela va t’apporter dans le futur"
    }
  },
  {
    "q": "Ton rapport au travail idéal serait :",
    "options": {
      "A": "Structuré et organisé",
      "B": "Exigeant et stimulant",
      "C": "Flexible et libre",
      "D": "Créatif et évolutif",
      "E": "Humain et collaboratif",
      "F": "Aligné avec tes valeurs"
    }
  },
  {
    "q": "Dans un groupe, on te décrit souvent comme :",
    "options": {
      "A": "Celui qui réfléchit, qui prévoit",
      "B": "Celui en quête de progression",
      "C": "Celui qui propose des sorties, activités",
      "D": "Celui qui imagine, dans sa bulle",
      "E": "Celui qui écoute, qui conseille",
      "F": "Celui qui observe"
    }
  },
  {
    "q": "Ce qui te fatigue le plus :",
    "options": {
      "A": "L’improvisation constante",
      "B": "Le manque d’objectif",
      "C": "La routine",
      "D": "Les contraintes rigides",
      "E": "Les conflits",
      "F": "Le vide de sens"
    }
  },
  {
    "q": "Dans un film ou une série, tu fais surtout attention à :",
    "options": {
      "A": "La cohérence du scénario",
      "B": "Les scènes intenses",
      "C": "Les décors et l’univers",
      "D": "La mise en scène",
      "E": "Les relations entre personnages",
      "F": "Le message"
    }
  },
  {
    "q": "Ton environnement idéal serait :",
    "options": {
      "A": "Structuré",
      "B": "Dynamique",
      "C": "Ouvert",
      "D": "Inspirant",
      "E": "Bienveillant",
      "F": "Calme"
    }
  },
  {
    "q": "Si tu avais une année sabbatique :",
    "options": {
      "A": "Tu monterais un projet",
      "B": "Tu te lancerais un défi",
      "C": "Tu voyagerais",
      "D": "Tu créerais",
      "E": "Tu t’engagerais pour les autres et une œuvre caritative",
      "F": "Tu réfléchirais à ton avenir"
    }
  },
  {
    "q": "Ce que tu préfères transmettre aux autres :",
    "options": {
      "A": "Une méthode",
      "B": "Une motivation",
      "C": "Une expérience",
      "D": "Une création",
      "E": "Une émotion",
      "F": "Une réflexion"
    }
  },
  {
    "q": "Ton rapport au temps :",
    "options": {
      "A": "Tu planifies",
      "B": "Tu fonces",
      "C": "Tu prends ton temps",
      "D": "Tu improvises",
      "E": "Tu t’adaptes aux situations que tu as déjà vécues",
      "F": "Tu contemples la vie sous tous les angles"
    }
  },
  {
    "q": "Si tu devais choisir un mot-clé pour ta vie :",
    "options": {
      "A": "Vision",
      "B": "Dépassement",
      "C": "Découverte",
      "D": "Création",
      "E": "Relation",
      "F": "Sens"
    }
  }
];

const specificQuestions = {
  "visionnaires": [
    {
      "q": "Face à un système complexe, tu préfères :",
      "options": {
        "A": "Construire quelque chose de structuré",
        "B": "Comprendre les règles cachées",
        "C": "Tester les limites du système",
        "D": "Optimiser sur le long terme"
      }
    },
    {
      "q": "Ce qui te motive le plus :",
      "options": {
        "A": "Créer un monde cohérent",
        "B": "Résoudre un mystère",
        "C": "Comprendre comment ça fonctionne",
        "D": "Gérer efficacement"
      }
    },
    {
      "q": "Tu prends du plaisir quand :",
      "options": {
        "A": "Tu construis étape par étape",
        "B": "Tu décodes quelque chose d’invisible",
        "C": "Tu trouves une solution logique",
        "D": "Tu fais évoluer un système"
      }
    },
    {
      "q": "Dans un projet, en premier tu…",
      "options": {
        "A": "Tu structures",
        "B": "Tu analyses",
        "C": "Tu expérimentes",
        "D": "Tu planifies"
      }
    },
    {
      "q": "Ton point fort selon toi :",
      "options": {
        "A": "Organisation",
        "B": "Curiosité intellectuelle",
        "C": "Logique",
        "D": "Vision long terme"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Créer quelque chose de stable",
        "B": "Comprendre un système caché",
        "C": "Résoudre un problème",
        "D": "Gérer des ressources"
      }
    },
    {
      "q": "Tu te sens frustré quand :",
      "options": {
        "A": "Rien n’est structuré",
        "B": "Rien n’est expliqué",
        "C": "Rien n’est logique",
        "D": "Rien n’évolue"
      }
    },
    {
      "q": "Quelle est la meilleure approche contre un problème ?",
      "options": {
        "A": "Construire",
        "B": "Comprendre",
        "C": "Tester",
        "D": "Anticiper"
      }
    },
    {
      "q": "Que préfères-tu entre ces propositions ?",
      "options": {
        "A": "Organiser",
        "B": "Explorer intellectuellement",
        "C": "Analyser",
        "D": "Planifier"
      }
    },
    {
      "q": "Quel métier t’attire le plus ?",
      "options": {
        "A": "Architecte",
        "B": "Décrypteur",
        "C": "Résolveur",
        "D": "Gestionnaire"
      }
    }
  ],
  "competiteurs": [
    {
      "q": "En situation où ton équipe va potentiellement perdre :",
      "options": {
        "A": "Tu restes précis et concentré au maximum",
        "B": "Tu coordonnes le mouvement entre tes coéquipiers",
        "C": "Tu persistes même si c’est presque perdu",
        "D": "Tu joues avec les autres, l’union fait la force"
      }
    },
    {
      "q": "Ta priorité :",
      "options": {
        "A": "La précision",
        "B": "L’équipe",
        "C": "La progression",
        "D": "Le fun compétitif"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Performer individuellement",
        "B": "Gérer une équipe",
        "C": "T’améliorer constamment",
        "D": "Jouer avec des personnes de confiance"
      }
    },
    {
      "q": "Tu penses gagner grâce à :",
      "options": {
        "A": "Ton skill",
        "B": "Ta communication",
        "C": "Ta mentalité",
        "D": "Ton énergie"
      }
    },
    {
      "q": "Ce qui te motive :",
      "options": {
        "A": "Être meilleur",
        "B": "Faire gagner l’équipe",
        "C": "Ne jamais abandonner",
        "D": "S’améliorer avec ses proches"
      }
    },
    {
      "q": "Ton style :",
      "options": {
        "A": "Précis",
        "B": "Stratégique",
        "C": "Déterminé",
        "D": "Communicatif"
      }
    },
    {
      "q": "Ta réaction face à une défaite :",
      "options": {
        "A": "Corriger tes erreurs",
        "B": "Réorganiser l’équipe",
        "C": "Relancer une partie immédiatement",
        "D": "Rire et recommencer"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Duel",
        "B": "Teamplay",
        "C": "Mode compétitif",
        "D": "Match entre amis"
      }
    },
    {
      "q": "Ton point fort, selon toi :",
      "options": {
        "A": "Tes réflexes",
        "B": "Ton leadership",
        "C": "Ta résilience",
        "D": "Ton côté relationnel"
      }
    },
    {
      "q": "Tu joues pour :",
      "options": {
        "A": "Gagner proprement",
        "B": "Gagner ensemble",
        "C": "Progresser",
        "D": "Partager et créer des moments"
      }
    }
  ],
  "explorateurs": [
    {
      "q": "Tu explores pour :",
      "options": {
        "A": "Trouver du sens",
        "B": "Découvrir l’inconnu",
        "C": "Profiter du moment",
        "D": "Apprendre"
      }
    },
    {
      "q": "Ton rythme dans un jeu :",
      "options": {
        "A": "Guidé par le scénario",
        "B": "Curieux",
        "C": "Prendre le temps sur chaque détail",
        "D": "Exigeant et tester les limites"
      }
    },
    {
      "q": "Ce qui t’attire :",
      "options": {
        "A": "L’histoire du monde",
        "B": "L’inconnu",
        "C": "L’ambiance",
        "D": "Le défi intérieur"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Comprendre le monde",
        "B": "Explorer sans limite",
        "C": "Vivre le moment",
        "D": "Te dépasser seul"
      }
    },
    {
      "q": "Tu avances en :",
      "options": {
        "A": "Donnant du sens",
        "B": "Découvrant",
        "C": "Observant",
        "D": "Apprenant"
      }
    },
    {
      "q": "Tu aimes :",
      "options": {
        "A": "Les quêtes profondes",
        "B": "Les territoires inconnus",
        "C": "Les paysages",
        "D": "Les épreuves"
      }
    },
    {
      "q": "Ton approche par rapport à un environnement :",
      "options": {
        "A": "Spirituelle",
        "B": "Curieuse",
        "C": "Détendue",
        "D": "Sensorielle"
      }
    },
    {
      "q": "Tu recherches :",
      "options": {
        "A": "Une histoire",
        "B": "Une découverte",
        "C": "Une sensation",
        "D": "Une progression"
      }
    },
    {
      "q": "Qu’est-ce qui te motive ?",
      "options": {
        "A": "Le sens",
        "B": "La nouveauté",
        "C": "Le plaisir",
        "D": "L’apprentissage"
      }
    },
    {
      "q": "Si tu devais choisir un rôle :",
      "options": {
        "A": "Voyageur",
        "B": "Pionnier",
        "C": "Vagabond",
        "D": "Chercheur"
      }
    }
  ],
  "createurs": [
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Créer une vie",
        "B": "Construire pour les autres",
        "C": "Raconter une histoire",
        "D": "Concevoir un système"
      }
    },
    {
      "q": "Ce qui te motive :",
      "options": {
        "A": "Imaginer",
        "B": "Partager",
        "C": "Émouvoir",
        "D": "Concevoir"
      }
    },
    {
      "q": "Tu prends du plaisir à :",
      "options": {
        "A": "Inventer",
        "B": "Construire",
        "C": "Écrire",
        "D": "Designer"
      }
    },
    {
      "q": "Ton point fort :",
      "options": {
        "A": "Créativité sociale",
        "B": "Construction",
        "C": "Narration",
        "D": "Design"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Contrôler un univers",
        "B": "Créer des niveaux",
        "C": "Créer des émotions",
        "D": "Créer des systèmes"
      }
    },
    {
      "q": "Tu aimes :",
      "options": {
        "A": "Les histoires",
        "B": "Les structures",
        "C": "Les émotions",
        "D": "Les mécaniques"
      }
    },
    {
      "q": "Tu crées pour :",
      "options": {
        "A": "Toi",
        "B": "Les autres",
        "C": "Transmettre",
        "D": "Innover"
      }
    },
    {
      "q": "Quel style préfères-tu ?",
      "options": {
        "A": "Narratif",
        "B": "Structuré",
        "C": "Émotionnel",
        "D": "Technique"
      }
    },
    {
      "q": "Tu veux :",
      "options": {
        "A": "Inventer",
        "B": "Partager",
        "C": "Ressentir",
        "D": "Concevoir"
      }
    },
    {
      "q": "Quel rôle t’attire le plus ?",
      "options": {
        "A": "Façonneur",
        "B": "Bâtisseur",
        "C": "Raconteur",
        "D": "Modeleur"
      }
    }
  ],
  "reliants": [
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Aider",
        "B": "Coopérer",
        "C": "Comprendre",
        "D": "Apaiser"
      }
    },
    {
      "q": "Ton rôle :",
      "options": {
        "A": "Soutien",
        "B": "Équipier",
        "C": "Analyse sociale",
        "D": "Calme"
      }
    },
    {
      "q": "Tu aimes :",
      "options": {
        "A": "Protéger",
        "B": "Collaborer",
        "C": "Observer",
        "D": "Harmoniser"
      }
    },
    {
      "q": "Ton point fort :",
      "options": {
        "A": "Bienveillance",
        "B": "Communication",
        "C": "Intuition sociale",
        "D": "Patience"
      }
    },
    {
      "q": "Tu agis pour :",
      "options": {
        "A": "Les autres",
        "B": "Le groupe",
        "C": "Comprendre",
        "D": "La paix"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Aider",
        "B": "Travailler ensemble",
        "C": "Analyser les gens",
        "D": "Créer un équilibre"
      }
    },
    {
      "q": "Tu préfères ressentir :",
      "options": {
        "A": "Empathie",
        "B": "Esprit d’équipe",
        "C": "Intuition",
        "D": "Sérénité"
      }
    },
    {
      "q": "Tu te sens plus utile quand :",
      "options": {
        "A": "Tu soutiens",
        "B": "Tu coordonnes",
        "C": "Tu comprends",
        "D": "Tu calmes"
      }
    },
    {
      "q": "Tu recherches :",
      "options": {
        "A": "Le bien",
        "B": "Le collectif",
        "C": "La vérité humaine",
        "D": "L’équilibre"
      }
    },
    {
      "q": "Quel rôle te correspond le mieux ?",
      "options": {
        "A": "Protecteur",
        "B": "Solidaire",
        "C": "Diplomate",
        "D": "Jardinier"
      }
    }
  ],
  "transcendants": [
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Explorer ton for intérieur",
        "B": "Comprendre le monde",
        "C": "Jouer avec les règles",
        "D": "Ressentir profondément"
      }
    },
    {
      "q": "Ce qui te motive :",
      "options": {
        "A": "Le sens",
        "B": "La réflexion",
        "C": "La liberté",
        "D": "L’émotion"
      }
    },
    {
      "q": "Tu avances par :",
      "options": {
        "A": "Introspection",
        "B": "Analyse",
        "C": "Rébellion",
        "D": "Sensibilité et passion"
      }
    },
    {
      "q": "Tu ressens :",
      "options": {
        "A": "Le vide comme un espace",
        "B": "Le monde comme une idée",
        "C": "Les règles comme des limites",
        "D": "Les émotions comme une force"
      }
    },
    {
      "q": "Tu préfères :",
      "options": {
        "A": "Le silence",
        "B": "La pensée",
        "C": "La liberté",
        "D": "L’émotion"
      }
    },
    {
      "q": "Ton approche :",
      "options": {
        "A": "Intérieure",
        "B": "Philosophique",
        "C": "Tester les limites",
        "D": "Empathique"
      }
    },
    {
      "q": "Tu recherches :",
      "options": {
        "A": "Toi-même",
        "B": "La vérité",
        "C": "La liberté",
        "D": "L’intensité"
      }
    },
    {
      "q": "Ton moteur :",
      "options": {
        "A": "Le sens",
        "B": "La compréhension",
        "C": "L’indépendance",
        "D": "Le ressenti"
      }
    },
    {
      "q": "Tu es attiré par :",
      "options": {
        "A": "L’introspection",
        "B": "La réflexion",
        "C": "La révolte",
        "D": "L’émotion"
      }
    },
    {
      "q": "Quel rôle te correspond le mieux ?",
      "options": {
        "A": "Itinérant",
        "B": "Poète",
        "C": "Rebelle",
        "D": "Résonnant"
      }
    }
  ]
};

const profiles = {
  "visionnaires": {
    "A": {
      "name": "Architecte",
      "game": "Minecraft",
      "text": "Tu construis, organises et transformes une idée en structure claire. Tu sais faire émerger une vision concrète à partir du chaos.",
      "skills": [
        "Organisation",
        "Planification",
        "Vision stratégique",
        "Créativité structurée",
        "Gestion de projet",
        "Autonomie"
      ]
    },
    "B": {
      "name": "Tisseur",
      "game": "Tunic",
      "text": "Tu cherches la logique cachée derrière les choses. Tu ne veux pas seulement réussir, tu veux comprendre profondément.",
      "skills": [
        "Curiosité intellectuelle",
        "Analyse approfondie",
        "Résolution de problèmes",
        "Observation",
        "Esprit critique",
        "Patience"
      ]
    },
    "C": {
      "name": "Ingénieur",
      "game": "Portal 2",
      "text": "Tu aimes décoder, tester et résoudre. Pour toi, un problème est une mécanique à apprivoiser.",
      "skills": [
        "Logique",
        "Adaptabilité",
        "Esprit analytique",
        "Réactivité intellectuelle",
        "Recherche de solutions",
        "Compréhension des systèmes"
      ]
    },
    "D": {
      "name": "Gestionnaire",
      "game": "Raft",
      "text": "Tu anticipes, priorises et gères les ressources avec méthode. Tu sais faire évoluer un système dans le temps.",
      "skills": [
        "Gestion des ressources",
        "Anticipation",
        "Prise de décision",
        "Organisation",
        "Priorisation",
        "Vision long terme"
      ]
    }
  },
  "competiteurs": {
    "A": {
      "name": "Tireur",
      "game": "CS:GO",
      "text": "Tu relies précision, concentration et sang-froid. Tu avances avec rigueur, même sous pression.",
      "skills": [
        "Gestion du stress",
        "Concentration",
        "Réactivité",
        "Discipline",
        "Précision",
        "Sang-froid"
      ]
    },
    "B": {
      "name": "Coordinateur",
      "game": "Valorant",
      "text": "Tu sais lire le rythme d’une équipe, transmettre les informations et coordonner l’action collective.",
      "skills": [
        "Communication",
        "Leadership",
        "Coordination d’équipe",
        "Prise d’initiative",
        "Gestion de crise",
        "Esprit stratégique"
      ]
    },
    "C": {
      "name": "Challenger",
      "game": "League of Legends",
      "text": "Tu progresses par l’effort, la remise en question et la persévérance. Chaque défaite devient une étape.",
      "skills": [
        "Persévérance",
        "Résilience",
        "Esprit de compétition",
        "Remise en question",
        "Motivation",
        "Dépassement de soi"
      ]
    },
    "D": {
      "name": "Compétiteur social",
      "game": "EA FC",
      "text": "Tu transformes la compétition en moment partagé. Tu aimes gagner, mais aussi créer de l’énergie avec les autres.",
      "skills": [
        "Esprit d’équipe",
        "Sociabilité",
        "Adaptation rapide",
        "Gestion émotionnelle",
        "Dynamisme",
        "Esprit compétitif sain"
      ]
    }
  },
  "explorateurs": {
    "A": {
      "name": "Voyageur",
      "game": "The Legend of Zelda: BOTW / TOTK",
      "text": "Tu explores pour trouver du sens. La liberté t’attire, mais tu as besoin qu’elle raconte quelque chose.",
      "skills": [
        "Curiosité",
        "Ouverture d’esprit",
        "Adaptabilité",
        "Autonomie",
        "Sens de l’observation",
        "Recherche de sens"
      ]
    },
    "B": {
      "name": "Pionnier",
      "game": "No Man’s Sky",
      "text": "Tu es attiré par l’inconnu, la nouveauté et les territoires non balisés. Découvrir compte plus que finir.",
      "skills": [
        "Innovation",
        "Exploration",
        "Prise d’initiative",
        "Créativité",
        "Flexibilité",
        "Goût de la découverte"
      ]
    },
    "C": {
      "name": "Vagabond",
      "game": "Red Dead Redemption 2",
      "text": "Tu avances à ton rythme, attentif aux détails et à l’ambiance. Pour toi, le voyage vaut autant que l’objectif.",
      "skills": [
        "Patience",
        "Observation",
        "Gestion du temps",
        "Calme",
        "Sensibilité environnementale",
        "Capacité d’adaptation"
      ]
    },
    "D": {
      "name": "Chercheur",
      "game": "Elden Ring",
      "text": "Tu apprends par l’échec et l’expérience. Tu sais te remettre en question pour progresser.",
      "skills": [
        "Résilience",
        "Apprentissage autonome",
        "Persévérance",
        "Analyse des erreurs",
        "Détermination",
        "Capacité d’amélioration continue"
      ]
    }
  },
  "createurs": {
    "A": {
      "name": "Façonneur",
      "game": "The Sims 4",
      "text": "Tu inventes des vies, des histoires et des réalités alternatives. Tu crées pour exprimer une vision personnelle.",
      "skills": [
        "Créativité",
        "Gestion humaine",
        "Imagination",
        "Organisation sociale",
        "Sens du détail",
        "Storytelling"
      ]
    },
    "B": {
      "name": "Bâtisseur",
      "game": "Super Mario Maker",
      "text": "Tu veux transformer tes idées en expériences concrètes pour les autres. Tu crées pour faire vivre quelque chose.",
      "skills": [
        "Innovation",
        "Conception d’expérience",
        "Créativité technique",
        "Transmission d’idées",
        "Structuration",
        "Adaptabilité"
      ]
    },
    "C": {
      "name": "Raconteur",
      "game": "Life is Strange",
      "text": "Tu donnes de l’importance aux émotions, aux choix et aux récits. Tu veux créer du sens par l’expérience.",
      "skills": [
        "Intelligence émotionnelle",
        "Communication",
        "Sens narratif",
        "Empathie",
        "Expression personnelle",
        "Écoute"
      ]
    },
    "D": {
      "name": "Modeleur",
      "game": "Dreams / Baldur’s Gate 3",
      "text": "Tu veux concevoir des mondes, des mécaniques et des expériences complètes. Tu es à la fois artiste, designer et scénariste.",
      "skills": [
        "Polyvalence",
        "Créativité avancée",
        "Conception artistique",
        "Innovation",
        "Autonomie",
        "Vision créative"
      ]
    }
  },
  "reliants": {
    "A": {
      "name": "Protecteur",
      "game": "Tomodachi Life",
      "text": "Tu prends soin des autres et cherches à rendre l’environnement plus stable, doux et bienveillant.",
      "skills": [
        "Bienveillance",
        "Empathie",
        "Sens des responsabilités",
        "Écoute active",
        "Soutien émotionnel",
        "Patience"
      ]
    },
    "B": {
      "name": "Solidaire",
      "game": "Overcooked 2",
      "text": "Tu t’épanouis quand le collectif fonctionne. Tu sais coopérer, communiquer et réagir ensemble.",
      "skills": [
        "Travail d’équipe",
        "Communication",
        "Coordination",
        "Gestion du stress collectif",
        "Coopération",
        "Réactivité"
      ]
    },
    "C": {
      "name": "Diplomate",
      "game": "Among Us",
      "text": "Tu sais lire les comportements, comprendre les tensions et utiliser ton intuition sociale pour avancer.",
      "skills": [
        "Analyse comportementale",
        "Communication persuasive",
        "Intelligence sociale",
        "Observation",
        "Négociation",
        "Lecture émotionnelle"
      ]
    },
    "D": {
      "name": "Jardinier",
      "game": "Stardew Valley",
      "text": "Tu valorises la patience, la régularité et l’équilibre. Tu fais grandir les choses doucement, mais sûrement.",
      "skills": [
        "Patience",
        "Régularité",
        "Gestion du temps",
        "Calme",
        "Persévérance",
        "Équilibre personnel"
      ]
    }
  },
  "transcendants": {
    "A": {
      "name": "Itinérant",
      "game": "Hollow Knight",
      "text": "Tu trouves du sens dans la solitude, la difficulté et le silence. Tu avances par introspection.",
      "skills": [
        "Introspection",
        "Autonomie",
        "Persévérance",
        "Résilience émotionnelle",
        "Réflexion profonde",
        "Calme intérieur"
      ]
    },
    "B": {
      "name": "Poète",
      "game": "Assassin’s Creed",
      "text": "Tu observes le monde avec recul, culture et sens symbolique. Tu cherches à comprendre l’humain à travers l’histoire.",
      "skills": [
        "Réflexion critique",
        "Culture générale",
        "Analyse",
        "Sens du symbole",
        "Vision philosophique",
        "Curiosité historique"
      ]
    },
    "C": {
      "name": "Rebelle",
      "game": "Grand Theft Auto",
      "text": "Tu testes les limites, questionnes les règles et préfères tracer ton propre chemin.",
      "skills": [
        "Prise d’initiative",
        "Audace",
        "Adaptabilité",
        "Pensée indépendante",
        "Réactivité",
        "Créativité hors cadre"
      ]
    },
    "D": {
      "name": "Résonnant",
      "game": "The Last of Us",
      "text": "Tu vis les histoires avec intensité. Tu cherches à comprendre les émotions humaines sans juger.",
      "skills": [
        "Empathie",
        "Intelligence émotionnelle",
        "Compréhension humaine",
        "Sensibilité",
        "Analyse relationnelle",
        "Capacité d’écoute"
      ]
    }
  }
};

let phase = "common";
let currentIndex = 0;
let selectedCategory = null;
let history = [];

let categoryScores = {
  visionnaires: 0,
  competiteurs: 0,
  explorateurs: 0,
  createurs: 0,
  reliants: 0,
  transcendants: 0
};

let profileScores = {
  A: 0,
  B: 0,
  C: 0,
  D: 0
};

function startTest() {
  document.getElementById("home").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  renderQuestion();
}

function getCurrentQuestions() {
  return phase === "common" ? commonQuestions : specificQuestions[selectedCategory];
}

function renderQuestion() {
  const questions = getCurrentQuestions();
  const question = questions[currentIndex];
  const totalQuestions = commonQuestions.length + 10;
  const displayedNumber = phase === "common" ? currentIndex + 1 : commonQuestions.length + currentIndex + 1;

  document.getElementById("phaseLabel").textContent = phase === "common" ? "Questions communes" : categoryLabels[selectedCategory];
  document.getElementById("counter").textContent = `${displayedNumber} / ${totalQuestions}`;
  document.getElementById("progressFill").style.width = `${((displayedNumber - 1) / totalQuestions) * 100}%`;
  document.getElementById("questionTitle").textContent = question.q;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  Object.entries(question.options).forEach(([key, value]) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = `${key}. ${value}`;
    button.onclick = () => answerQuestion(key);
    optionsContainer.appendChild(button);
  });
}

function answerQuestion(key) {
  history.push({
    phase,
    currentIndex,
    key,
    selectedCategory
  });

  if (phase === "common") {
    const category = categoryMap[key];
    categoryScores[category]++;
    currentIndex++;

    if (currentIndex >= commonQuestions.length) {
      selectedCategory = getWinner(categoryScores);
      phase = "specific";
      currentIndex = 0;
    }
  } else {
    profileScores[key]++;
    currentIndex++;

    if (currentIndex >= specificQuestions[selectedCategory].length) {
      showResult();
      return;
    }
  }

  renderQuestion();
}

function getWinner(scores) {
  return Object.keys(scores).reduce((best, current) => {
    return scores[current] > scores[best] ? current : best;
  });
}

function goBack() {
  if (history.length === 0) return;

  const last = history.pop();
  phase = last.phase;
  currentIndex = last.currentIndex;
  selectedCategory = last.selectedCategory;

  if (last.phase === "common") {
    categoryScores[categoryMap[last.key]]--;
  } else {
    profileScores[last.key]--;
  }

  renderQuestion();
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");

  const winningProfileKey = getWinner(profileScores);
  const profile = profiles[selectedCategory][winningProfileKey];

  const result = document.getElementById("result");
  result.classList.remove("hidden");

  result.innerHTML = `
    <div class="badge">${categoryLabels[selectedCategory]}</div>
    <h2 class="result-title">${profile.name}</h2>
    <div class="game-pill">Jeu associé : ${profile.game}</div>
    <p class="result-text">${profile.text}</p>

    <h3>Soft skills à valoriser sur ton CV</h3>
    <div class="skills">
      ${profile.skills.map(skill => `<span class="skill">${skill}</span>`).join("")}
    </div>

    <div class="cv-box">
      <strong>Phrase possible en entretien :</strong><br>
      Ce profil montre ma capacité à mobiliser des compétences comme
      ${profile.skills.slice(0, 3).join(", ").toLowerCase()} dans une situation concrète.
      Il reflète ma manière naturelle d’aborder un projet, de résoudre des problèmes et de travailler avec les autres.
    </div>

    <div class="actions">
      <button class="secondary-btn" onclick="copyResult()">Copier le résultat</button>
      <button class="secondary-btn" onclick="restart()">Refaire le test</button>
    </div>
  `;
}

function copyResult() {
  const winningProfileKey = getWinner(profileScores);
  const profile = profiles[selectedCategory][winningProfileKey];

  const text = `Profil : ${profile.name}\nCatégorie : ${categoryLabels[selectedCategory]}\nJeu associé : ${profile.game}\nSoft skills : ${profile.skills.join(", ")}`;

  navigator.clipboard.writeText(text);
  alert("Résultat copié !");
}

function restart() {
  phase = "common";
  currentIndex = 0;
  selectedCategory = null;
  history = [];

  categoryScores = {
    visionnaires: 0,
    competiteurs: 0,
    explorateurs: 0,
    createurs: 0,
    reliants: 0,
    transcendants: 0
  };

  profileScores = {
    A: 0,
    B: 0,
    C: 0,
    D: 0
  };

  document.getElementById("result").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
}
