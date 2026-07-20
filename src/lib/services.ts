export type ServiceSection = {
  id: string;
  title: string;
  intro: string;
  items: string[];
  highlights?: string[];
  clients: string;
  note?: string;
};

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: "electricite",
    title: "Électricité générale",
    intro:
      "Spécialiste des travaux d'électricité générale à Lyon et dans le Rhône, Le Lion Alpha Réseau BTP intervient sur des installations neuves comme sur des rénovations électriques, totales ou partielles. Au service des particuliers, des professionnels et des entreprises du BTP, nous prenons en charge l'ensemble de vos travaux d'installation, de mise aux normes et d'entretien de vos systèmes électriques — en conformité rigoureuse avec la norme NF C 15-100.",
    items: [
      "Installations neuves et constructions",
      "Rénovation électrique partielle ou totale",
      "Mise aux normes et mise en conformité (NF C 15-100)",
      "Diagnostic et schéma électrique (tableau principal, tableau secondaire)",
      "Câblage d'armoires électriques — courant fort et courant faible",
      "Modification de câbles et fils, protections, interrupteurs et prises",
      "Entretien préventif et correctif d'équipements électriques",
      "Dépannage électrique : circuits défectueux, prises, éclairage, tableaux",
      "Intervention rapide en cas de panne ou d'urgence électrique",
      "Électricité industrielle, tertiaire et résidentielle",
      "Installation, entretien et dépannage de ventilation (VMC)",
      "Étude aéraulique — solutions simple flux ou double flux",
    ],
    highlights: [
      "De l'étude à la conception jusqu'à l'installation des équipements",
      "Solutions durables limitant les risques de récidive après dépannage",
      "Devis gratuit sur demande",
    ],
    clients:
      "Particuliers, professionnels du bâtiment, industriels, commerces et collectivités.",
  },
  {
    id: "telecom",
    title: "Télécom & réseaux",
    intro:
      "Face à l'utilisation croissante d'équipements automatisés et informatiques, LAR mobilise ses électriciens pour concevoir, installer et maintenir des réseaux de courant faible et des infrastructures de télécommunication fiables sur Lyon et sa périphérie.",
    items: [
      "Pose de fibre optique (D1, D2, D3)",
      "Installation de réseaux de courant faible",
      "Antennes relais et équipements radio GSM",
      "Vente et installation d'antennes TV",
      "Réseaux informatiques et infrastructures de communication",
      "Domotique et téléphonie",
      "Conception, installation et maintenance de systèmes connectés",
      "Étude et dimensionnement selon vos contraintes techniques et budgétaires",
    ],
    highlights: [
      "Connectivité robuste, sécurité accrue et automatisation intelligente",
      "Service objectif, transparent et fluide",
      "Accompagnement de l'étude à la mise en service",
    ],
    clients:
      "Collectivités, opérateurs télécoms, entreprises, copropriétés et particuliers.",
  },
  {
    id: "securite",
    title: "Sécurité & domotique",
    intro:
      "Experte en installation domotique, LAR vous assure une maison connectée et intelligente permettant la gestion à distance de vos ouvertures et équipements électriques. Notre objectif : optimiser le confort, la sécurité et la gestion énergétique de votre habitat ou de vos locaux professionnels.",
    items: [
      "Maison connectée et habitat intelligent",
      "Installation de systèmes d'alarme et caméras de surveillance",
      "Interphonie et visiophonie",
      "Capteurs intelligents, thermostats connectés et éclairage automatisé",
      "Serrures électroniques et contrôle d'accès",
      "Gestion à distance du chauffage, de l'éclairage et de la sécurité",
      "Objets connectés et automatisation du bâtiment",
      "Ventilation (VMC) — installation, entretien et dépannage",
    ],
    highlights: [
      "Installation personnalisée et adaptée à vos besoins spécifiques",
      "Interface conviviale pour une gestion simplifiée au quotidien",
      "Expertise pointue sur les technologies domotiques émergentes",
    ],
    clients:
      "Particuliers, copropriétés, commerces, entreprises et professionnels du BTP.",
  },
  {
    id: "bornes-recharge",
    title: "Bornes de recharge",
    intro:
      "Le déploiement de bornes de recharge se révèle essentiel pour favoriser l'expansion de la mobilité électrique. Le Lion Alpha Réseau BTP se positionne comme un partenaire impliqué dans vos déplacements écologiques sur Lyon et sa périphérie, couvrant l'ensemble des étapes — de l'étude de faisabilité à l'installation de vos bornes de recharge pour véhicules électriques. Nous mettons un point d'honneur à assurer aux particuliers et aux professionnels des prestations sur mesure.",
    items: [
      "Étude de faisabilité complète du projet",
      "Installation de tous types de bornes de recharge pour véhicules électriques",
      "Solutions pour particuliers à domicile et professionnels (parkings, flottes, tertiaire)",
      "Étude biocompatible : compatibilité environnementale et sanitaire des solutions",
      "Évaluation précise des contraintes techniques, logistiques et budgétaires",
      "Planification optimale et mise en œuvre efficace sur chantier",
      "Installation soigneuse conforme à toutes les normes en vigueur",
      "Recharge efficace et sécurisée pour une mobilité électrique durable",
      "Service Après-Vente (SAV) et suivi régulier des installations",
      "Devis gratuit — anticipation transparente des coûts",
    ],
    highlights: [
      "Qualifications requises pour l'installation de bornes de recharge électrique",
      "Engagement envers la durabilité et la satisfaction client",
      "Partenaire de confiance pour la transition vers la mobilité électrique",
    ],
    clients:
      "Particuliers, syndics de copropriété, entreprises, collectivités et professionnels de l'immobilier.",
  },
  {
    id: "energies",
    title: "Solutions durables & biocompatibles",
    intro:
      "LAR intervient en neuf comme en rénovation pour vous apporter des solutions innovantes visant à réduire, voire éliminer, les champs électromagnétiques, tout en améliorant le confort et l'efficacité énergétique de vos espaces. Nous créons des environnements fonctionnels, sécurisés et intelligents.",
    items: [
      "Électricité biocompatible — réduction des champs électromagnétiques",
      "Systèmes de chauffage biocompatibles",
      "Mise en lumière intérieure et extérieure (de l'étude à l'installation)",
      "Éclairage artistique et solutions personnalisées en harmonie avec votre environnement",
      "Maison connectée et efficacité énergétique du bâtiment",
      "Conseil pour des espaces fonctionnels et économes en énergie",
    ],
    highlights: [
      "Approche globale du bien-être et de l'impact environnemental",
      "Solutions sur mesure en neuf et en rénovation",
      "Passion pour l'innovation au service de vos projets",
    ],
    clients: "Particuliers soucieux de moderniser leur habitat et professionnels.",
  },
];
