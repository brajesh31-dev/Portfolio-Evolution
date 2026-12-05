import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import { cn } from '../utils';

const education = [];

export function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section id="education" className="py-24 relative bg-background">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative pl-8 md:pl-0"
        >
          {/* Vertical Line */}
          <div className="absolute left-[39px] md:left-[50%] md:-translate-x-[0.5px] top-0 bottom-0 w-px bg-border/80"></div>

          {education.map((edu, index) => {
            const Icon = edu.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className={cn(
                  "relative flex flex-col md:flex-row items-start md:items-center mb-10 group",
                  isEven ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Timeline Node */}
                <div className={cn(
                  "absolute left-0 md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full border-4 flex items-center justify-center z-10 transition-colors",
                  edu.highlight ? "bg-accent border-blue-200 text-white shadow-lg shadow-blue-500/30" : "bg-white border-border text-secondary group-hover:border-accent group-hover:text-accent"
                )}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Card */}
                <div className={cn(
                  "ml-16 md:ml-0 md:w-1/2",
                  isEven ? "md:pl-12" : "md:pr-12 text-left md:text-right"
                )}>
                  <div className={cn(
                    "glass p-6 rounded-2xl hover:shadow-xl transition-shadow border",
                    edu.highlight ? "border-accent/30" : "border-border/50"
                  )}>
                    <span className={cn(
                      "text-sm font-semibold tracking-wide uppercase mb-2 block",
                      edu.highlight ? "text-accent" : "text-gray-700"
                    )}>
                      {edu.status}
                    </span>
                    <h3 className="text-xl font-bold text-primary mb-1">{edu.degree}</h3>
                    <p className="text-secondary font-medium">{edu.school}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}


