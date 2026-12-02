
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  ChartNoAxesCombined,
  ChartPie,
  BriefcaseBusiness,
  Sparkles,
  Code2,
  File,
} from "lucide-react";

const chartBars = [35, 55, 42, 75, 58, 88, 65, 100, 78, 92];

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 sm:px-8 py-28 font-mono overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-10 left-[-100px] w-96 h-96 bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-[-100px] w-96 h-96 bg-purple-500/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container max-w-6xl mx-auto relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE - INTRODUCTION */}
          <div className="space-y-7">

            {/* Availability */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-xs text-primary opacity-0 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              OPEN TO DATA ANALYST OPPORTUNITIES
            </div>

            {/* Heading */}
            <div className="space-y-3">

              <p className="text-primary text-sm tracking-[0.3em] opacity-0 animate-fade-in-delay-1">
                HELLO, I'M
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-tight tracking-tight opacity-0 animate-fade-in-delay-1">
                Kaustubh
                <br />
                <span className="text-gradient">
                  Indulkar.
                </span>
              </h1>

              <h2 className="text-xl sm:text-2xl font-semibold text-foreground/90 opacity-0 animate-fade-in-delay-2">
                Aspiring <span className="text-primary">Data Analyst</span>
              </h2>

            </div>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-8 max-w-xl opacity-0 animate-fade-in-delay-3">
              I turn raw data into meaningful insights and
              actionable business decisions. Passionate about
              exploring datasets, uncovering hidden patterns,
              building interactive dashboards, and transforming
              complex information into clear visual stories.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 opacity-0 animate-fade-in-delay-3">
              {["SQL", "Python", "Power BI", "Excel", "Tableau", "Data Analytics"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs border border-primary/30 bg-primary/5 text-primary hover:bg-primary/15 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-3 opacity-0 animate-fade-in-delay-4">

              <a
                href="#projects"
                className="cosmic-button inline-flex items-center justify-center gap-2"
              >
                <BriefcaseBusiness size={18} />
                View My Work
                <ArrowUpRight size={17} />
              </a>

               <a
                href="https://github.com/Kaustubh-Indulkar"
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-button inline-flex items-center justify-center gap-2"
              >
                GitHub <ArrowUpRight size={13} className="inline" />
              </a>
          

            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-3 text-muted-foreground opacity-0 animate-fade-in-delay-4">

             

           

            </div>

          </div>

          {/* RIGHT SIDE - ANALYTICS VISUAL */}
          <div className="relative opacity-0 animate-fade-in-delay-3">

            {/* Floating Top Label */}
            <div className="absolute -top-7 right-4 sm:right-8 z-20 px-4 py-2 bg-card border border-primary/30 rounded-xl shadow-lg shadow-primary/10">
              <div className="flex items-center gap-2 text-xs">
                <Sparkles size={14} className="text-primary" />
                <span>DATA INSIGHTS</span>
              </div>
            </div>

            {/* Dashboard Card */}
            <div className="relative bg-card/70 backdrop-blur-xl border border-primary/20 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-primary/10 hover:border-primary/50 transition-all duration-500">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    ANALYTICS WORKSPACE
                  </p>
                  <h3 className="text-lg font-bold">
                    Data Overview
                  </h3>
                </div>

                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <ChartNoAxesCombined size={23} />
                </div>
              </div>

              {/* Chart */}
              <div className="bg-secondary/30 rounded-2xl p-4 border border-border/40 mb-5">

                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs text-muted-foreground">
                    Data Visualization
                  </span>
                  <span className="text-xs text-primary">
                    LIVE ANALYTICS
                  </span>
                </div>

                <div className="flex items-end gap-2 h-36">
                  {chartBars.map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-primary/40 to-primary relative overflow-hidden transition-all duration-500 hover:opacity-70"
                      style={{
                        height: `${height}%`,
                        animation: `grow 1.5s ease-out ${index * 0.08}s both`,
                      }}
                    />
                  ))}
                </div>

                <div className="flex justify-between mt-3 text-[10px] text-muted-foreground">
                  <span>JAN</span>
                  <span>MAR</span>
                  <span>MAY</span>
                  <span>JUL</span>
                  <span>SEP</span>
                  <span>DEC</span>
                </div>

              </div>

              {/* Skill Cards */}
              <div className="grid grid-cols-2 gap-4">

                <div className="p-4 rounded-xl bg-secondary/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <Database size={21} className="text-primary mb-3" />
                  <h4 className="font-bold text-lg">SQL</h4>
                  <p className="text-xs text-muted-foreground">
                    Data Extraction
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-secondary/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <ChartPie size={21} className="text-primary mb-3" />
                  <h4 className="font-bold text-lg">Power BI</h4>
                  <p className="text-xs text-muted-foreground">
                    Data Visualization
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-secondary/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <Code2 size={21} className="text-primary mb-3" />
                  <h4 className="font-bold text-lg">Python</h4>
                  <p className="text-xs text-muted-foreground">
                    Data Analysis
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-secondary/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <BriefcaseBusiness size={21} className="text-primary mb-3" />
                  <h4 className="font-bold text-lg">Analytics</h4>
                  <p className="text-xs text-muted-foreground">
                    Business Insights
                  </p>
                </div>

              </div>

              {/* Bottom Message */}
              <div className="flex items-center gap-2 mt-6 text-xs text-muted-foreground">
                <Sparkles size={15} className="text-primary" />
                Turning information into impact.
              </div>

            </div>

            {/* Floating Decoration
            <div className="absolute -bottom-5 -left-5 p-4 bg-card border border-primary/30 rounded-2xl shadow-xl shadow-primary/10 hidden sm:block animate-bounce">
              <Database className="text-primary" size={25} />
            </div> */}

          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="text-xs tracking-widest">SCROLL TO EXPLORE</span>
        <ArrowDown className="h-5 w-5 text-primary animate-bounce" />
      </a>

    </section>
  );
};
