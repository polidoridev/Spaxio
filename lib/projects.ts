/**
 * Client websites shown in the "Work" section of the homepage.
 * Add one entry per site. `image` is optional: put a screenshot in /public/work/
 * and reference it as "/work/your-file.jpg". Without an image, the card shows the domain.
 */
export type Project = {
  name: string;
  url: string;
  category: { en: string; fr: string };
  description: { en: string; fr: string };
  image?: string;
};

export const projects: Project[] = [
  {
    name: "Ciavaglia Timepieces",
    url: "https://ciavagliatimepieces.ca",
    category: { en: "Watches · E-commerce", fr: "Montres · Commerce en ligne" },
    description: {
      en: "A bilingual online store for custom watches made in Montreal. Customers can design their own watch with live pricing, check out securely, and track their order.",
      fr: "Une boutique en ligne bilingue pour des montres sur mesure fabriquées à Montréal. Les clients peuvent concevoir leur montre avec un prix en direct, payer en toute sécurité et suivre leur commande.",
    },
    image: "/work/ciavagliatimepieces.jpg",
  },
  {
    name: "Groupe Mengistie",
    url: "https://groupemengistie.com",
    category: { en: "Epoxy flooring · Montreal", fr: "Planchers époxy · Montréal" },
    description: {
      en: "A bilingual site for an epoxy flooring company. Visitors preview finishes and colours on a 3D room, browse past jobs, and request a quote.",
      fr: "Un site bilingue pour une entreprise de planchers époxy. Les visiteurs essaient les finis et les couleurs dans une pièce en 3D, voient les projets réalisés et demandent une soumission.",
    },
    image: "/work/groupemengistie.jpg",
  },
  {
    name: "OLV007",
    url: "https://olv007.com",
    category: { en: "Food and beverage", fr: "Alimentation et boissons" },
    description: {
      en: "A bilingual brand site for a premium olive brine made for dirty martinis. It sends buyers to Amazon and local stores, lists bars that serve it, and collects wholesale requests.",
      fr: "Un site de marque bilingue pour une saumure d’olive haut de gamme pour le dirty martini. Il dirige les acheteurs vers Amazon et les détaillants, présente les bars qui la servent et reçoit les demandes de vente en gros.",
    },
    image: "/work/olv007.jpg",
  },
  {
    name: "Chatzidis",
    url: "https://chatzidisglobal.com",
    category: { en: "Greek olive oil", fr: "Huile d’olive grecque" },
    description: {
      en: "A brand and product site for a Greek extra virgin olive oil. It presents the collection, quality certifications, and kitchen tips, and turns visitors into order and wholesale inquiries.",
      fr: "Un site de marque et de produits pour une huile d’olive extra vierge grecque. Il présente la collection, les certifications de qualité et des conseils en cuisine, et transforme les visiteurs en demandes de commande et de vente en gros.",
    },
    image: "/work/chatzidisglobal.jpg",
  },
  {
    name: "Rent With Lena",
    url: "https://rentwithlena.com",
    category: { en: "Real estate · Miami", fr: "Immobilier · Miami" },
    description: {
      en: "A single-property site for a furnished pool home in Miami. A video tour, photo gallery, and floor plan lead to an in-person or video tour request.",
      fr: "Un site dédié à une maison meublée avec piscine à Miami. Une visite vidéo, une galerie photo et un plan d’étage mènent à une demande de visite en personne ou par vidéo.",
    },
    image: "/work/rentwithlena.jpg",
  },
  {
    name: "Sfilare",
    url: "https://sfilare.vercel.app",
    category: { en: "Concept · Fashion", fr: "Concept · Mode" },
    description: {
      en: "A concept site for an invented fashion house whose clothes are each made from one thread. A red thread winds into a finished coat as you scroll, leading to the full collection.",
      fr: "Un site concept pour une maison de mode fictive dont chaque vêtement est fait d’un seul fil. Un fil rouge se transforme en manteau au défilement, puis mène à la collection complète.",
    },
    image: "/work/sfilare.jpg",
  },
  {
    name: "Polidori Luxury",
    url: "https://polidori-luxury.vercel.app",
    category: { en: "Concept · Luxury lifestyle", fr: "Concept · Art de vivre de luxe" },
    description: {
      en: "A concept site for the luxury market. Scrolling moves the camera through one continuous shot, from a gold watch to supercars, a seaside house, and a yacht.",
      fr: "Un site concept pour le marché du luxe. Le défilement déplace la caméra dans un seul plan continu, d’une montre en or à des voitures d’exception, une maison en bord de mer et un yacht.",
    },
    image: "/work/polidori-luxury.jpg",
  },
];
