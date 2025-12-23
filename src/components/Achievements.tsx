import { Trophy, Users, Code2 } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const achievements = [
  {
    icon: Trophy,
    title: 'Microsoft Office Visit',
    description: 'Visited Microsoft Office through TechBy Deepak program',
  },
  {
    icon: Users,
    title: 'TechX Club Member',
    description: 'Active member contributing to workshops and hackathons',
  },
  {
    icon: Code2,
    title: 'Problem Solver',
    description: 'Solved 50+ coding problems on LeetCode and HackerRank',
  },
];

const Achievements = () => {
  return (
    <section id="achievements">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            <span className="text-accent">Achievements</span>
          </h2>
          <p className="section-subtitle text-center">
            Milestones and accomplishments
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {achievements.map((achievement, index) => (
            <AnimatedSection key={index}>
              <div className="bg-card rounded-2xl p-6 shadow-card card-hover text-center">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
