import React from "react";
import { IconType } from "react-icons";
import { aboutDetails } from "../datas/about";

interface LocalSectionProps {
  icon: IconType;
  name: string;
  content: string;
  subContent?: string;
}

export function LocalSection({
  icon,
  name,
  content,
  subContent,
}: LocalSectionProps) {
  const Icon = icon;
  return (
    <div className="h-fit flex flex-col gap-5 w-full border-l-2 border-border py-6 md:py-8 pl-6 md:pl-10 relative">
      <div className="flex items-center gap-4 relative pr-4">
        <span className="flex items-center absolute max-md:-left-[45px] -left-[60px] justify-center h-10 w-10 text-foreground bg-card rounded-full border border-border">
          <Icon size="20px" />
        </span>
        <span className="text-foreground text-lg font-semibold text-wrap">
          {name}
        </span>
      </div>

      <div className="text-foreground opacity-80 leading-relaxed max-w-3xl">
        <p>{content}</p>
        {subContent && (
          <p className="mt-3 text-sm">
            <strong className="text-foreground opacity-100 font-medium">
              Technologies :{" "}
            </strong>
            {subContent}
          </p>
        )}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      className="bg-card h-auto flex justify-center transition-colors duration-300"
      id="about"
    >
      <div className="flex flex-col w-full max-w-5xl">
        <h2 className="font-bold text-3xl md:text-4xl mb-12 text-foreground tracking-tight">
          Que fait Teddy ?
        </h2>
        <div className="flex flex-col w-full max-md:pl-5">
          <LocalSection {...aboutDetails[0]} />
          <LocalSection {...aboutDetails[1]} />
          <LocalSection {...aboutDetails[2]} />
        </div>
      </div>
    </section>
  );
}
