import { Mail, Linkedin, Github, FileText, Send } from 'lucide-react';
import { Button } from './ui/button';
import AnimatedSection from './AnimatedSection';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'chabhilash5@gmail.com',
    href: 'mailto:chabhilash5@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'chetla-abhilash1903',
    href: 'https://www.linkedin.com/in/chetla-abhilash1903/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Abhilashchetla',
    href: 'https://github.com/Abhilashchetla',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'View Resume',
    href: 'https://drive.google.com/file/d/1DD4m2VKtf9ZP19-DBS9I_Qm2mMmHkOhW/view',
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:chabhilash5@gmail.com?subject=${subject}&body=${body}`;
    
    toast({
      title: "Opening email client",
      description: "Your message is ready to send!",
    });
  };

  return (
    <section id="contact" className="bg-secondary/30">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="section-title text-center">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="section-subtitle text-center">
            Let's connect and discuss opportunities
          </p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <AnimatedSection>
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="font-serif text-xl text-foreground mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary transition-colors group"
                    >
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <link.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{link.label}</p>
                        <p className="text-foreground font-medium">{link.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-serif text-xl text-foreground mb-6">
                Send a Message
              </h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="mr-2" size={18} />
                  Send Message
                </Button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
