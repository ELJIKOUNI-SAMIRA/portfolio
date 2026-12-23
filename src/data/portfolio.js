import {
  Braces,
  Calculator,
  CodeXml,
  CreditCard,
  FileText,
  GraduationCap,
  Laptop,
  Palette,
  Store,
  Users,
} from "lucide-react";
import travelShot from "../assets/projects/travel.jpg";
import parfumsShot from "../assets/projects/parfums.jpg";
import mobShot from "../assets/projects/mob.jpg";
import collierShot from "../assets/projects/collier.jpg";
import ecommerceShot from "../assets/projects/ecommerce.jpg";
import jikoShot from "../assets/projects/go-with-jiko.jpg";

/**
 * All the content of the portfolio lives here.
 * Change a text, add a project or a skill in this file and the page updates.
 */

export const profile = {
  firstName: "Samira",
  fullName: "Samira Eljikouni",
  logo: "SAMIRA",
  role: "Développeuse Web",
  status: "Disponible pour des opportunités",
  city: "Casablanca, Maroc",
  tagline: "Creative mind & coding",
  intro:
    "Actuellement développeuse Web en formation, passionnée par la création de sites web modernes, créatifs et interactifs.",
  aboutTitle: "Créer des expériences digitales avec passion.",
  about: [
    "Je suis Samira Eljikouni, étudiante en développement Web. Passionnée par les nouvelles technologies, j'aime créer des interfaces modernes, élégantes et faciles à utiliser.",
    "J'ai également une expérience en tant que caissière chez Marjane Market. Cette expérience m'a permis de développer mes compétences en communication, organisation et service clientèle.",
  ],
  values: ["Créativité", "Passion", "Code"],
  details: [
    { label: "Nom", value: "Samira Eljikouni" },
    { label: "Ville", value: "Casablanca, Maroc" },
    { label: "Spécialité", value: "Développement Web" },
    { label: "Statut", value: "En formation" },
  ],
  email: "jikouni98samira@gmail.com",
  /** WhatsApp number, international format. */
  whatsapp: "+212 619-109227",
  /** Path or URL of a portrait photo. Leave null to show the animated code card. */
  photo: null,
};

/** Link that opens a WhatsApp chat with the number above. */
export const whatsappHref = `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`;

/** Only links with a real address are shown. */
export const socials = [
  { kind: "github", label: "GitHub", href: "https://github.com/ELJIKOUNI-SAMIRA" },
  { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/samirajiko/" },
  { kind: "whatsapp", label: "WhatsApp", href: whatsappHref },
];

export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "formation", label: "Formation" },
  { id: "competences", label: "Compétences" },
  { id: "experience", label: "Expérience" },
  { id: "projets", label: "Projets" },
];

export const education = [
  {
    period: "2017",
    title: "Baccalauréat Sciences de la Vie et de la Terre",
    description: "Lycée Moulay Ismail — Casablanca",
    icon: GraduationCap,
  },
  {
    period: "Formation professionnelle",
    title: "Employée polyvalente en grande surface",
    description:
      "Gestion de grande surface, mise en rayon, service client et techniques de caisse.",
    icon: Store,
  },
  {
    period: "Formation professionnelle",
    title: "Attestation en comptabilité",
    description: "Bases de comptabilité, facturation, gestion et logiciels Sage & Elbaraka.",
    icon: Calculator,
  },
  {
    period: "Actuellement",
    title: "Formation en développement Web",
    description: "HTML, CSS, JavaScript et création de projets web.",
    icon: Laptop,
  },
];

export const skills = [
  { name: "HTML5", description: "Structure des pages web", level: 90, icon: CodeXml },
  { name: "CSS3", description: "Design et responsive design", level: 80, icon: Palette },
  { name: "JavaScript", description: "Interactions et animations", level: 60, icon: Braces },
  { name: "Service clientèle", description: "Communication et accueil", level: 90, icon: Users },
  {
    name: "Gestion de caisse",
    description: "Encaissement et transactions",
    level: 90,
    icon: CreditCard,
  },
  { name: "Comptabilité", description: "Gestion et facturation", level: 70, icon: Calculator },
];

export const experiences = [
  {
    kind: "Expérience professionnelle",
    title: "Caissière — Marjane Market",
    place: "2 Mars & Aïn Sebaâ, Casablanca",
    description:
      "Gestion de caisse, accueil des clients, encaissement rapide, maîtrise des logiciels de caisse et service à la clientèle.",
    icon: CreditCard,
  },
  {
    kind: "Stage professionnel",
    title: "Stage en comptabilité générale",
    place: "4 Gestion Academy",
    description:
      "Découverte des opérations comptables, gestion des documents et apprentissage des bases de la comptabilité générale.",
    icon: FileText,
  },
];

export const projects = [
  {
    title: "L·JKO Parfums",
    description:
      "Boutique de parfums de luxe : collection de neuf fragrances, histoire de la marque et panier interactif.",
    stack: ["HTML", "Tailwind", "JS"],
    image: parfumsShot,
    imageAlt: "Page d'accueil de la boutique de parfums L·JKO",
    href: "https://parfum-ivory-one.vercel.app",
  },
  {
    title: "SAMIRA-JK Bijoux",
    description:
      "Site e-commerce de bijoux raffinés avec collection, présentation de la marque et panier.",
    stack: ["HTML", "CSS", "JS"],
    image: collierShot,
    imageAlt: "Page d'accueil de la boutique de bijoux SAMIRA-JK",
    href: "https://samira-eljikouni-five.vercel.app",
  },
  {
    title: "SAMIRA L-JKO Abayas",
    description: "Boutique en ligne d'abayas et d'accessoires élégants, avec collection et panier.",
    stack: ["HTML", "CSS", "JS"],
    image: ecommerceShot,
    imageAlt: "Page d'accueil de la boutique d'abayas SAMIRA L-JKO",
    href: "https://eljikouni-samira.vercel.app",
  },
  {
    title: "Maisoné — Home & Furniture",
    description:
      "Site vitrine de meubles et de décoration : philosophie de la marque et collection à explorer.",
    stack: ["HTML", "CSS", "JS"],
    image: mobShot,
    imageAlt: "Page d'accueil du site de meubles Maisoné",
    href: "https://mob-sandy.vercel.app",
  },
  {
    title: "TravelGo",
    description:
      "Site de voyage pour découvrir le Maroc : destinations populaires comme Marrakech, Agadir et Chefchaouen.",
    stack: ["HTML", "Tailwind", "JS"],
    image: travelShot,
    imageAlt: "Page d'accueil du site de voyage TravelGo",
    href: "https://github.com/ELJIKOUNI-SAMIRA/ex-travel",
  },
  {
    title: "GO WITH JIKO",
    description:
      "Agence de voyages organisés : destinations au Maroc et à l'international, offres de séjours et réservation en ligne.",
    stack: ["HTML", "CSS", "JS"],
    image: jikoShot,
    imageAlt: "Page d'accueil du site de voyages organisés GO WITH JIKO",
    href: "https://go-with-jiko.vercel.app",
  },
];

export const contact = {
  title: "Vous avez un projet en tête ?",
  text: "N'hésitez pas à me contacter pour discuter de vos idées et opportunités professionnelles.",
  cta: "Envoyer un message",
  whatsappCta: "Discuter sur WhatsApp",
};
