import { ExternalLink, Github, Folder, Sparkles, Code2 } from "lucide-react";
import { Button } from "../ui/button";
import ProjectCarousel from "./Projects/ProjectCarousel";

const majorProjects = [
  {
    title: "Javenture - MERN-Driven Interactive Coding & Assessment Platform",
    description: "A MERN-powered web application for students and developers to practice coding, attempt Java MCQs, and track performance. Features include secure authentication, real-time scoring, user analytics, a Java-themed responsive UI, and an admin dashboard for managing questions. Built with clean architecture, scalable backend APIs, and strong UI/UX principles.",
    tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/javenture-mern-assessment-platform",
    live: "",
    certificate: "",
    journal: "",
  },
  {
    title: "CareerMate - A MERN and AI Powered Journal for University Students",
    description: "A full-stack MERN application for university students to track daily progress, monitor habits, and maintain a structured learning routine. The platform allows users to write journals, view performance insights, track skills, and manage academic/coding goals through a clean and responsive UI. Built with secure authentication, scalable REST APIs, and a well-designed dashboard for productivity tracking.",
    tags: ["MongoDB", "Express", "React", "Node.js", "AI"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/CareerJournalWeb",
    live: "",
    certificate: "",
    journal: "",
  },
  {
    title: "HarmonyHub - Java Playlist Manager",
    description: "A Java-based playlist management system using MVC architecture, enabling creation, modification, and viewing of playlists with persistent storage. Implemented a structured DAO layer with JDBC for MySQL CRUD operations, and designed modular model, view, and controller components. Demonstrates strong understanding of Java OOP, database integration, and layered application design.",
    tags: ["Java", "MVC", "JDBC", "MySQL"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/PlayListManager-MVC",
    live: "",
    certificate: "",
    journal: "",
  },
];

const minorProjects = [
  {
    title: "Table of Wonders – Your Gateway to the Periodic Table of Elements",
    description: "A modern, engaging way to explore the elements — built for fast learning and scientific discovery. A beautifully designed learning companion for students, researchers, and professionals.",
    tags: ["React", "Education", "Web App"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/Table_of_Wonders",
    live: "https://table-of-wonders.netlify.app/",
  },
  {
    title: "Utsav Bharat – Discover India’s Festivals, Traditions & Heritage",
    description: "Welcome to Utsav Bharat, an interactive and visually engaging web application designed to help users explore India’s vibrant festivals, traditions, and cultural heritage. With a dynamic festival calendar, interactive cultural map, and regional highlights, Utsav Bharat brings India’s rich diversity to life in a fun, educational, and immersive way.",
    tags: ["React", "Culture", "Web App"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/utsav-bharat",
    live: "https://utsav-bharat.netlify.app/",
  },
  {
    title: "Startonomics — Visualizing the Startup Pulse of Asia",
    description: "🚀 'Empowering innovation through data, design, and storytelling.' 📖 About the Project Startonomics is an interactive web platform that visualizes how startups across Asia are shaping innovation, employment, and economic growth. Built by Deepika Selvaraj and Archana Gurusamy, 3rd-year B.Tech IT students at Sri Shakthi Institute of Engineering and Technology, Startonomics blends data, design, and technology to bring startup ecosystems to life.",
    tags: ["React", "Data Visualization", "Web App"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/startonomics",
    live: "https://startonomics.netlify.app/",
  },
  {
    title: "Global Genesis",
    description: "Global Genesis is a modern web platform that showcases open-source innovation across FinTech, DeFi, AI Forecasting, Financial Inclusion, and Policy Analytics. It helps developers, researchers, and policymakers explore impactful projects through a visually engaging and well-organized interface.",
    tags: ["React", "FinTech", "Web App"],
    github: "https://github.com/ARCHANA-SENGUNTHAR/global-genesis",
    live: "",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              What I've Built
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Creations</span> 🎨
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Major Projects - Stacked Cards */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-lavender" />
              </div>
              <h4 className="font-playfair text-2xl font-semibold">Major Projects</h4>
            </div>

            <ProjectCarousel projects={majorProjects} />
          </div>

          {/* Minor Projects */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lavender/20 to-olive/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-lavender" />
              </div>
              <h4 className="font-playfair text-2xl font-semibold">Minor Projects</h4>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {minorProjects.map((project) => (
                <div
                  key={project.title}
                  className="glass-card p-5 rounded-2xl group hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Folder className="w-8 h-8 text-lavender" />
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.live}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <h5 className="font-medium text-foreground mb-2 group-hover:text-rose transition-colors">
                    {project.title}
                  </h5>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 bg-secondary rounded-full text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* View All Projects Button */}
          <div className="text-center">
            <Button
              variant="outline"
              className="border-lavender/50 hover:bg-lavender/10 hover:border-lavender group"
              onClick={() => window.open("https://github.com/ARCHANA-SENGUNTHAR", "_blank")}
            >
              View All Projects on GitHub
              <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
