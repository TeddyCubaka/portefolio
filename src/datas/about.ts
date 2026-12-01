import { BsLaptop } from "react-icons/bs";
import { BiMobileAlt } from "react-icons/bi";
import {
  MdDesignServices,
  MdOutlineArchitecture,
  MdOutlineCloudDone,
  MdOutlineTipsAndUpdates,
} from "react-icons/md";
import { FaServer } from "react-icons/fa";
import { DescriptiveButton } from "./career";

export const aboutDetails: DescriptiveButton[] = [
  {
    id: 5,
    icon: MdOutlineTipsAndUpdates,
    name: "Conseil stratégique et technologique",
    content:
      "J’accompagne les porteurs de projets et les entreprises dans leurs choix techniques. Je vous aide à clarifier vos besoins, à prioriser les fonctionnalités et à choisir les bonnes technologies pour éviter les décisions qui compliquent la maintenance. J’apporte une vision qui associe technique, produit et stratégie.",
    subContent:
      "Analyse de besoin, choix de stack, architecture logicielle, audit technique, priorisation produit, sécurité, scalabilité, amélioration de processus.",
    mobileName: "Conseil",
  },
  {
    id: 0,
    icon: BsLaptop,
    name: "Développement web fullstack",
    content:
      "Je conçois et développe des applications web modernes, de l’interface utilisateur à la logique serveur. Je prends en charge la structure du projet, les données, les APIs, l’authentification, les tableaux de bord et les interfaces métiers. Au-delà du code, je construis des systèmes clairs, maintenables et adaptés aux besoins réels de votre projet.",
    subContent:
      "Langages : JavaScript, TypeScript, Python et PHP. Frameworks : Next.js, NestJS, Django, Slim et frameworks faits maison.",
    mobileName: "Web",
  },
  {
    id: 1,
    icon: BiMobileAlt,
    name: "Développement mobile",
    content:
      "Je développe des applications mobiles pensées pour les usages réels. Je soigne la simplicité du parcours utilisateur, la connexion avec les APIs et la fiabilité des fonctionnalités. Je peux vous accompagner de l’analyse du besoin jusqu’à la mise en place d’une application mobile fonctionnelle.",
    subContent:
      "Flutter, Dart, React Native, intégration d’APIs, authentification mobile.",
    mobileName: "Mobile",
  },
  {
    id: 2,
    icon: MdOutlineArchitecture,
    name: "Architecture et modélisation",
    content:
      "Avant de développer, je vous aide à structurer votre idée et à définir les entités importantes. J’organise les rôles, les permissions, les workflows et les relations entre les données. Ces fondations permettent de construire des applications solides, faciles à maintenir et capables d’évoluer avec le temps.",
    subContent:
      "Modélisation de données, UML, workflows métiers, rôles et permissions, multi-tenant, architecture backend.",
    mobileName: "Arch",
  },
  {
    id: 3,
    icon: FaServer,
    name: "Backend, APIs et intégrations",
    content:
      "Je conçois des backends qui gèrent les données, les utilisateurs, les permissions, les paiements, les fichiers, les notifications et les intégrations avec des services externes. Je porte une attention particulière à la sécurité, à la cohérence des données et à une séparation claire des responsabilités dans le code.",
    subContent:
      "NestJS, Django, Django REST Framework, Prisma, PostgreSQL, Supabase, Socket.IO, Passport.js, JWT, APIs REST.",
    mobileName: "API",
  },
  {
    id: 4,
    icon: MdOutlineCloudDone,
    name: "Déploiement et maintenance",
    content:
      "J’accompagne aussi la mise en ligne et la maintenance de vos applications. Je peux configurer l’environnement serveur, les bases de données, les conteneurs, les noms de domaine, les certificats SSL et les outils nécessaires pour garder votre application accessible, stable et exploitable.",
    subContent:
      "Docker, Docker Compose, Nginx, Linux, PostgreSQL, Redis, SSL, déploiement, maintenance applicative.",
    mobileName: "DevOps",
  },

  {
    id: 6,
    icon: MdDesignServices,
    name: "UI, design et expérience utilisateur",
    content:
      "Je conçois des interfaces soignées, structurées et adaptées à votre contexte métier. Je cherche à créer des applications aussi belles que claires, compréhensibles et agréables à utiliser. À partir d’une idée, d’un schéma ou d’un besoin métier, je peux vous proposer une interface cohérente.",
    subContent:
      "Figma, Canva, Tailwind CSS, Material UI, design d’interface, wireframes, expérience utilisateur.",
    mobileName: "UI/UX",
  },
];
