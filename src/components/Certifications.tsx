import { Award, ExternalLink } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const certifications = [
  { name: 'Python Essentials 1 & 2', issuer: 'Cisco Networking Academy' },
  { name: 'SQL Certification', issuer: 'HackerRank' },
  { name: 'Java Certification', issuer: 'Infosys Springboard' },
  { name: 'Python Certification', issuer: 'Edugene Technologies' },
  { name: 'Java Certification', issuer: 'Udemy' },
];

const Certifications = () => {
  return (
    <section id="certifications" className="bg-secondary/30">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            <span className="text-accent">Certifications</span>
          </h2>
          <p className="section-subtitle text-center">
            Professional certifications and credentials
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <AnimatedSection key={index}>
              <div className="bg-card rounded-xl p-5 shadow-soft card-hover flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
