
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      setIsSubmitting(false);
      e.target.reset();
    }, 1500);
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "kaustubhindulkar98@gmail.com",
      href: "mailto:kaustubhindulkar98@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 8605472252",
      href: "tel:+918605472252",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Pune, Maharashtra, India",
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/kaustubh-indulkar-5aa334288/",
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: "https://x.com/Kaustubh02603?t=mW6ohOGGkDB4uPeIzz2wow&s=08",
      label: "Twitter",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/kaustubh_indulkar_/",
      label: "Instagram",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 bg-transparent text-foreground font-mono overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <span className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-500 dark:text-purple-400 text-xs tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Let's Connect
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 text-foreground">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-violet-400 dark:from-purple-400 dark:to-violet-300">
              Touch
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-7">
            Have a project in mind or looking for a data enthusiast
            to join your team? Feel free to reach out. I'm always
            open to discussing new opportunities and collaborations.
          </p>
        </div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT SIDE */}
          <div className="space-y-8">

            <div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-foreground">
                Contact Information
              </h3>

              <p className="text-muted-foreground text-sm leading-7">
                Feel free to connect with me through any of the
                following platforms. I'm always happy to hear from you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">

              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex items-center gap-5 p-5 rounded-xl border border-border bg-card/20 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-500 dark:text-purple-400 group-hover:bg-purple-500/20 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                        {item.title}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm sm:text-base text-foreground font-medium hover:text-purple-500 dark:hover:text-purple-400 transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base text-foreground font-medium">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Social Links */}
            <div className="pt-4">

              <h4 className="text-sm font-semibold text-foreground mb-5 tracking-wider">
                CONNECT WITH ME
              </h4>

              <div className="flex gap-4">

                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-12 h-12 flex items-center justify-center rounded-xl border border-border bg-card/20 text-muted-foreground hover:text-purple-500 dark:hover:text-purple-400 hover:border-purple-500/50 hover:bg-purple-500/10 hover:-translate-y-1 transition-all duration-300"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}

              </div>
            </div>

            {/* Availability */}
            <div className="p-5 rounded-xl border border-purple-500/20 bg-purple-500/5 hover:border-purple-500/40 transition-all duration-300">

              <div className="flex items-center gap-3 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                <span className="text-sm text-purple-600 dark:text-purple-300 font-semibold">
                  Open to Opportunities
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-6">
                Currently exploring opportunities in Data Analytics,
                Data Engineering, and Business Intelligence.
              </p>

            </div>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="relative">

            <div className="h-full p-6 sm:p-8 rounded-2xl border border-border bg-card/20 hover:border-purple-500/30 transition-all duration-300">

              {/* Form Heading */}
              <div className="mb-8">

                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 dark:text-purple-400 mb-5">
                  <Send size={22} />
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-foreground">
                  Send a Message
                </h3>

                <p className="text-muted-foreground text-sm leading-6">
                  Have something to discuss? Drop me a message
                  and let's start a conversation.
                </p>

              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-foreground mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Enter your name..."
                    className="w-full px-4 py-3.5 rounded-xl border border-input bg-background/40 text-foreground text-sm placeholder:text-muted-foreground outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-foreground mb-2"
                  >
                    Your Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@gmail.com"
                    className="w-full px-4 py-3.5 rounded-xl border border-input bg-background/40 text-foreground text-sm placeholder:text-muted-foreground outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-foreground mb-2"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Hello, I'd like to talk about..."
                    className="w-full px-4 py-3.5 rounded-xl border border-input bg-background/40 text-foreground text-sm placeholder:text-muted-foreground outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={17} />
                </button>

              </form>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">

          <p className="text-xs text-muted-foreground">
            Designed & Built with{" "}
            <span className="text-purple-500 dark:text-purple-400">♥</span>
            {" "}by{" "}
            <span className="text-purple-500 dark:text-purple-400 font-semibold">
              Kaustubh Indulkar
            </span>
          </p>

        </div>

      </div>
    </section>
  );
};
