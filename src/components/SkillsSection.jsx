
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Code2, Database, Terminal, Layers, Sparkles } from "lucide-react";

const skills = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 60, category: "frontend" },
  { name: "React", level: 80, category: "frontend" },
  { name: "TypeScript", level: 70, category: "frontend" },
  { name: "Tailwind CSS", level: 80, category: "frontend" },
  { name: "Next.js", level: 60, category: "frontend" },
  { name: "UI/UX Design", level: 95, category: "frontend" },

  // Backend
  { name: "Node.js", level: 70, category: "backend" },
  { name: "MySQL", level: 90, category: "backend" },
  { name: "MongoDB", level: 70, category: "backend" },

  // Programming Languages
  { name: "C", level: 85, category: "programming languages" },
  { name: "C++", level: 95, category: "programming languages" },
  { name: "Python", level: 70, category: "programming languages" },
  { name: "R Programming", level: 70, category: "programming languages" },

  // Tools
  { name: "Git/GitHub", level: 80, category: "tools & others" },
  { name: "Docker", level: 60, category: "tools & others" },
  { name: "VS Code", level: 95, category: "tools & others" },
  { name: "Linux", level: 60, category: "tools & others" },
  { name: "Data Analytics", level: 90, category: "tools & others" },
  { name: "Power BI", level: 80, category: "tools & others" },
  { name: "Tableau", level: 75, category: "tools & others" },
  { name: "AWS", level: 85, category: "tools & others" },
];

const categories = [
  "all",
  "frontend",
  "backend",
  "programming languages",
  "tools & others",
];

const categoryIcons = {
  frontend: Code2,
  backend: Database,
  "programming languages": Terminal,
  "tools & others": Layers,
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) =>
      activeCategory === "all" ||
      skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="py-24 px-4 relative bg-secondary/20 font-mono overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-primary text-sm mb-3">
            <Sparkles size={16} />
            MY TECHNICAL TOOLKIT
            <Sparkles size={16} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold">
            Skills & <span className="text-primary">Technologies</span>
          </h2>

          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm md:text-base">
            Technologies and tools I use to build, analyze,
            and transform ideas into practical solutions.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm border transition-all duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_hsl(var(--primary)/0.35)]"
                  : "bg-card/50 border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          key={activeCategory}
        >
          {filteredSkills.map((skill, index) => {
            const Icon = categoryIcons[skill.category];

            return (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_10px_35px_-15px_hsl(var(--primary)/0.5)] animate-[fade-in_0.4s_ease-out]"
              >
                {/* Card glow */}
                <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card Header */}
                <div className="flex items-start justify-between relative z-10">

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                        {skill.category}
                      </p>

                      <h3 className="font-semibold text-base">
                        {skill.name}
                      </h3>
                    </div>
                  </div>

                  <span className="text-2xl font-bold text-primary tabular-nums">
                    {skill.level}
                    <span className="text-sm">%</span>
                  </span>
                </div>

                {/* Progress */}
                <div className="mt-7 relative z-10">
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>Proficiency</span>
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary/60 via-primary to-purple-400 origin-left transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-muted-foreground text-xs">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Always learning. Always building.
        </div>

      </div>
    </section>
  );
};
