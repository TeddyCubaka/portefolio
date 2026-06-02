import achievements from "../datas/realizations.json";
import AchievementCard from "./achievementCard";

export default function Achievement() {
  return (
    <section id="achievements" className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="font-bold text-3xl md:text-4xl mb-10 text-foreground">
        Voici quelques réalisations publiques de <strong className="text-primary">Teddy</strong>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
