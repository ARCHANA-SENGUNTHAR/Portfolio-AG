import { Code2, Palette, PenTool, Database, Lightbulb, Globe } from "lucide-react";

const expertiseAreas = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Building responsive and performant web applications",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive and beautiful user interfaces",
  },
  {
    icon: Database,
    title: "Backend Systems",
    description: "Designing scalable server-side architectures",
  },
  {
    icon: PenTool,
    title: "Technical Writing",
    description: "Documenting and sharing technical knowledge",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Finding elegant solutions to complex challenges",
  },
  {
    icon: Globe,
    title: "Open Source",
    description: "Contributing to the developer community",
  },
];

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              Areas of Focus
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Expertise</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Expertise Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <div
                key={area.title}
                className="glass-card p-8 rounded-2xl text-center group hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <area.icon className="w-8 h-8 text-lavender" />
                </div>
                <h4 className="font-playfair text-xl font-semibold mb-3 group-hover:text-rose transition-colors">
                  {area.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
