import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const experiences = [
  {
    "id": "01",
    "company": "GitScope",
    "role": "HTML · Tailwind CSS · JavaScript",
    "desc": "Look up public GitHub user profiles in the browser.",
    "image": "projects/GitScope.png",
    "repo": "https://github.com/brajesh31-dev/GitScope",
    "demo": "https://brajesh31-dev.github.io/GitScope/"
  },
  {
    "id": "02",
    "company": "EduNexus",
    "role": "C++17 · JavaScript",
    "desc": "Manage student records from a console or explore the browser roster demo.",
    "image": "projects/EduNexus.png",
    "repo": "https://github.com/brajesh31-dev/EduNexus",
    "demo": "https://brajesh31-dev.github.io/EduNexus/"
  },
  {
    "id": "03",
    "company": "Taskora",
    "role": "HTML · CSS · JavaScript",
    "desc": "Organize tasks in a browser with local storage.",
    "image": "projects/Taskora.png",
    "repo": "https://github.com/brajesh31-dev/Taskora",
    "demo": "https://brajesh31-dev.github.io/Taskora/"
  },
  {
    "id": "04",
    "company": "Portfolio-Genesis",
    "role": "HTML · CSS · JavaScript",
    "desc": "Browse the first-generation BrajeshFolio portfolio and selected projects.",
    "image": "projects/Portfolio-Genesis.png",
    "repo": "https://github.com/brajesh31-dev/Portfolio-Genesis",
    "demo": "https://brajesh31-dev.github.io/Portfolio-Genesis/"
  }
];

export function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="w-full border-b border-border">
      
      {/* Header Area */}
      <div className="container mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-border">
          
          {/* Title */}
          <div className="p-6 lg:p-12 border-b md:border-b-0 md:border-r border-border">
            <h2 className="font-serif text-3xl lg:text-5xl text-accent-ink uppercase leading-tight">
              Selected<br/>Projects
            </h2>
          </div>

          {/* Description */}
          <div className="p-6 lg:p-12 flex items-center border-b md:border-b-0 md:border-r border-border">
            <p className="text-sm text-primary max-w-xs">
              Public software projects spanning browser tools, student records and web development.
            </p>
          </div>

          {/* Action */}
          <div className="p-6 lg:p-12 flex items-center justify-end">
            <a href="#full-experience" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent-ink transition-colors">
              View Experience <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Grid Area */}
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 border-b lg:border-b-0 ${index !== experiences.length - 1 ? 'border-r border-border' : ''} group`}
            >
              {/* Image Box */}
              <div className="aspect-square bg-surface mb-6 overflow-hidden relative">
                <img 
                  src={import.meta.env.BASE_URL + exp.image} 
                  alt={`Screenshot of ${exp.company}`} loading="lazy" width="720" height="720" 
                  className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text content */}
              <div className="flex gap-4 items-start">
                <span className="font-serif text-accent-ink text-xl lg:text-2xl mt-1">
                  {exp.id}
                </span>
                <div>
                  <h3 className="font-bold text-primary text-lg">{exp.company}</h3>
                  <p className="text-sm text-gray-700 mt-1">{exp.role}</p>
                  <p className="mt-2 text-sm">{exp.desc}</p>
                  <p className="mt-3 flex flex-wrap gap-3 text-sm"><a className="underline" href={exp.repo} aria-label={exp.company + " source on GitHub"}>Source</a><a className="underline" href={exp.demo} aria-label={exp.company + " live demo"}>Live demo</a></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}



