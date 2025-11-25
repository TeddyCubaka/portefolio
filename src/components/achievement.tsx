import achievements from "../datas/realizations.json";
import AchievementCard from "./achievementCard";

export default function Achievement() {
  return (
    <section id="achievements" className="max-w-7xl mx-auto">
      <h2 className="font-bold text-3xl mb-5 text-[#123853]">
        Voici quelques réalisations public de <strong>Teddy</strong>
      </h2>
      <div className="grid md:grid-cols-2 gap-5">
        {achievements.map((real) => (
          <AchievementCard
            achievement={real}
            key={real.name + real.description}
          />
        ))}
      </div>
    </section>
  );
}
