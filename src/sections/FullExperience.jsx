import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const detailedExperience = [
  {
    "year": "Development",
    "company": "Arexa",
    "role": "Full Stack Developer",
    "details": [
      "Full-stack development work listed in my professional portfolio."
    ]
  },
  {
    "year": "Community",
    "company": "BharatXR",
    "role": "Head of Community · Community Manager",
    "details": [
      "Supported AR and XR education through workshops, events and developer outreach."
    ]
  },
  {
    "year": "Community",
    "company": "Tech Dev Club",
    "role": "Founder",
    "details": [
      "Started a developer community."
    ]
  },
  {
    "year": "Mentorship",
    "company": "GirlScript Summer of Code",
    "role": "Mentor",
    "details": [
      "Mentored participants in an open-source program."
    ]
  },
  {
    "year": "Open source",
    "company": "SSOC and OSCI",
    "role": "Open Source Contributor",
    "details": [
      "Contributed through Social Summer of Code and Open Source Connect India."
    ]
  }
];

export function FullExperience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="full-experience" className="w-full border-b border-border bg-background pt-12 pb-24">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        
        <div className="border-b border-border pb-8 mb-12">
          <h2 className="font-serif text-3xl lg:text-5xl text-primary uppercase leading-tight">
            Professional<br/>Experience
          </h2>
        </div>

        <div ref={ref} className="space-y-16 lg:space-y-24">
          {detailedExperience.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* Year */}
              <div className="md:col-span-3 lg:col-span-2">
                <span className="text-sm font-bold uppercase tracking-widest text-accent-ink border-b border-accent pb-1">
                  {exp.year}
                </span>
              </div>

              {/* Company & Role */}
              <div className="md:col-span-9 lg:col-span-4">
                <h3 className="font-display text-3xl md:text-4xl uppercase text-primary leading-none mb-2">
                  {exp.company}
                </h3>
                <h4 className="font-serif text-lg md:text-xl text-gray-700 italic">
                  {exp.role}
                </h4>
              </div>

              {/* Details */}
              <div className="md:col-span-12 lg:col-span-6">
                <ul className="space-y-4">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-4 text-primary text-sm md:text-base leading-relaxed">
                      <span className="text-accent-ink mt-1 opacity-50">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}


