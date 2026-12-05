import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const achievementsList = [
  {
    "year": "Open source",
    "text": "Mentor with GirlScript Summer of Code."
  },
  {
    "year": "Community",
    "text": "Founder of Tech Dev Club."
  }
];

const educationList = [
  {
    "degree": "Developer education",
    "school": "AR and XR workshops and outreach through BharatXR",
    "year": "Community programs"
  }
];

const personalDetails = [
  {
    "label": "Developer",
    "value": "Brajesh Kumar"
  },
  {
    "label": "Previous handle",
    "value": "brajesh31"
  },
  {
    "label": "GitHub handle",
    "value": "brajesh31-dev"
  }
];

export function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="additional-details" className="w-full border-b border-border bg-surface/30 pt-12 pb-24">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="border-b border-border pb-8 mb-12">
          <h2 className="font-serif text-3xl lg:text-5xl text-primary uppercase leading-tight">
            Background &<br/>Milestones
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
          
          {/* Achievements */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent-ink mb-8 border-b border-border pb-4">
              Achievements
            </h3>
            <ul className="space-y-6">
              {achievementsList.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-ink mb-1">{item.year}</span>
                  <span className="text-sm md:text-base text-primary leading-relaxed">{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent-ink mb-8 border-b border-border pb-4">
              Learning &amp; Outreach
            </h3>
            <ul className="space-y-8">
              {educationList.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="flex flex-col"
                >
                  <h4 className="text-sm md:text-base font-bold text-primary mb-1">{item.degree}</h4>
                  <span className="text-sm text-gray-700">{item.school}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-ink mt-1">{item.year}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Personal Details */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent-ink mb-8 border-b border-border pb-4">Developer Profile</h3>
            <ul className="space-y-4">
              {personalDetails.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                  className="flex flex-col border-b border-border/50 pb-3 last:border-0"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1">{item.label}</span>
                  <span className="text-sm md:text-base text-primary">{item.value}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}



