import { ArrowRight, FileText } from "lucide-react";
import TypingAnimation from "../TypingAnimation";
import SocialIcons from "../SocialIcons";
import { Button } from "../ui/button";
import avatarImage from "@/assets/avatar-developer.png";

const HomeSection = () => {
  return (
    <section
      id="home"
      className="
        relative
        flex items-center
        pt-28 md:pt-32
        pb-24
        min-h-screen
        overflow-hidden
      "
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8 max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="space-y-3">
              <p className="text-2xl md:text-3xl font-semibold text-lavender">
                <span className="text-rose"></span> Hi, I’m
              </p>

              <h1 className="
                font-playfair font-bold gradient-text
                text-4xl sm:text-5xl md:text-6xl
              ">
                Archana Gurusamy
              </h1>
            </div>

            <div className="flex justify-center lg:justify-start">
              <TypingAnimation />
            </div>
            
            <div className="space-y-2 text-muted-foreground">
              <p className="text-base md:text-lg">
                <span className="text-rose font-medium">I love to code</span> ·{" "}
                <span className="text-lavender font-medium">I love to solve</span> ·{" "}
                <span className="text-dusty-pink font-medium">I like to write</span>
              </p>

              <p className="text-sm md:text-base">
                Passionate about crafting beautiful digital experiences and solving
                complex problems through elegant code.
              </p>
            </div>

            <div className="flex justify-center lg:justify-start">
              <SocialIcons />
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-rose to-lavender"
              >
                <a
                  href="https://www.linkedin.com/in/archanagurusamy/"
                  target="_blank"
                >
                  Let’s Connect
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>

              <Button asChild variant="outline" size="lg">
                <a
                  href="https://drive.google.com/file/d/16L0rC3n5gYKZ87yFqpBX6qCxv2b5zS3L/view?usp=sharing"
                  target="_blank"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Resume
                </a>
              </Button>
            </div>
          </div>

          {/* RIGHT CONTENT – AVATAR */}
          <div className="flex justify-center lg:justify-end">
            <svg
              viewBox="0 0 360 360"
              className="
                w-64 h-64
                sm:w-72 sm:h-72
                md:w-80 md:h-80
                lg:w-[24rem] lg:h-[24rem]
              "
            >
              <defs>
                <pattern
                  id="avatarPattern"
                  patternUnits="userSpaceOnUse"
                  width="300"
                  height="300"
                  x="30"
                  y="30"
                >
                  <image href={avatarImage} width="300" height="300" />
                </pattern>

                <linearGradient id="avatarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,107,129,0.2)" />
                  <stop offset="100%" stopColor="rgba(162,89,255,0.2)" />
                </linearGradient>
              </defs>

              <circle cx="180" cy="180" r="165" fill="url(#avatarGradient)" />
              <circle
                cx="180"
                cy="180"
                r="155"
                fill="url(#avatarPattern)"
                stroke="rgba(162,89,255,0.35)"
                strokeWidth="2"
              />
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeSection;
