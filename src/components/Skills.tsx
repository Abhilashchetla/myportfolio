import { 
  Code, Database, Globe, Settings, Lightbulb, Brain 
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: ['Python', 'Java (Basics)', 'SQL'],
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Core Concepts',
    icon: Settings,
    skills: ['OOP', 'SDLC', 'Debugging', 'Code Optimization'],
  },
  {
    title: 'Tools',
    icon: Database,
    skills: ['Git (Basic)', 'MySQL'],
  },
  {
    title: 'Strengths',
    icon: Brain,
    skills: ['Analytical Thinking', 'Problem-Solving', 'Clean Coding', 'Adaptability'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-secondary/30">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <p className="section-subtitle text-center">
            Technologies and tools I work with
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <AnimatedSection key={index}>
              <div className="bg-card rounded-2xl p-6 shadow-card card-hover h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-lg text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-sm transition-all duration-300 hover:bg-accent/10 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
