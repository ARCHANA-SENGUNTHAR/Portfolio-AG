import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/archanagurusamy/",
    color: "hover:text-[#0A66C2] hover:bg-[#0A66C2]/10",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/ARCHANA-SENGUNTHAR",
    color: "hover:text-foreground hover:bg-foreground/10",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:archana.gurusamy@example.com",
    color: "hover:text-rose hover:bg-rose/10",
  },
];

const SocialIcons = () => {
  return (
    <div className="flex items-center gap-4">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target={social.name !== "Email" ? "_blank" : undefined}
          rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
          className={`p-3 rounded-full bg-secondary/50 text-muted-foreground transition-all duration-300 ${social.color} hover:scale-110 hover:shadow-soft`}
          aria-label={social.name}
        >
          <social.icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
