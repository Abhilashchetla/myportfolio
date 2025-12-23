import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} Chetla Abhilash. All rights reserved.
        </p>
        <p className="text-sm opacity-60 mt-2 flex items-center justify-center gap-1">
          Built with <Heart size={14} className="text-accent" /> and dedication
        </p>
      </div>
    </footer>
  );
};

export default Footer;
