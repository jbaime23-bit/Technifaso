import { TRADE_CATEGORIES } from "./types";

export interface ConseilMetier {
  slug: string;
  trade: string;
  category: string;
  readTime: string;
  summary: string;
  urgences: string[];
  erreursAEviter: string[];
  entretienPrevention: string[];
  materielConseille: string[];
}

export function slugifyTrade(trade: string): string {
  return trade
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SPECIFIC_GUIDES: Record<string, Omit<ConseilMetier, "slug" | "trade" | "category">> = {
  "Électricien bâtiment": {
    readTime: "4 min",
    summary: "Sécuriser son installation domestique face aux variations de tension, aux courts-circuits et à la chaleur au Burkina Faso.",
    urgences: [
      "En cas d'odeur de brûlé, d'étincelles ou de fumée au tableau, coupez immédiatement le disjoncteur général.",
      "Si un appareil électrique donne une légère décharge au toucher, débranchez-le sans toucher sa carcasse métallique.",
      "Ne réarmez jamais plus de deux fois un disjoncteur qui saute immédiatement : cela signale un court-circuit franc.",
    ],
    erreursAEviter: [
      "Remplacer un fusible ou un disjoncteur par un fil de cuivre ou un modèle de calibre supérieur.",
      "Laisser des dominos ou des épissures à l'air libre sans boîte de dérivation étanche.",
      "Brancher plusieurs appareils énergivores (climatiseur, congélateur, fer à repasser) sur une même multiprise.",
    ],
    entretienPrevention: [
      "Faites vérifier la prise de terre tous les 2 ans, surtout en saison sèche où la résistivité du sol augmente.",
      "Installez un parafoudre et un régulateur de tension pour protéger vos équipements sensibles.",
      "Faites resserrer les bornes du tableau électrique une fois par an pour éviter les échauffements.",
    ],
    materielConseille: [
      "Disjoncteur différentiel 30 mA haute sensibilité",
      "Câbles cuivre normalisés (1,5 mm² éclairage, 2,5 mm² prises, 6 mm² climatisation)",
      "Régulateur de tension automatique pour appareils électroménagers",
    ],
  },
  "Électricien industriel": {
    readTime: "5 min",
    summary: "Bonnes pratiques de maintenance préventive, équilibrage des phases et sécurité des armoires électriques en atelier et usine.",
    urgences: [
      "Consignez l'armoire électrique (cadenassage) et vérifiez l'absence de tension (VAT) avant toute ouverture.",
      "En cas de perte d'une phase sur un moteur triphasé, coupez l'alimentation pour éviter le grillage des enroulements.",
      "Isolez immédiatement tout câble d'alimentation endommagé par un engin ou la chaleur.",
    ],
    erreursAEviter: [
      "Shunter un relais thermique qui déclenche de façon répétée sans mesurer l'intensité absorbée.",
      "Laisser les portes d'armoires électriques ouvertes dans un environnement poussiéreux.",
      "Intervenir sous tension sans équipements de protection individuelle (gants isolants, écran facial).",
    ],
    entretienPrevention: [
      "Dépoussiérez régulièrement les armoires et ventilateurs de refroidissement à l'air sec.",
      "Contrôlez l'équilibrage des trois phases et l'état des contacteurs de puissance.",
      "Vérifiez le serrage des jeux de barres et la température des câbles par thermographie.",
    ],
    materielConseille: [
      "Relais de contrôle de phase et de sous-tension",
      "Multimètre numérique et pince ampèremétrique TRMS",
      "Équipements de protection individuelle (EPI) normés",
    ],
  },
  "Installateur solaire / Photovoltaïque": {
    readTime: "4 min",
    summary: "Optimiser le rendement de vos panneaux solaires face à la poussière de l'harmattan et prolonger la durée de vie des batteries.",
    urgences: [
      "En cas de surchauffe ou d'odeur acide au niveau du parc batteries, coupez le sectionneur DC et aérez le local.",
      "Si l'onduleur affiche un code défaut surcharge, délestez les appareils non prioritaires avant de redémarrer.",
      "Ne débranchez jamais un connecteur solaire MC4 en pleine journée sous charge.",
    ],
    erreursAEviter: [
      "Mélanger des batteries neuves et anciennes ou de capacités différentes sur le même parc.",
      "Décharger profondément les batteries plomb/gel en dessous de 50 % de leur capacité.",
      "Installer l'onduleur et les batteries dans un local fermé, humide ou exposé directement au soleil.",
    ],
    entretienPrevention: [
      "Nettoyez les panneaux à l'eau claire tôt le matin (jamais en pleine chaleur) toutes les 2 à 3 semaines pendant l'harmattan.",
      "Vérifiez l'absence d'ombrage (arbres, antennes) sur les modules entre 9h et 16h.",
      "Contrôlez le serrage des cosses de batteries et l'absence de sulfatation.",
    ],
    materielConseille: [
      "Régulateur de charge MPPT (bien plus performant que PWM)",
      "Parafoudres DC et AC dédiés au photovoltaïque",
      "Batteries Lithium LiFePO4 ou Gel à décharge profonde",
    ],
  },
  "Plombier sanitaire": {
    readTime: "4 min",
    summary: "Gérer une fuite d'eau urgente, entretenir ses canalisations et éviter les problèmes de pression.",
    urgences: [
      "Fermez immédiatement la vanne d'arrêt générale située près du compteur ONEA ou du suppresseur.",
      "Ouvrez un robinet en point bas pour vider la pression restante dans les tuyaux.",
      "Coupez l'alimentation électrique du chauffe-eau ou du surpresseur s'il tourne à sec.",
    ],
    erreursAEviter: [
      "Utiliser des produits chimiques déboucheurs ultra-corrosifs qui déforment les tuyaux PVC.",
      "Serrer excessivement les raccords filetés en plastique ou laiton au risque de les fissurer.",
      "Jeter des lingettes, huiles de friture ou restes alimentaires dans les éviers et WC.",
    ],
    entretienPrevention: [
      "Manœuvrez vos vannes d'arrêt tous les 3 mois pour éviter qu'elles ne se bloquent avec le calcaire.",
      "Nettoyez les mousseurs de robinets et filtres d'arrivée d'eau régulièrement.",
      "Vérifiez l'étanchéité de la chasse d'eau (une fuite discrète peut doubler la facture d'eau).",
    ],
    materielConseille: [
      "Téflon haute densité et filasse avec pâte à joint",
      "Tuyaux PPR ou PVC pression de qualité certifiée",
      "Clapet anti-retour et réducteur de pression si nécessaire",
    ],
  },
  "Technicien froid et climatisation": {
    readTime: "4 min",
    summary: "Garder un climatiseur performant et économique malgré les fortes températures au Burkina Faso.",
    urgences: [
      "Si de l'eau coule à l'intérieur de la pièce, éteignez le split pour éviter un court-circuit sur la carte électronique.",
      "Si le climatiseur souffle de l'air chaud ou givre sur les tuyaux, arrêtez-le pour protéger le compresseur.",
      "En cas de bruit métallique anormal dans l'unité extérieure, coupez le disjoncteur dédié.",
    ],
    erreursAEviter: [
      "Régler la télécommande à 16 °C en permanence : cela fait tourner le compresseur sans arrêt et augmente la facture SONABEL.",
      "Recharger du gaz réfrigérant sans rechercher et réparer la fuite au préalable.",
      "Laver les filtres à l'eau bouillante ou les remettre en place encore mouillés.",
    ],
    entretienPrevention: [
      "Nettoyez les filtres de l'unité intérieure toutes les 2 à 3 semaines à l'eau tiède savonneuse.",
      "Faites réaliser un nettoyage complet haute pression (échangeurs et bac à condensats) tous les 6 mois.",
      "Dégagez l'espace autour de l'unité extérieure pour favoriser la dissipation de chaleur.",
    ],
    materielConseille: [
      "Climatiseur Inverter adapté au volume de la pièce (9000, 12000 ou 18000 BTU)",
      "Support mural anti-vibrations pour l'unité extérieure",
      "Disjoncteur courbe D ou C dédié au tableau électrique",
    ],
  },
};

function buildDefaultGuide(trade: string): Omit<ConseilMetier, "slug" | "trade" | "category"> {
  return {
    readTime: "3 min",
    summary: `Conseils essentiels de préparation, sécurité et entretien pour vos travaux et dépannages avec un ${trade.toLowerCase()} au Burkina Faso.`,
    urgences: [
      `Mettez la zone en sécurité et éloignez les enfants avant toute manipulation liée à l'activité de ${trade.toLowerCase()}.`,
      "Prenez des photos claires du problème ou de la pièce défectueuse pour faciliter le diagnostic à distance.",
      "Coupez l'alimentation (eau, électricité ou carburant) si l'équipement présente un risque immédiat.",
    ],
    erreursAEviter: [
      "Tenter un bricolage provisoire avec des matériaux inadaptés qui risquent d'aggraver la panne.",
      "Accepter une intervention importante sans demander un devis clair détaillant la main-d'œuvre et les pièces.",
      "Négliger les équipements de protection (gants, lunettes, chaussures fermées) lors de la préparation du chantier.",
    ],
    entretienPrevention: [
      "Planifiez un contrôle préventif régulier plutôt que d'attendre la panne complète en urgence.",
      "Protégez vos installations contre la poussière de l'harmattan, l'humidité et les fortes chaleurs.",
      "Conservez les références des pièces remplacées et les coordonnées de votre professionnel TechniFaso.",
    ],
    materielConseille: [
      "Pièces et matériaux certifiés adaptés aux normes et au climat local",
      "Outillage professionnel calibré pour un travail propre et durable",
      "Équipements de protection individuelle (EPI) sur chantier",
    ],
  };
}

export const ALL_CONSEILS: ConseilMetier[] = TRADE_CATEGORIES.flatMap((group) =>
  group.trades.map((trade) => {
    const content = SPECIFIC_GUIDES[trade] ?? buildDefaultGuide(trade);
    return {
      slug: slugifyTrade(trade),
      trade,
      category: group.category,
      ...content,
    };
  })
);

export function getConseilBySlug(slug: string): ConseilMetier | undefined {
  return ALL_CONSEILS.find((item) => item.slug === slug);
}
