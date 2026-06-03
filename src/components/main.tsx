import { BsCheckCircleFill, BsGithub, BsLinkedin } from "react-icons/bs";
import Image from "next/image";
import image from "./images/teddy.jpeg";
import { useState } from "react";
import { FiCopy } from "react-icons/fi";
interface CopyType {
  mail: boolean;
  phone: boolean;
}

export default function Main() {
  const [showContacts, setShowContacts] = useState(false);
  const [copy, setCopy] = useState<CopyType>({
    mail: false,
    phone: false,
  });
  return (
    <main
      className="flex flex-col justify-center items-center relative overflow-hidden bg-background text-foreground transition-colors duration-300 gap-8 px-5 py-30 max-md:py-20"
      id="header"
    >
      <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-[100px] overflow-hidden border border-border shadow-sm">
        <Image
          src={image}
          alt="Teddy Cubaka"
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col items-center gap-2">
        <h1 className="font-bold text-4xl md:text-5xl tracking-tight text-foreground text-center px-5">
          BIRHINGINGWA Cubaka Teddy
        </h1>
        <div className="text-lg md:text-xl font-light opacity-80">
          Ingénieur Web Fullstack
        </div>
      </div>

      <div className="flex gap-5 text-xs max-md:flex-wrap max-md:justify-center">
        <div
          className="flex items-center gap-3 bg-foreground/10 rounded-full  px-4 py-3"
          onClick={() => {
            navigator.clipboard.writeText("+243 995 867 384");
            setCopy({ ...copy, phone: true });
            setTimeout(() => setCopy({ ...copy, phone: false }), 2000);
          }}
        >
          {copy.phone ? <BsCheckCircleFill size={20} /> : <FiCopy size={20} />}
          +243 995 867 384{" "}
        </div>
        <div
          className="flex items-center gap-3 bg-foreground/10 rounded-full px-4 py-3"
          onClick={() => {
            navigator.clipboard.writeText("teddy@tcubaka.me");
            setCopy({ ...copy, mail: true });
            setTimeout(() => setCopy({ ...copy, mail: false }), 2000);
          }}
        >
          {copy.mail ? <BsCheckCircleFill size={20} /> : <FiCopy size={20} />}
          teddy@tcubaka.me{" "}
        </div>
      </div>

      <div className="flex gap-6 mt-2">
        <a
          href="https://github.com/TeddyCubaka"
          target="_blank"
          rel="noreferrer"
          className="p-3 bg-card rounded-full dark:text-primary! text-foreground! hover:opacity-100 transition-colors border border-border hover:border-primary"
        >
          <BsGithub size="22" />
        </a>
        <a
          href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/"
          target="_blank"
          rel="noreferrer"
          className="p-3 bg-card rounded-full dark:text-primary! text-foreground! hover:opacity-100 transition-colors border border-border hover:border-primary"
        >
          <BsLinkedin size="22" />
        </a>
      </div>
    </main>
  );
}
