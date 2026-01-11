import { Trophy, Medal, Star, Award } from "lucide-react";

const achievements = [
  {
    icon: Medal,
    title: "CodeChef Gold Badge",
    description: "Earned the Problem Solver - Silver Badge on CodeChef for solving 500+ coding problems.",
    year: "2026",
  },
  {
    icon: Trophy,
    title: "Top 25 - BrainDead Revelation 25",
    description: "Selected among the Top 25 teams in BrainDead - Revelation 25, a national-level ML/AI hackathon organized by IIEST Shibpur, competing against teams from leading institutes.",
    year: "2025",
  },
  {
    icon: Medal,
    title: "Top 200 - Paranox 2.0",
    description: "Selected among the Top 200 teams in Paranox 2.0, a 3-months national-level Innovation hackathon organized by Tech X Ninjas.",
    year: "2024",
  },
  {
    icon: Award,
    title: "Academic Excellence Award",
    description: "Received the 'Academic Excellence' Award for outstanding academic excellence from Sri Shakthi Institute of Engineering and Technology.",
    year: "2024",
  },
  {
    icon: Star,
    title: "Top 2% - IIT Kharagpur Java Course",
    description: "Ranked in the Top 2% nationally in the 'Programming in Java' course by IIT Kharagpur, scoring 90% and awarded the Gold Elite Badge.",
    year: "2024",
  },
  {
    icon: Medal,
    title: "CodeChef Silver Badge",
    description: "Earned the Problem Solver - Silver Badge on CodeChef for solving 250+ coding problems.",
    year: "2024",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              Recognition
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Achievements</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Achievements List */}
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className="glass-card p-6 rounded-2xl flex items-start gap-6 group hover:shadow-soft transition-all duration-300"
              >
                <div className="w-14 h-14 flex-shrink-0 rounded-2xl bg-gradient-to-br from-rose/20 to-lavender/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <achievement.icon className="w-7 h-7 text-lavender" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-playfair text-xl font-semibold group-hover:text-rose transition-colors">
                      {achievement.title}
                    </h4>
                    <span className="text-sm text-muted-foreground">
                      {achievement.year}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
