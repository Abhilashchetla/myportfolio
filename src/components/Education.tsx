import { GraduationCap, Calendar, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const educationData = [
  {
    degree: 'B.Tech – Computer Science & Engineering (AI & ML)',
    institution: 'CMR Institute of Technology, Hyderabad',
    period: '2021 – 2025',
    score: 'CGPA: 8.20',
    icon: GraduationCap,
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College, Hyderabad',
    period: '2019 – 2021',
    score: '79.4%',
    icon: Award,
  },
];

const Education = () => {
  return (
    <section id="education">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            My <span className="text-accent">Education</span>
          </h2>
          <p className="section-subtitle text-center">
            Academic background and qualifications
          </p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <AnimatedSection key={index}>
              <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card card-hover flex gap-6 items-start">
                <div className="hidden sm:flex w-14 h-14 bg-accent/10 rounded-xl items-center justify-center flex-shrink-0">
                  <edu.icon className="w-7 h-7 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-serif text-foreground mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-muted-foreground mb-3">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={14} />
                      {edu.period}
                    </span>
                    <span className="bg-accent/10 text-accent px-3 py-1 rounded-full font-medium">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
