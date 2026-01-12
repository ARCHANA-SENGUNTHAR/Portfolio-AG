import { useEffect, useRef, useState } from "react";
import {
  User,
  GraduationCap,
  School,
  BookOpen,
  Pen,
  Palette,
  Music,
  Puzzle,
  Lightbulb,
  Sparkles,
} from "lucide-react";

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
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.15 }
    );

    sectionRef.current && observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 overflow-x-hidden"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-800 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
            Get to Know Me
          </h2>
          <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            {/* Who Am I */}
            <div
              className={`glass-card p-6 sm:p-8 rounded-3xl transition-all duration-900 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose to-lavender flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-playfair text-2xl font-semibold">Who Am I?</h4>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hello! I'm{" "}
                  <span className="text-foreground font-medium">
                    Archana Gurusamy
                  </span>
                  , a passionate developer who loves creating beautiful and
                  functional web experiences.
                </p>
                <p>
                  I specialize in full-stack development with a keen eye for
                  design. When I'm not coding, I explore new technologies,
                  write blogs, or design in Figma.
                </p>
                <p>
                  I believe in writing clean, maintainable code and building
                  products that make a real difference.
                </p>
                <p className="text-lavender italic font-medium">
                  "Code is poetry, and I'm here to write verses that matter."
                </p>
              </div>
            </div>

            {/* Beyond the Code */}
            <div
              className={`glass-card p-6 sm:p-8 rounded-3xl transition-all duration-900 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-lavender to-olive flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-playfair text-2xl font-semibold">
                  Beyond The Code
                </h4>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {hobbies.map((hobby) => (
                  <div
                    key={hobby.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition border border-transparent hover:border-lavender/30"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center">
                      <hobby.icon className="w-4 h-4 text-lavender" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {hobby.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN – Education */}
          <div
            className={`glass-card p-6 sm:p-8 rounded-3xl h-fit transition-all duration-900 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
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
                  className="bg-secondary/50 p-5 rounded-2xl border border-border/50 hover:border-lavender/50 transition"
                >
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center flex-shrink-0">
                      <edu.icon className="w-7 h-7 text-lavender" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-lavender font-semibold">
                        {edu.type}
                      </span>
                      <h5 className="text-lg font-medium">{edu.name}</h5>
                      <p className="text-sm text-muted-foreground">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {edu.year} ·{" "}
                        <span className="text-lavender font-medium">
                          {edu.score}
                        </span>
                      </p>
                    </div>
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

export default AboutSection;
