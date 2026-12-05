import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const hardSkills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "C++",
  "HTML and CSS",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git and GitHub"
];

const softSkills = [
  "Mentorship",
  "Developer outreach",
  "Community building"
];

const extraKnowledge = [
  "Generative AI and Gemini API",
  "Responsive interface development",
  "Open-source collaboration",
  "GitHub Actions"
];

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="expertise" className="w-full border-b border-border bg-background pt-16 pb-32">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        
        {/* Massive Section Title */}
        <div className="mb-16">
          <h2 className="font-serif text-5xl md:text-8xl text-primary uppercase tracking-tighter leading-none">
            Expertise
          </h2>
          <div className="w-full h-px bg-border mt-8"></div>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Main Column: Hard Skills (Takes up more space) */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <h3 className="font-display text-2xl uppercase tracking-widest text-primary">
                Technical Skills
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {hardSkills.map((skill, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex items-start gap-3 p-4 rounded-2xl hover:bg-surface/50 transition-colors border border-transparent hover:border-border/50"
                >
                  <span className="text-accent-ink mt-1 opacity-50 group-hover:opacity-100 transition-opacity">✦</span>
                  <span className="text-primary text-sm leading-relaxed font-medium">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Side Column: Soft Skills & Extra Knowledge */}
          <div className="lg:col-span-4 flex flex-col gap-12">
            
            {/* Soft Skills Box */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-primary text-background p-8 rounded-[2rem]"
            >
              <h3 className="font-serif text-3xl mb-8">Community Skills</h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 rounded-full border border-background/20 text-xs font-bold uppercase tracking-widest hover:bg-background hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Extra Knowledge Box */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border border-border p-8 rounded-[2rem] bg-surface/30 relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 text-9xl text-border opacity-20 font-serif">?</div>
              <h3 className="font-display text-xl uppercase tracking-widest text-accent-ink mb-6 relative z-10">
                Development Focus
              </h3>
              <ul className="space-y-4 relative z-10">
                {extraKnowledge.map((skill, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-primary">
                    <div className="w-1.5 h-1.5 rounded-full border border-accent"></div>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}


