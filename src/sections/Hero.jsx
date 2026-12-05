import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="home" className="w-full relative border-b border-border">
      
      {/* Side Vertical Text - Left */}
      <div className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-xs tracking-[0.3em] font-bold text-gray-700 whitespace-nowrap">
        AI ENGINEERING <span className="mx-4 text-border">|</span> FULL-STACK
      </div>

      {/* Side Vertical Text - Right */}
      <div className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center text-xs tracking-[0.3em] font-bold text-gray-700 whitespace-nowrap">
        OPEN SOURCE <span className="mx-4 text-border">|</span> UI LIBRARIES
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 lg:px-16 pt-8 pb-16">
        
        {/* Massive Title */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full text-center mb-8"
        >
          <h1 className="font-display text-huge text-primary uppercase tracking-tighter w-full leading-[0.85]">
            PORTFOLIO
          </h1>
        </motion.div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 mt-12 relative">
          
          {/* Left Column (Text) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col justify-center z-10 lg:pr-12"
          >
            <p className="text-sm font-bold tracking-widest uppercase mb-4 text-primary">
              Hello, I'm
            </p>
            <h2 className="font-serif text-6xl md:text-8xl leading-[0.9] text-primary mb-6">
              BRAJESH<br />KUMAR
            </h2>
            <p className="text-accent-ink text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-8">
              AI Engineer &amp; Full-Stack Developer
            </p>
            
            <p className="text-primary text-base md:text-lg max-w-sm mb-6 leading-relaxed">
              I build AI-powered products, UI libraries and developer communities.
            </p>
            <p className="text-primary text-sm md:text-base max-w-sm mb-12 leading-relaxed opacity-80">
              I’m Brajesh Kumar, also known online as brajesh31 and <a className="underline" href="https://github.com/brajesh31-dev">brajesh31-dev on GitHub</a>.
            </p>
            
            {/* Signature Placeholder */}
            <div className="font-serif italic text-4xl text-primary/80">
              Brajesh Kumar
            </div>
          </motion.div>

          {/* Right Column (Image/Circle) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end items-center"
          >
            {/* Terracotta Circle */}
            <div className="w-full max-w-[300px] aspect-square md:max-w-[450px] rounded-full bg-accent relative overflow-hidden flex items-end justify-center">
              {/* Public GitHub profile image */}
              <img 
                src={import.meta.env.BASE_URL + "brajesh-kumar.jpg"} width="460" height="460" fetchPriority="high" 
                alt="Public GitHub profile image of Brajesh Kumar" 
                className="w-full h-full object-cover mix-blend-luminosity opacity-90 object-top"
              />
            </div>

            {/* Rotating Badge */}
            <div className="absolute top-10 right-0 lg:-right-10 w-32 h-32 md:w-40 md:h-40 rounded-full border border-border bg-background flex items-center justify-center">
              <div className="absolute inset-2 border border-border rounded-full border-dashed motion-safe:animate-spin-slow"></div>
              <div className="text-center">
                <span className="block text-accent-ink font-bold text-xs md:text-sm tracking-widest uppercase">
                  Open
                </span>
                <span className="block text-primary text-[10px] md:text-xs tracking-wider uppercase mt-1">
                  For New<br/>Projects
                </span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}





