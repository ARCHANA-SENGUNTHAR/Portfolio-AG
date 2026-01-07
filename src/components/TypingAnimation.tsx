import { useState, useEffect } from "react";

const roles = [
  "MERN Stack Developer",
  "Java Programmer",
  "Figma Designer",
  "Technical Blogger",
  "Enthusiastic Coder",
];

const TypingAnimation = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseBeforeDelete = 2000;
    const pauseBeforeType = 500;

    if (!isDeleting && displayedText === currentRole) {
      // Pause before starting to delete
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseBeforeDelete);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayedText === "") {
      // Move to next role
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      const timeout = setTimeout(() => {}, pauseBeforeType);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <div className="h-8 flex items-center">
      <span className="text-xl md:text-2xl font-medium text-lavender">
        {displayedText}
      </span>
      <span className="w-0.5 h-6 md:h-7 bg-rose ml-1 animate-typing-cursor" />
    </div>
  );
};

export default TypingAnimation;
