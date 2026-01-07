import { useEffect, useRef, useState } from "react";
import { User, GraduationCap, School, BookOpen, Pen, Palette, Music, Puzzle, Lightbulb, Sparkles } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    type: "College",
    name: "Sri Shakthi Institute of Engineering and Technology",
    degree: "B.Tech Information Technology",
    year: "2023 - Present",
    score: "CGPA: 9.48",
  },
  {
    icon: School,
    type: "HSC",
    name: "The Velammal International School",
    degree: "Higher Secondary",
    year: "2022 - 2023",
    score: "82.6%",
  },
  {
    icon: BookOpen,
    type: "SSLC",
    name: "The Velammal International School",
    degree: "Secondary School",
    year: "2021 - 2022",
    score: "93.2%",
  },
];

const hobbies = [
  { icon: Pen, label: "Writing technical blogs" },
  { icon: Palette, label: "Designing in Figma" },
  { icon: Music, label: "Listening to music" },
  { icon: Puzzle, label: "Solving puzzles" },
  { icon: Lightbulb, label: "Learning new tech" },
];

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-800 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}>
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              Get to Know Me
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Two Column Layout - Static, no sticky */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* LEFT HALF - About Me + Beyond the Code */}
            <div className="space-y-8">
              {/* About Me Description */}
              <div 
                className={`glass-card p-8 rounded-3xl transition-all duration-900 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
                style={{ transitionDelay: "0.1s" }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose to-lavender flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-playfair text-2xl font-semibold">Who Am I?</h4>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Hello! I'm <span className="text-foreground font-medium">Archana Gurusamy</span>, 
                    a passionate developer who loves creating beautiful and functional web experiences.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I specialize in full-stack development with a keen eye for design. 
                    When I'm not coding, you can find me exploring new technologies, 
                    writing technical blogs, or designing in Figma.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I believe in writing clean, maintainable code and building products 
                    that make a real difference in people's lives.
                  </p>
                  <p className="text-lavender leading-relaxed italic font-medium">
                    "Code is poetry, and I'm here to write verses that make a difference."
                  </p>
                </div>
              </div>

              {/* Beyond The Code Section */}
              <div 
                className={`glass-card p-8 rounded-3xl transition-all duration-900 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
                style={{ transitionDelay: "0.2s" }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-lavender to-olive flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-playfair text-2xl font-semibold">
                    Beyond The Code <span className="text-lavender">✨</span>
                  </h4>
                </div>
                <p className="text-muted-foreground mb-4 text-sm">
                  When I'm not building things, you'll find me...
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {hobbies.map((hobby) => (
                    <div
                      key={hobby.label}
                      className="group bg-secondary/50 p-3 rounded-xl flex items-center gap-3 hover:bg-secondary transition-all duration-300 border border-transparent hover:border-lavender/30"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                        <hobby.icon className="w-4 h-4 text-lavender" />
                      </div>
                      <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {hobby.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT HALF - Education */}
            <div 
              className={`glass-card p-8 rounded-3xl h-fit transition-all duration-900 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}
              style={{ transitionDelay: "0.3s" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-lavender to-olive flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-playfair text-2xl font-semibold">Education</h4>
              </div>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={edu.type}
                    className={`bg-secondary/50 p-5 rounded-2xl border border-border/50 hover:border-lavender/50 transition-all duration-500 hover:shadow-soft ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
                    style={{ transitionDelay: `${0.4 + index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center flex-shrink-0">
                        <edu.icon className="w-7 h-7 text-lavender" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs uppercase tracking-wider text-lavender font-semibold">
                          {edu.type}
                        </span>
                        <h5 className="font-medium text-foreground mt-1 text-lg">{edu.name}</h5>
                        <p className="text-sm text-muted-foreground mt-0.5">{edu.degree}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <p className="text-xs text-muted-foreground/70 flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-lavender/50"></span>
                            {edu.year}
                          </p>
                          <p className="text-xs text-lavender font-medium">
                            {edu.score}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;