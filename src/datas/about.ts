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
      "Teddy accompagne les porteurs de projets et les entreprises dans leurs choix techniques. Il aide à clarifier les besoins, prioriser les fonctionnalités, choisir les bonnes technologies et éviter les décisions qui rendent un projet difficile à maintenir. Son rôle est d’apporter une vision à la fois technique, produit et stratégique.",
    subContent:
      "Analyse de besoin, choix de stack, architecture logicielle, audit technique, priorisation produit, sécurité, scalabilité, amélioration de processus.",
    mobileName: "Conseil",
  },
  {
    id: 0,
    icon: BsLaptop,
    name: "Développement web fullstack",
    content:
      "Teddy conçoit et développe des applications web modernes, de l’interface utilisateur jusqu’à la logique serveur. Il intervient sur la structure du projet, la gestion des données, les APIs, l’authentification, les tableaux de bord et les interfaces métiers. Son approche ne se limite pas au code : il cherche à construire des systèmes clairs, maintenables et adaptés aux besoins réels du projet.",
    subContent:
      "Langages : JavaScript, TypeScript, Python et PHP. Frameworks : Next.js, NestJS, Django, Slim et frameworks faits maison.",
    mobileName: "Web",
  },
  {
    id: 1,
    icon: BiMobileAlt,
    name: "Développement mobile",
    content:
      "Teddy développe des applications mobiles orientées usage réel, avec une attention particulière portée à la simplicité du parcours utilisateur, à la connexion avec les APIs et à la fiabilité des fonctionnalités. Il peut intervenir depuis l’analyse du besoin jusqu’à la mise en place d’une application mobile fonctionnelle.",
    subContent:
      "Flutter, Dart, React Native, intégration d’APIs, authentification mobile.",
    mobileName: "Mobile",
  },
  {
    id: 2,
    icon: MdOutlineArchitecture,
    name: "Architecture et modélisation",
    content:
      "Avant de développer, Teddy aide à structurer l’idée, définir les entités importantes, organiser les rôles, les permissions, les workflows et les relations entre les données. Cette phase permet de construire des applications plus solides, plus faciles à maintenir et capables d’évoluer avec le temps.",
    subContent:
      "Modélisation de données, UML, workflows métiers, rôles et permissions, multi-tenant, architecture backend.",
    mobileName: "Arch",
  },
  {
    id: 3,
    icon: FaServer,
    name: "Backend, APIs et intégrations",
    content:
      "Teddy conçoit des backends capables de gérer les données, les utilisateurs, les permissions, les paiements, les fichiers, les notifications et les intégrations avec des services externes. Il accorde une importance particulière à la sécurité, à la cohérence des données et à la séparation claire des responsabilités dans le code.",
    subContent:
      "NestJS, Django, Django REST Framework, Prisma, PostgreSQL, Supabase, Socket.IO, Passport.js, JWT, APIs REST.",
    mobileName: "API",
  },
  {
    id: 4,
    icon: MdOutlineCloudDone,
    name: "Déploiement et maintenance",
    content:
      "Teddy accompagne aussi la mise en ligne et la maintenance des applications. Il peut configurer l’environnement serveur, les bases de données, les conteneurs, les noms de domaine, les certificats SSL et les outils nécessaires pour garder une application accessible, stable et exploitable.",
    subContent:
      "Docker, Docker Compose, Nginx, Linux, PostgreSQL, Redis, SSL, déploiement, maintenance applicative.",
    mobileName: "DevOps",
  },

  {
    id: 6,
    icon: MdDesignServices,
    name: "UI, design et expérience utilisateur",
    content:
      "Teddy conçoit des interfaces propres, structurées et adaptées au contexte métier. Son objectif n’est pas seulement de rendre une application belle, mais surtout de la rendre claire, compréhensible et agréable à utiliser. Il peut partir d’une idée, d’un schéma ou d’un besoin métier pour proposer une interface cohérente.",
    subContent:
      "Figma, Canva, Tailwind CSS, Material UI, design d’interface, wireframes, expérience utilisateur.",
    mobileName: "UI/UX",
  },
];
