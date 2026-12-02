
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Sun,
  Moon,
} from "lucide-react";

import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Internships", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certification" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    const dark =
      savedTheme === "dark" ||
      (!savedTheme &&
        document.documentElement.classList.contains("dark"));

    document.documentElement.classList.toggle("dark", dark);
    setIsDarkMode(dark);
  }, []);

  // Toggle Light / Dark Theme
  const toggleTheme = () => {
    const newTheme = !isDarkMode;

    setIsDarkMode(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  // Scroll Detection + Active Section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      let currentSection = "#hero";

      navItems.forEach((item) => {
        const section = document.querySelector(item.href);

        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 160) {
            currentSection = item.href;
          }
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling on mobile
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={cn(
          "fixed top-0 left-0 w-full z-50 font-mono",
          "border-b border-border/60 backdrop-blur-xl",
          "transition-all duration-300",
          isScrolled
            ? "py-3 bg-background/85 shadow-lg shadow-black/5"
            : "py-5 bg-background/50"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#hero"
            onClick={() => setActiveSection("#hero")}
            className="group relative flex items-center gap-1.5 text-xl sm:text-2xl font-bold tracking-tight"
          >
            <span className="text-foreground group-hover:text-purple-500 transition-colors duration-300">
              kaustubh
            </span>

            <span className="text-purple-500 dark:text-purple-400">
              .
            </span>

            <span className="text-purple-500 dark:text-purple-400 group-hover:text-foreground transition-colors duration-300">
              dev
            </span>

            <span className="absolute -top-1 -right-3 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.9)] group-hover:animate-ping" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">

            {navItems.map((item) => {
              const isActive = activeSection === item.href;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setActiveSection(item.href)}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium rounded-lg",
                    "transition-all duration-300 hover:bg-purple-500/5",
                    isActive
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-muted-foreground hover:text-purple-500 dark:hover:text-purple-400"
                  )}
                >
                  {item.name}

                  <span
                    className={cn(
                      "absolute bottom-0 left-3 right-3 h-[2px] rounded-full",
                      "bg-gradient-to-r from-purple-500 to-violet-400",
                      "transition-all duration-300",
                      isActive
                        ? "opacity-100 scale-x-100"
                        : "opacity-0 scale-x-0"
                    )}
                  />
                </a>
              );
            })}

          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">

            {/* Availability Indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full border border-purple-500/20 bg-purple-500/5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>

              <span className="text-xs text-muted-foreground">
                Available for work
              </span>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={
                isDarkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                isDarkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className={cn(
                "relative flex items-center justify-center",
                "w-10 h-10 rounded-xl",
                "border border-border bg-background/50",
                "hover:border-purple-500/50 hover:bg-purple-500/10",
                "transition-all duration-300",
                "hover:scale-105 active:scale-95"
              )}
            >
              {isDarkMode ? (
                <Sun
                  size={21}
                  className="text-yellow-400 transition-transform duration-500 hover:rotate-45"
                />
              ) : (
                <Moon
                  size={21}
                  className="text-purple-500 dark:text-purple-400 transition-transform duration-500 hover:-rotate-12"
                />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={cn(
                "lg:hidden relative z-[60] p-2 rounded-xl",
                "border border-border text-foreground",
                "hover:border-purple-500/50 hover:text-purple-500",
                "transition-all duration-300"
              )}
              aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          "bg-background/95 backdrop-blur-2xl",
          "transition-all duration-300",
          isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        )}
      >

        {/* Decorative Glow */}
        <div className="absolute top-1/4 -right-20 w-64 h-64 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

        <div className="relative h-full flex flex-col justify-center px-8 sm:px-16">

          {/* Menu Heading */}
          <div className="mb-10">

            <div className="flex items-center gap-2 text-purple-500 dark:text-purple-400 mb-4">
              <Sparkles size={16} />

              <span className="text-xs tracking-[0.3em] uppercase">
                Navigation
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Explore
              <span className="text-purple-500">.</span>
            </h2>

            <p className="text-sm text-muted-foreground mt-2">
              Get to know me and my work.
            </p>

          </div>

          {/* Navigation Links */}
          <div className="flex flex-col">

            {navItems.map((item, index) => {
              const isActive = activeSection === item.href;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveSection(item.href);
                  }}
                  style={{
                    transitionDelay: isMenuOpen
                      ? `${index * 50}ms`
                      : "0ms",
                  }}
                  className={cn(
                    "group flex items-center justify-between",
                    "py-4 border-b border-border/70",
                    "transition-all duration-300",
                    isMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  )}
                >
                  <div className="flex items-center gap-5">

                    <span className="text-xs text-purple-500/70 font-mono">
                      0{index + 1}
                    </span>

                    <span
                      className={cn(
                        "text-xl sm:text-2xl font-semibold transition-colors",
                        isActive
                          ? "text-purple-500 dark:text-purple-400"
                          : "text-foreground group-hover:text-purple-500"
                      )}
                    >
                      {item.name}
                    </span>

                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-muted-foreground group-hover:text-purple-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                  />

                </a>
              );
            })}

          </div>

          {/* Mobile Footer */}
          <div className="mt-12 flex items-center justify-between">

            <span className="text-xs text-muted-foreground">
              © 2026 Kaustubh Indulkar
            </span>

            <span className="text-xs text-purple-500 dark:text-purple-400">
              kaustubh.dev
            </span>

          </div>

        </div>
      </div>
    </>
  );
};
