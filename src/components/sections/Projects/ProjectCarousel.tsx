import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Award, BookOpen, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  certificate?: string;
  journal?: string;
  image?: string;
}

interface ProjectCarouselProps {
  projects: Project[];
}

const ProjectCarousel = ({ projects }: ProjectCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setTimeout(() => setIsAnimating(false), 700);
  }, [projects.length, isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setTimeout(() => setIsAnimating(false), 700);
  }, [projects.length, isAnimating]);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 700);
  };

  // Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 2000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const project = projects[currentIndex];

  return (
    <div
      className="relative w-full max-w-4xl mx-auto"
    >
      {/* Main Carousel Container */}
      <div className="relative overflow-hidden rounded-3xl glass-card">
        {/* Project Slide */}
        <div
          key={currentIndex}
          className={`transition-all duration-700 ease-out ${
            isAnimating ? "animate-carousel-bounce" : ""
          }`}
        >
          {/* Project Image */}
          <div className="relative h-48 md:h-64 bg-gradient-to-br from-lavender/20 to-rose/20 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent z-10" />
            <div className="text-6xl md:text-8xl font-playfair font-bold gradient-text opacity-30">
              {String(currentIndex + 1).padStart(2, "0")}
            </div>
          </div>

          {/* Project Content */}
          <div className="p-6 md:p-8 space-y-4">
            <h3 className="font-playfair text-xl md:text-2xl font-bold text-foreground">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm md:text-base line-clamp-3">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-secondary rounded-full text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons - GitHub, Journal, Certificate order */}
            <div className="flex flex-wrap gap-3 pt-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-sm text-foreground"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              )}
              {project.journal && (
                <a
                  href={project.journal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose/20 hover:bg-rose/30 transition-colors text-sm text-foreground"
                >
                  <BookOpen className="w-4 h-4 text-rose" />
                  View Journal
                </a>
              )}
              {project.certificate && (
                <a
                  href={project.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-lavender/20 hover:bg-lavender/30 transition-colors text-sm text-foreground"
                >
                  <Award className="w-4 h-4 text-lavender" />
                  View Certificate
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:bg-lavender/20 transition-colors z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:bg-lavender/20 transition-colors z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-lavender w-8"
                : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectCarousel;