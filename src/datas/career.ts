import { IconType } from "react-icons";
import { TbSchoolOff, TbSchool } from "react-icons/tb";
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
		name: "Scolaire",
		icon: TbSchoolOff,
		content:
			"Teddy a fait ses études secondaires (humanités) au collège Saint-Paul de Bukavu, au Sud-Kivu. Il a fini en option mathématique et physique avec un diplôme de 60%. Après avoir obtenu son diplôme d'État, Teddy est venu à Kinshasa pour poursuivre ses études supérieures. Il a commencé en BTP, avant de découvrir et de tomber amoureux de la programmation. Une année après son arrivée à Kinshasa, il a changé de faculté et s'est lancé dans le développement web.",
		mobileName: "Scolaire",
	},
	{
		id: 1,
		name: "Extra-Scolaire",
		icon: TbSchool,
		content:
			"En dehors de la scolarité, Teddy fait et a fait plusieurs activités. Depuis ses 11 ans, il est scout et a bien sûr beaucoup progressé dans le mouvement. Il s'est auto-formé dans plusieurs domaines, notamment en Community Management, qui est le domaine extra-scolaire qu'il exerce toujours.",
		mobileName: "Extra-Scol.",
	},
	{
		id: 2,
		name: "Professionnelle",
		icon: MdWorkOutline,
		content:
			"Dans le domaine du développement web, Teddy a travaillé chez Kinshasa Digital Academy en tant que développeur fullstack et chez Brainsoft Corporation en tant que développeur backend. Dans le domaine du Community Management, il a généralement travaillé à la maison Jacqueline, une maison de production de jus naturels à Kinshasa.",
		mobileName: "Profession.",
	},
];

export default careerArray;
