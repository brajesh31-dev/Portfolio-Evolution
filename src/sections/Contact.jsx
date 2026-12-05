import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(`Name: ${formData.name}\r\nEmail: ${formData.email}\r\n\r\n${formData.message}`);
    window.location.href = `mailto:brajesh31.dev@gmail.com?subject=Portfolio%20project%20inquiry&body=${body}`;
  };

  return (
    <section id="contact" className="w-full bg-[#EAE7E0] border-b border-border min-h-[500px]">
      <div className="container mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column (Dynamic Content) */}
          <div className="p-8 lg:p-16 border-b md:border-b-0 md:border-r border-border flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div 
                  key="text"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">
                    Let's Create
                  </h2>
                  <h3 className="font-serif text-4xl lg:text-6xl text-accent-ink uppercase leading-none mb-6">
                    Something Great
                  </h3>
                  <p className="text-primary text-sm max-w-sm mb-8 leading-relaxed">
                    Have a project in mind? Use the form to open a draft in your email app.
                  </p>
                  <button 
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent-ink transition-colors pb-1 border-b border-primary hover:border-accent"
                  >
                    Get In Touch <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-md"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-2xl lg:text-3xl text-primary uppercase">Project Details</h3>
                    <button aria-label="Close project form" onClick={() => setShowForm(false)} className="text-gray-700 hover:text-accent-ink transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <input 
                        type="text" 
                        aria-label="Your name" autoComplete="name" placeholder="Your Name" 
                        required 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm"
                        onChange={e => setFormData({...formData, name: e.target.value})} 
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        aria-label="Your email" autoComplete="email" placeholder="Your Email" 
                        required 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm"
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                      />
                    </div>
                    <div>
                      <textarea 
                        aria-label="Project message" placeholder="Tell me about your project..." 
                        required 
                        rows="4" 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm resize-none"
                        onChange={e => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-primary text-background px-6 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors flex justify-center items-center gap-2"
                    >
                      Open email draft <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Column (Detailed Contact) */}
          <div className="p-8 lg:p-16 flex flex-col justify-center bg-surface/30">
            <h3 className="font-serif text-2xl text-primary uppercase mb-8">Contact Details</h3>
            
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-700 mb-2">Portfolio</p>
                <p className="text-sm font-medium text-primary max-w-[200px] leading-relaxed">
                  <a className="underline" href="https://brajesh31.com">brajesh31.com</a>
                </p>
              </div>
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-700 mb-2">Email</p>
                <a href="mailto:brajesh31.dev@gmail.com" className="text-sm font-bold text-primary hover:text-accent-ink transition-colors">
                  brajesh31.dev@gmail.com
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-700 mb-2">GitHub</p>
                <a href="https://github.com/brajesh31-dev" className="text-sm font-bold text-primary hover:text-accent-ink transition-colors">
                  brajesh31-dev
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-700 mb-2">Socials</p>
                <a href="https://www.linkedin.com/in/brajesh31/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-primary hover:text-accent-ink transition-colors">
                  <span className="w-5 h-5 border border-primary rounded-full flex items-center justify-center text-[10px]">in</span>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}


