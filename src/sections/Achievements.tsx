import { achievements } from "../data/achievements";
import { AchievementCard } from "../components/AchievementCard";
import { SectionHeading } from "../components/SectionHeading";
export function Achievements() {
  return (
    <section id="achievements" className="section-shell section-space">
      <SectionHeading
        eyebrow="Milestones along the way"
        title="Always learning. Moving forward."
      />
      <div className="achievements">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.title}
            achievement={achievement}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
