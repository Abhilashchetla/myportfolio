import { ArrowDown, FileText, FolderOpen } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <p className="text-accent font-medium mb-3 animate-fade-up opacity-0 animation-delay-100">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground mb-4 animate-fade-up opacity-0 animation-delay-200">
            Hi, I'm <span className="text-accent">Chetla Abhilash</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-6 animate-fade-up opacity-0 animation-delay-300">
            Aspiring Software Engineer • Data Analyst • AI & ML Graduate
          </p>
          <p className="text-muted-foreground max-w-xl mb-8 leading-relaxed animate-fade-up opacity-0 animation-delay-400">
            Passionate about building logical, data-driven solutions with a strong foundation in 
            software fundamentals. I thrive on solving complex problems and creating intelligent 
            systems that make a real impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0 animation-delay-500">
            <Button variant="hero" size="lg" asChild>
              <a href="#projects">
                <FolderOpen className="mr-2" size={18} />
                View Projects
              </a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="https://drive.google.com/file/d/1DD4m2VKtf9ZP19-DBS9I_Qm2mMmHkOhW/view" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2" size={18} />
                Download Resume
              </a>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
