import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Web Development Intern",
    company: "SkillCraft Technology",
    duration: "07/2025",
    description: "Implemented effective solutions to project challenges and streamlined workflows, improving overall efficiency and project delivery. Gained hands-on experience in web development, problem-solving, and collaborative project execution.",
    type: "Virtual Internship",
  },
  {
    title: "Python Developer",
    company: "Cybernaut Edu-Tech",
    duration: "02/2025 – 05/2025",
    description: "Managed project timelines efficiently and ensured on-time task completion, reducing overall delays. Collaborated with cross-functional teams and led a small team to deliver a project successfully within the scheduled deadline.",
    type: "Virtual Internship",
  },
  {
    title: "Java Programming Intern",
    company: "Codsoft",
    duration: "10/2024 – 11/2024",
    description: "Completed a four-week internship focused on core Java programming concepts. Gained hands-on experience in writing clean, structured code and applying software development best practices. Strengthened understanding of OOP principles, debugging, and basic application development.",
    type: "Virtual Internship",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              My Journey
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              Work <span className="gradient-text">Experience</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose to-lavender hidden md:block" />

            {/* Experience items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={exp.title}
                  className="relative md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-lavender border-4 border-background hidden md:block" />

                  <div className="glass-card p-6 rounded-2xl hover:shadow-soft transition-all duration-300">
                    <div className="flex flex-wrap gap-4 items-start justify-between mb-4">
                      <div>
                        <h4 className="font-playfair text-xl font-semibold text-foreground">
                          {exp.title}
                        </h4>
                        <p className="text-lavender font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs px-3 py-1 bg-secondary rounded-full text-muted-foreground">
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
