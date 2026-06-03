import { useState } from "react";
import careerArray from "../datas/career";
import { LocalSection } from "./about";
import jobsData from "../datas/jobs.json";

interface LocalSectionProps {
  id: string;
  compagny: string;
  image: string | null;
  type: string;
  tasks: string[];
  roles: string[];
  period: string;
  achievements: string[];
  technologie: string[];
}

const ListPuce = ({ title, content, children }: any) => {
  let className = "text-primary pr-2 " + (title ? "" : "pl-5");
  return (
    <div className="text-foreground opacity-80">
      <span className={className}> + </span>
      {title && (
        <strong className="text-foreground opacity-100">
          {" "}
          {title} {" : "}{" "}
        </strong>
      )}
      {content ? content : children}
    </div>
  );
};

const JobDetails = ({
  type,
  tasks,
  roles,
  achievements,
  technologie,
}: LocalSectionProps) => {
  const [showMore, _setShowMore] = useState<boolean>(false);

  return (
    <div className="mt-2 text-sm md:text-base">
      <ListPuce {...{ title: "type", content: type }} />
      <ListPuce {...{ title: "roles" }}>
        {roles.map((role) => (
          <ListPuce {...{ title: "", content: role }} key={role} />
        ))}
      </ListPuce>
      {showMore ? (
        <div
          onClick={() => {
            _setShowMore(false);
          }}
          className="block overflow-hidden shower_animation mt-2 cursor-pointer"
        >
          <ListPuce {...{ title: "réalisations" }}>
            {achievements.map((achievement) => (
              <ListPuce
                {...{ title: "", content: achievement }}
                key={achievement}
              />
            ))}
          </ListPuce>
          <ListPuce {...{ title: "tâches" }}>
            {tasks.map((task) => (
              <ListPuce {...{ title: "", content: task }} key={task} />
            ))}
          </ListPuce>
          <ListPuce {...{ title: "technologies" }}>
            {technologie.map((technologie) => (
              <ListPuce
                {...{ title: "", content: technologie }}
                key={technologie}
              />
            ))}
          </ListPuce>
        </div>
      ) : (
        <div className="text-foreground opacity-50 mt-2 pl-5">...</div>
      )}
      <div className="w-full flex justify-end mt-4">
        <button
          onClick={() => {
            _setShowMore(!showMore);
          }}
          className="px-4 py-1.5 border border-border text-sm flex items-center gap-2 justify-end rounded-full text-foreground opacity-80 hover:opacity-100 hover:bg-card transition-colors duration-300"
        >
          {showMore ? "Voir moins" : "Voir plus"}
        </button>
      </div>
    </div>
  );
};

export function JobCard({
  id,
  compagny,
  image,
  type,
  tasks,
  roles,
  period,
  achievements,
  technologie,
}: LocalSectionProps) {
  return (
    <div className="h-fit w-full flex flex-col md:gap-5 border-l-2 border-border py-6 md:py-8 pl-6 md:pl-10 relative">
      <div className="flex items-center md:items-center gap-4 relative pr-4 ">
        <span className="h-3 w-3 md:h-4 md:w-4 rounded-full bg-border ring-4 ring-card absolute -left-[31px] md:-left-[50px]"></span>
        <span className="text-foreground text-lg font-semibold flex items-center gap-2">
          <span>{compagny}</span>
          <span className="inline text-foreground opacity-30">|</span>
          <span className="text-sm font-normal text-foreground opacity-60">{period}</span>
        </span>
      </div>

      <div className="mt-12 md:mt-0 leading-relaxed max-w-3xl">
        <JobDetails
          {...{
            id,
            compagny,
            image,
            type,
            tasks,
            roles,
            period,
            achievements,
            technologie,
          }}
        />
      </div>
    </div>
  );
}

function Jobs() {
  return (
    <div className="mt-16 w-full max-w-5xl">
      <h4 className="font-bold text-2xl md:text-3xl mb-12 text-foreground tracking-tight">
        Parcours professionnels
      </h4>
      <div className="flex flex-col ml-2 max-md:pl-3">
        {jobsData.map((job, index) => (
          <JobCard {...job} key={job.id} />
        ))}
      </div>
    </div>
  );
}

export default function Career() {
  return (
    <section className="bg-background min-h-[300px] h-auto flex flex-col items-center py-20 px-5 transition-colors duration-300" id="career">
      <div className="w-full max-w-5xl flex flex-col">
        <h2 className="font-bold text-3xl md:text-4xl mb-12 text-foreground tracking-tight">
          Et le parcours de Teddy ?
        </h2>
        <div className="flex flex-col  max-md:pl-5">
          <LocalSection {...careerArray[0]} />
          <LocalSection {...careerArray[1]} />
          <LocalSection {...careerArray[2]} />
        </div>
        <Jobs />
      </div>
    </section>
  );
}
