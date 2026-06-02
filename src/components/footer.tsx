import { BsGithub, BsLinkedin } from "react-icons/bs";

export default function Footer() {
  const currentYear = new Date().getFullYear();
	return (
		<footer className="w-full flex flex-col items-center justify-center gap-6 py-10 bg-card border-t border-border transition-colors duration-300">
			<div className="flex gap-6">
				<a
					href="https://github.com/TeddyCubaka"
					target="_blank"
					rel="noreferrer"
          className="text-foreground "
        >
					<BsGithub size="24" />
				</a>
				<a
					href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/"
					target="_blank"
					rel="noreferrer"
          className="text-foreground"
        >
					<BsLinkedin size="24" />
				</a>
			</div>
			<div className="text-foreground text-sm">
        &copy; {currentYear} Teddy Cubaka Birhingingwa. Tous droits réservés.
      </div>
		</footer>
	);
}
