import React from "react";
import { RiCodeSLine } from "react-icons/ri";
import { IoOpenOutline } from "react-icons/io5";

interface Achievement {
  achievement: {
    name: string;
    description: string;
    type: string;
    technologie: string;
    link: string;
    sourceCode: string;
    frame: string;
    status: string;
  };
}

export default function AchievementCard({ achievement }: Achievement) {
  return (
    <div className="w-full h-full border border-border bg-card flex flex-col justify-between p-6 rounded-xl gap-4 hover:border-primary hover:bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
      <div className="flex justify-between w-full items-start gap-2">
        <div className="font-semibold text-lg text-foreground cursor-default">
          {achievement.name}
        </div>
        <span className="border border-primary/30 px-3 py-1 rounded-full text-xs text-primary bg-primary/10 cursor-default whitespace-nowrap">
          {achievement.status}
        </span>
      </div>
      <div className="text-foreground opacity-70 text-sm flex-grow"> {achievement.description} </div>
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between w-full text-sm">
          {achievement.link.length > 1 ? (
            <a className="w-full text-primary hover:opacity-80 flex flex-row items-center justify-center gap-2 transition-opacity" href={achievement.link} target="_blank" rel="noreferrer">
              <IoOpenOutline size={16} /> Visiter
            </a>
          ) : (
            <span className="w-full text-foreground opacity-50 flex flex-row items-center justify-center gap-2">
              <IoOpenOutline size={16} /> Indisponible
            </span>
          )}
          <a className="w-full text-foreground opacity-80 hover:opacity-100 flex flex-row items-center justify-center gap-2 transition-opacity" href={achievement.sourceCode} target="_blank" rel="noreferrer">
            <RiCodeSLine size={18} /> Code source
          </a>
        </div>
        <div className="flex justify-between w-full text-xs mt-3 pt-3 border-t border-border">
          <span className="text-foreground opacity-60 truncate mr-2"> {achievement.technologie} </span>
          <span className="text-primary whitespace-nowrap"> {achievement.frame} </span>
        </div>
      </div>
    </div>
  );
}
