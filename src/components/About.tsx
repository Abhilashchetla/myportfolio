import AnimatedSection from './AnimatedSection';

const About = () => {
  return (
    <section id="about" className="bg-secondary/30">
      <div className="section-container">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center">
              About <span className="text-accent">Me</span>
            </h2>
            <p className="section-subtitle text-center">
              Get to know me better
            </p>

            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card">
              <p className="text-foreground leading-relaxed text-lg mb-6">
                I am a Computer Science Engineering graduate specializing in AI & ML from 
                CMR Institute of Technology, Hyderabad. I have a strong foundation in 
                <span className="text-accent font-medium"> Object-Oriented Programming</span>, 
                <span className="text-accent font-medium"> SQL</span>, 
                <span className="text-accent font-medium"> SDLC</span>, and 
                <span className="text-accent font-medium"> analytical problem-solving</span>.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                Through academic projects, I gained hands-on experience in Python-based systems, 
                data analytics, and machine learning. I enjoy building logical solutions, 
                writing clean and maintainable code, and continuously improving my technical skills.
              </p>
              <p className="text-foreground leading-relaxed text-lg">
                I am seeking an entry-level opportunity to contribute to meaningful projects 
                and grow as a software professional.
              </p>

              <div className="mt-8 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-serif text-accent mb-1">2025</div>
                  <div className="text-sm text-muted-foreground">Graduate</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-accent mb-1">8.20</div>
                  <div className="text-sm text-muted-foreground">CGPA</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-accent mb-1">50+</div>
                  <div className="text-sm text-muted-foreground">Problems Solved</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-accent mb-1">5+</div>
                  <div className="text-sm text-muted-foreground">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
