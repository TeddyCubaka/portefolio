import { IconType } from "react-icons";
import { TbSchool, TbCertificate } from "react-icons/tb";
import { MdWorkOutline } from "react-icons/md";

export interface DescriptiveButton {
  id: number;
  name: string;
  icon: IconType;
  content: string;
  mobileName: string;
  subContent?: string;
}

const careerArray: DescriptiveButton[] = [
  {
    id: 0,
    name: "Parcours académique",
    icon: TbSchool,
    content:
      "Teddy a effectué ses études secondaires au Collège Saint-Paul de Bukavu, dans l’option mathématique et physique. Après l’obtention de son diplôme d’État, il a poursuivi ses études supérieures à Kinshasa. Son parcours académique l’a progressivement orienté vers l’informatique, la programmation et la conception de solutions digitales.",
    subContent:
      "Humanités scientifiques, mathématiques, physique, études supérieures, orientation vers l’informatique.",
    mobileName: "Études",
  },
  {
    id: 1,
    name: "Formation personnelle",
    icon: TbCertificate,
    content:
      "Teddy s’est construit aussi en dehors du cadre scolaire classique. Il s’est formé de manière autonome dans plusieurs domaines liés au digital, notamment le développement web, le design, la gestion de projets et le community management. Cette capacité d’autoformation lui permet de s’adapter rapidement aux besoins d’un projet et aux évolutions technologiques.",
    subContent:
      "Autoformation, développement web, design, gestion de projet, community management, culture digitale.",
    mobileName: "Formation",
  },
  {
    id: 2,
    name: "Expérience professionnelle",
    icon: MdWorkOutline,
    content:
      "Teddy a travaillé sur plusieurs projets digitaux en tant que développeur fullstack et backend. Il a notamment évolué chez Trans-academia et Sycamore SARL, où il a participé à la conception, au développement et à la maintenance de solutions web. Il a également une expérience en community management, acquise dans un contexte entrepreneurial avec une maison de production de jus naturels à Kinshasa.",
    subContent:
      "Développement fullstack, backend, APIs, maintenance applicative, projets digitaux, community management.",
    mobileName: "Exp.",
  },
];

export default careerArray;
