export const BRAND = {
  rougeLion: "#DA1B1B",
  bleuMarine: "#0B3160",
  blanc: "#FFFFFF",
  charbon: "#1A1A1A",
  grisMoyen: "#8B93A1",
  grisClair: "#F2F3F5",
} as const;

export const SITE = {
  name: "Le Lion Alpha Réseau BTP",
  shortName: "LAR",
  tagline: "Électricité générale · Télécoms & réseaux · Sécurité",
  location: "Saint-Priest (69) — Lyon et périphérie",
  phone: "07 59 64 12 41",
  phoneSecondary: "07 58 48 98 57",
  phoneHref: "+33759641241",
  email: "Jeandiallo2020@outlook.fr",
  emailPro: "team@lar.net",
  siret: "[À compléter : SIRET]",
  address: "1 rue Roger Violi, 69001 Lyon",
  headquarters: "Saint-Priest (69)",
  hours: "Du lundi au vendredi : 8 h à 18 h",
  hoursClosed: "Samedi-dimanche : fermé",
} as const;

export const COMPANY = {
  founding:
    "Créée par une équipe expérimentée, Le Lion Alpha Réseau BTP est une entreprise basée à Saint-Priest, spécialisée en électricité générale, télécoms et courants faibles.",
  experience:
    "Forte de plus de 10 ans d'expérience dans le secteur, l'entreprise intervient sur Lyon et sa périphérie, aussi bien en neuf qu'en rénovation.",
  expertise:
    "Notre savoir-faire couvre un large éventail de prestations : installation électrique, pose de fibre optique (D1, D2, D3), équipements radio GSM, ventilation (VMC) et systèmes d'interphonie et visiophonie.",
  mission:
    "Notre mission : réaliser des installations électriques fiables, mais aussi créer des espaces fonctionnels, sécurisés et intelligents qui répondent aux besoins de nos clients, tout en contribuant au bien-être et à l'efficacité énergétique de leurs environnements.",
  clients:
    "À l'écoute de vos besoins, Le Lion Alpha Réseau BTP s'impose comme un partenaire de confiance pour les professionnels du bâtiment, les collectivités et les particuliers en quête de solutions fiables, sécurisées et durables.",
} as const;

export const IMAGES = {
  logoHorizontal: "/logo-horizontal.png",
  logoVertical: "/logo-vertical.png",
  hero: "/images/hero.jpg",
  about: "/images/about-equipe.jpg",
  realisations: [
    { src: "/images/realisation-1.jpg", title: "Chantier électrique", category: "Électricité" },
    { src: "/images/realisation-2.jpg", title: "Installation réseau", category: "Télécom" },
    { src: "/images/realisation-3.jpg", title: "Travaux sur site", category: "Électricité" },
    { src: "/images/realisation-4.jpg", title: "Intervention technique", category: "Industrie" },
    { src: "/images/realisation-5.jpg", title: "Câblage et raccordement", category: "Électricité" },
    { src: "/images/realisation-6.jpg", title: "Pose et mise en service", category: "Télécom" },
  ],
  services: {
    /** Photos réelles LAR */
    telecom: "/images/service-telecom.jpg",
    /** Illustrations Unsplash — à remplacer par photos chantier client si disponibles */
    electricite:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
    securite:
      "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
    bornes: "/images/service-bornes.jpg",
    energies:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
  },
} as const;

export const NAV_LINKS = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Services", href: "/#services" },
  { label: "Réalisations", href: "/#realisations" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Zone d'intervention", href: "/#zone" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SERVICE_POLES = [
  {
    id: "electricite",
    title: "Électricité générale",
    description:
      "Neuf, rénovation, dépannage, courants fort et faible, VMC et mise en conformité NF C 15-100.",
    icon: "Zap",
    image: IMAGES.services.electricite,
  },
  {
    id: "telecom",
    title: "Télécom & réseaux",
    description:
      "Fibre optique (D1, D2, D3), courant faible, antennes GSM, réseaux et téléphonie.",
    icon: "Wifi",
    image: IMAGES.services.telecom,
  },
  {
    id: "securite",
    title: "Sécurité & domotique",
    description:
      "Maison connectée, alarmes, vidéosurveillance, interphonie, visiophonie et VMC.",
    icon: "Shield",
    image: IMAGES.services.securite,
  },
  {
    id: "bornes-recharge",
    title: "Bornes de recharge",
    description:
      "Étude de faisabilité, installation IRVE, approche biocompatible et SAV — devis gratuit.",
    icon: "Car",
    image: IMAGES.services.bornes,
  },
  {
    id: "energies",
    title: "Solutions durables",
    description:
      "Électricité biocompatible, mise en lumière, chauffage biocompatible et efficacité énergétique.",
    icon: "Sun",
    image: IMAGES.services.energies,
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Plus de 10 ans d'expérience",
    text: "Une équipe expérimentée au service des particuliers, des professionnels du bâtiment et des collectivités sur Lyon et sa périphérie.",
  },
  {
    title: "Électricien certifié et qualifié",
    text: "Interventions complètes de l'étude à la conception et à l'installation — installation, maintenance et dépannage électrique.",
  },
  {
    title: "Devis gratuit & SAV",
    text: "Anticipation transparente des coûts et suivi après installation, notamment pour les bornes de recharge et les systèmes durables.",
  },
  {
    title: "Normes & sécurité",
    text: "Travaux exécutés avec précision, en conformité avec les normes en vigueur (notamment NF C 15-100), pour des installations fiables et sécurisées.",
  },
] as const;

export const INTERVENTION_ZONES = [
  "Lyon",
  "Saint-Priest",
  "Vénissieux",
  "Bron",
  "Villeurbanne",
  "Caluire-et-Cuire",
  "Décines-Charpieu",
  "Meyzieu",
  "Oullins",
  "Écully",
] as const;

export const NEED_TYPES = [
  "Électricité générale",
  "Rénovation / mise aux normes",
  "Dépannage électrique urgent",
  "Télécom & réseaux / courant faible",
  "Sécurité & domotique",
  "Borne de recharge véhicule électrique",
  "Électricité biocompatible",
  "Mise en lumière",
  "Autre",
] as const;
