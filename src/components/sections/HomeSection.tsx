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
        min-h-[110vh]
        flex items-center
        pt-32 pb-40
        relative
        overflow-visible
      "
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT – ALIGNED WITH ABOUT SECTION */}
          <div className="space-y-8 max-w-xl text-center lg:text-left">
            <div className="space-y-3 animate-fade-in-up">
              <p className="text-3xl md:text-4xl font-semibold text-lavender">
                <span className="text-rose">✨</span> Hi, I’m
              </p>

              <h1 className="
                font-playfair font-bold gradient-text text-shadow-soft
                text-5xl md:text-6xl lg:text-6xl whitespace-nowrap
              ">
                Archana Gurusamy
              </h1>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <TypingAnimation />
            </div>

            <div
              className="space-y-2 text-muted-foreground animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <p className="text-lg">
                <span className="text-rose font-medium">I love to code</span> ·{" "}
                <span className="text-lavender font-medium">I love to solve</span> ·{" "}
                <span className="text-dusty-pink font-medium">I like to write</span>
              </p>

              <p className="text-base">
                Passionate about crafting beautiful digital experiences and solving
                complex problems through elegant code.
              </p>
            </div>

            <div
              className="flex justify-center lg:justify-start animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <SocialIcons />
            </div>

            <div
              className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <Button
                asChild
                size="lg"
                className="
                  bg-gradient-to-r from-rose to-lavender
                  hover:opacity-90 hover:scale-105
                  transition-all duration-300 shadow-soft
                "
              >
                <a
                  href="https://www.linkedin.com/in/archanagurusamy/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Let’s Connect
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="
                  border-lavender/50 hover:bg-lavender/10
                  hover:border-lavender hover:scale-105
                  transition-all duration-300
                "
              >
                <a
                  href="https://drive.google.com/file/d/1VBKFVBoWseMDDUdRgoJ_CVmJdpqoiA-b/view"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Resume
                </a>
              </Button>
            </div>
          </div>

          {/* RIGHT CONTENT – AVATAR (FULLY VISIBLE) */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative h-[460px] flex items-center">
              <svg
                viewBox="0 0 360 360"
                className="w-80 h-80 lg:w-[22rem] lg:h-[22rem] animate-bounce-gentle"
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

                <path
                  id="topTextCurve"
                  d="M 180,25 A 155,155 0 1,1 179.9,25"
                  fill="none"
                />

                <text
                  fontSize="14"
                  fill="rgb(162, 89, 255)"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  <textPath href="#topTextCurve" startOffset="25%">
                    LOOKING FORWARD TO CONNECT
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeSection;
