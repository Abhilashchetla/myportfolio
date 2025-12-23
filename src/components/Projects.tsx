import { ExternalLink, Database, Brain, BarChart3 } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const projects = [
  {
    title: 'Hospital Management System',
    tech: ['Python', 'MySQL'],
    icon: Database,
    description: [
      'Designed a normalized relational database with role-based access',
      'Implemented patient registration, appointments, and billing',
      'Applied OOP and SDLC practices',
      'Documented workflows and schema',
    ],
  },
  {
    title: 'Student Performance Analytics System',
    tech: ['Python', 'SQL'],
    icon: BarChart3,
    description: [
      'Built a data analytics solution for academic performance evaluation',
      'Used SQL for averages, rankings, and comparisons',
      'Implemented Python logic for validation and analysis',
      'Focused on accuracy and maintainability',
    ],
  },
  {
    title: 'Student Profile Identification using Explainable AI',
    tech: ['Python', 'SQL', 'Machine Learning'],
    icon: Brain,
    description: [
      'Developed ML models to identify student profiles',
      'Applied Explainable AI techniques to interpret predictions',
      'Highlighted feature importance for transparency',
      'Improved trust in model outcomes',
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="section-subtitle text-center">
            Showcasing my technical work and problem-solving abilities
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection key={index}>
              <div className="bg-card rounded-2xl p-6 shadow-card card-hover h-full flex flex-col group">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <project.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-accent/10 text-accent px-2.5 py-1 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="flex-1 space-y-2 text-sm text-muted-foreground">
                  {project.description.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
