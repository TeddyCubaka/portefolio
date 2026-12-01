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
      "J’ai effectué mes études secondaires au Collège Saint-Paul de Bukavu, dans l’option mathématique et physique. Après mon diplôme d’État, j’ai poursuivi mes études supérieures à Kinshasa. Ce parcours m’a progressivement orienté vers l’informatique, la programmation et la conception de solutions digitales.",
    subContent:
      "Humanités scientifiques, mathématiques, physique, études supérieures, orientation vers l’informatique.",
    mobileName: "Études",
  },
  {
    id: 1,
    name: "Formation personnelle",
    icon: TbCertificate,
    content:
      "Je me suis aussi construit en dehors du cadre scolaire classique. Je me suis formé de manière autonome au développement web, au design, à la gestion de projets et au community management. Cette capacité d’autoformation me permet de m’adapter rapidement aux besoins d’un projet et aux évolutions technologiques.",
    subContent:
      "Autoformation, développement web, design, gestion de projet, community management, culture digitale.",
    mobileName: "Formation",
  },
  {
    id: 2,
    name: "Expérience professionnelle",
    icon: MdWorkOutline,
    content:
      "J’ai travaillé sur plusieurs projets digitaux en tant que développeur fullstack et backend, notamment chez Trans-academia et Sycamore SARL. J’y ai participé à la conception, au développement et à la maintenance de solutions web. J’ai également acquis une expérience en community management dans un contexte entrepreneurial, auprès d’une maison de production de jus naturels à Kinshasa.",
    subContent:
      "Développement fullstack, backend, APIs, maintenance applicative, projets digitaux, community management.",
    mobileName: "Exp.",
  },
];

export default careerArray;
