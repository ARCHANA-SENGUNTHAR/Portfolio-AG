import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, Award, BookOpen } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  certificate: string;
  journal: string;
}

interface StackedCardsProps {
  projects: Project[];
}

const StackedCards = ({ projects }: StackedCardsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".stack-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveIndex(index);
          }
        });
      },
      {
        threshold: [0.3, 0.5, 0.7],
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${projects.length * 100}vh` }}
    >
      {projects.map((project, index) => {
        const isActive = index === activeIndex;
        const isPast = index < activeIndex;
        const isFuture = index > activeIndex;

        return (
          <div
            key={project.title}
            data-index={index}
            className="stack-card h-screen flex items-center justify-center px-4 sticky top-0"
            style={{
              zIndex: projects.length - index,
            }}
          >
            <div
              className="w-full max-w-5xl transition-all duration-700 ease-out"
              style={{
                opacity: isActive ? 1 : isPast ? 0.3 : 0,
                transform: `
                  translateY(${isFuture ? "80px" : isPast ? "-40px" : "0"})
                  scale(${isActive ? 1 : isPast ? 0.9 : 0.95})
                `,
                filter: isPast ? "blur(2px)" : "none",
              }}
            >
              <div
                className="glass-card p-6 md:p-10 rounded-3xl border border-lavender/20"
                style={{
                  background: `linear-gradient(145deg, hsl(var(--card)) 0%, hsl(var(--secondary)) 100%)`,
                  boxShadow: isActive
                    ? `0 25px 50px -12px hsl(var(--lavender) / 0.25)`
                    : `0 10px 30px -12px hsl(var(--lavender) / 0.1)`,
                }}
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Visual Preview */}
                  <div className={`${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
                    <div className="aspect-video rounded-2xl bg-gradient-to-br from-lavender/10 to-rose/10 border border-lavender/20 flex items-center justify-center overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-secondary to-card flex items-center justify-center">
                        <div className="text-center p-6">
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose to-lavender flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <span className="text-3xl font-bold text-white">
                              0{index + 1}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm">
                            Project Preview
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
                    <h4 className="font-playfair text-2xl md:text-4xl font-bold text-rose mb-4 uppercase tracking-wide">
                      {project.title}
                    </h4>

                    <p className="text-muted-foreground leading-relaxed mb-6 text-base md:text-lg">
                      {project.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <a
                        href={project.live}
                        className="px-6 py-3 bg-rose text-white rounded-xl font-medium hover:bg-rose/90 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live View
                      </a>
                      <a
                        href={project.github}
                        className="px-6 py-3 bg-card border border-border text-foreground rounded-xl font-medium hover:bg-secondary transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                      >
                        <Github className="w-4 h-4" />
                        Github
                      </a>
                    </div>

                    {/* Additional Links - Certificate & Journal */}
                    <div className="flex gap-6 mb-6">
                      <a
                        href={project.certificate}
                        className="flex items-center gap-2 text-sm text-lavender hover:text-rose transition-colors group"
                        title="View Certificate"
                      >
                        <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center group-hover:bg-rose/10 transition-colors">
                          <Award className="w-5 h-5" />
                        </div>
                        <span className="font-medium">Certificate</span>
                      </a>
                      <a
                        href={project.journal}
                        className="flex items-center gap-2 text-sm text-lavender hover:text-rose transition-colors group"
                        title="View Journal Paper"
                      >
                        <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center group-hover:bg-rose/10 transition-colors">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <span className="font-medium">Journal</span>
                      </a>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-4 py-2 bg-rose/20 border border-rose/30 rounded-xl text-rose font-semibold uppercase tracking-wide"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StackedCards;
