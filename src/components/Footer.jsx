/* Inherited footer copyright notice: © {new Date().getFullYear()} Varsha Tiwari. All rights reserved. */
import { ArrowUp } from 'lucide-react';

const LinkedinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const TwitterIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4.01c-1 .49-1.98.68-3 .99-1.12-1.27-2.7-1.2-3.9 1.49-1.02 2.3-.94 5.5-1.9 6.5C10.22 14.1 6.3 10.3 3 7c-1.35 4.3 1.05 8.1 3 10.5-1.07.12-2.18-.32-3-.87.42 4.04 3.02 6.07 5.5 7-1.4.15-2.8-.2-3.5-.8 1.15 3.3 4.15 4.6 7 5.1-2.2 1.6-4.9 2.1-7.5 1.9 8.1 5.3 18.5 2.1 19.5-8.5C22.6 9 23.5 7 24 5c-1 1-2.2 1.3-3.4 1.5.8-1 1.5-2.2 1.4-2.49z"/>
  </svg>
);

const InstagramIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary pt-12 pb-8 relative overflow-hidden">
      {/* Animated Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          
          {/* Logo / Brand */}
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#home" className="text-3xl font-heading font-black tracking-tighter text-white">
              BK<span className="text-accent">.</span>
            </a>
            <p className="text-gray-400 mt-2 text-sm">
              AI Engineer & Full-Stack Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/brajesh31/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-accent hover:text-white transition-all hover:scale-110">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href="https://x.com/lord_Brajesh" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-accent hover:text-white transition-all hover:scale-110">
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/_brajesh31/" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-accent hover:text-white transition-all hover:scale-110">
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Portfolio Evolution. Maintained by Brajesh Kumar | brajesh31-dev
          </p>

          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-accent transition-colors text-sm font-medium group"
          >
            Back to Top
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}

