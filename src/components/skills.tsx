import skills from "../datas/skills";

interface LocalProps {
  name: string;
  Icon: any;
  color: string;
}

function Skill({ name, Icon, color }: LocalProps) {
  return (
    <div className="group cursor-default w-[100px] h-[100px] md:w-[120px] md:h-[120px] border border-foreground rounded-xl text-center flex flex-col justify-center items-center gap-3 bg-card hover:bg-background hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <Icon
        className="text-foreground/80 group-hover:text-primary transition-colors duration-300"
        size="40"
      />
      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-background transition-colors duration-300">
      <div className="max-w-5xl w-full mx-auto flex flex-col items-center">
        <h2 className="font-bold text-3xl md:text-4xl mb-12 text-foreground tracking-tight text-center">
          Voici ce que peut faire Teddy
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((data, index) => (
            <Skill
              name={data.name}
              color={data.color}
              Icon={data.icon}
              key={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
