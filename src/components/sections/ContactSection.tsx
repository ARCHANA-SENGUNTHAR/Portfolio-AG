import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "../ui/button";
import SocialIcons from "../SocialIcons";
import emailjs from '@emailjs/browser';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.error("EmailJS environment variables are missing");
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        subject: "New Contact Form Message",
      },
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
);


      alert('Message sent successfully! Thank you for reaching out. I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
    <section ref={sectionRef} id="contact" className="py-24 min-h-[calc(100vh-5rem)]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-800 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}>
            <h2 className="text-sm uppercase tracking-widest text-lavender mb-4">
              Get In Touch
            </h2>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
              Contact <span className="gradient-text">Me</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-rose to-lavender mx-auto rounded-full" />
          </div>

          {/* Contact Content */}
          <div 
            className={`glass-card p-6 sm:p-8 md:p-12 rounded-3xl transition-all duration-900 ease-out ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-16 scale-95"}`}
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="grid md:grid-cols-2 gap-12">
              {/* Left - Contact Info */}
              <div className="space-y-8 text-center md:text-left">
                <div>
                  <h4 className="font-playfair text-2xl font-semibold mb-4">
                    Let's work together
                  </h4>
                  <p className="text-muted-foreground">
                    I'm always open to discussing new projects, creative ideas, 
                    or opportunities to be part of your vision.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 break-all">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <Mail className="w-5 h-5 text-lavender" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a
                        href="mailto:archana.gurusamy.tech@gmail.com"
                        className="text-foreground hover:text-rose transition-colors break-all text-sm sm:text-base"
                      >
                        archana.gurusamy.tech@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-lavender" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-foreground">India</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-4">Find me on</p>
                  <SocialIcons />
                </div>
              </div>

              {/* Right - Contact Form */}
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter name here"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter mail here"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Your message..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender transition-all resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-rose to-lavender text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 pt-8 border-t border-border">
            <p className="font-calligraphy text-2xl gradient-text mb-2">
              Archana Gurusamy
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;