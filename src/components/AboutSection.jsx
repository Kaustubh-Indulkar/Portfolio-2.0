
import {
  File,
  Linkedin,
  School,
  University,
  Building,
  Building2,
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  MapPin,
  Sparkles,
  ExternalLink,
  Award,
} from "lucide-react";

const education = [
  {
    id: 1,
    title: "Post Graduate Certificate Programme in Big Data Analytics",
    subtitle: "PGCP-BDA",
    year: "2026",
    institution: "Centre for Development of Advanced Computing (C-DAC), Mumbai",
    score: "Percentage: 68.00%",
    icon: Building2,
    highlight: true,
  },
  {
    id: 2,
    title: "Bachelor of Engineering",
    subtitle: "Information Technology",
    year: "2021 - 2025",
    institution: "PES Modern College of Engineering, Pune",
    score: "CGPA: 7.55",
    icon: University,
  },
  {
    id: 3,
    title: "12th HSC",
    subtitle: "Higher Secondary Certificate",
    year: "2019 - 2021",
    institution: "Cambridge Junior College, Pune",
    score: "Percentage: 76.67%",
    icon: Building,
  },
  {
    id: 4,
    title: "10th SSC",
    subtitle: "Secondary School Certificate",
    year: "2019",
    institution: "Priyadarshani High School, Pune",
    score: "Percentage: 78.8%",
    icon: School,
  },
];

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 relative font-mono overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-primary/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-primary/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-primary text-sm mb-4">
            <Sparkles size={16} />
            GET TO KNOW ME
            <Sparkles size={16} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold">
            About <span className="text-primary">Me</span>
          </h2>

          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm md:text-base">
            A little about my background, education, and journey
            towards becoming a data professional.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">

          {/* LEFT - PROFILE CARD */}
          <div className="relative">
            <div className="bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-7 md:p-8 card-hover relative overflow-hidden">

              {/* Decorative Glow */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary/15 blur-[80px] rounded-full" />

              <div className="relative z-10">

                {/* Profile Icon */}
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                  <GraduationCap
                    size={32}
                    className="text-primary"
                  />
                </div>

                <span className="text-primary text-xs font-semibold tracking-widest">
                  HELLO, I'M
                </span>

                <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-2">
                  Kaustubh Indulkar
                </h3>

                <p className="text-primary font-semibold text-sm mb-6">
                  Aspiring Data Analyst
                </p>

                <div className="h-[2px] w-16 bg-primary rounded-full mb-6" />

                <p className="text-muted-foreground text-sm leading-7">
                  I enjoy transforming raw data into meaningful
                  insights that drive better decisions. With hands-on
                  experience in SQL, Python, Power BI, and data
                  analytics, I specialize in data cleaning,
                  exploratory analysis, uncovering trends, and
                  building interactive dashboards.

                  <br /><br />

                  I'm passionate about solving real-world problems
                  through data and turning complex information
                  into clear, actionable insights.
                </p>

                {/* Quick Highlights */}
                <div className="grid grid-cols-2 gap-3 mt-8">

                  <div className="bg-secondary/50 rounded-xl p-4 border border-border/40">
                    <Award size={20} className="text-primary mb-2" />
                    <h4 className="font-bold text-lg">4</h4>
                    <p className="text-xs text-muted-foreground">
                      Education Milestones
                    </p>
                  </div>

                  <div className="bg-secondary/50 rounded-xl p-4 border border-border/40">
                    <BriefcaseBusiness size={20} className="text-primary mb-2" />
                    <h4 className="font-bold text-lg">Data</h4>
                    <p className="text-xs text-muted-foreground">
                      Career Focus
                    </p>
                  </div>

                </div>

                {/* Social Buttons */}
                <div className="flex flex-col gap-3 mt-8">

                  <a
                    href="https://www.linkedin.com/in/kaustubh-indulkar-5aa334288/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cosmic-button w-full inline-flex items-center justify-center gap-2"
                  >
                    <Linkedin size={18} />
                    LinkedIn Profile
                    <ExternalLink size={15} />
                  </a>

                  <a
                    href="/projects/Kaustubh_Indulkar_Resume (1).pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-5 py-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
                  >
                    <File size={18} />
                    Download Resume
                  </a>

                </div>

              </div>
            </div>
          </div>

          {/* RIGHT - EDUCATION TIMELINE */}
          <div className="relative">

            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <GraduationCap className="text-primary" size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Education <span className="text-primary">Journey</span>
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  My academic background
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-8 space-y-6">

              {/* Vertical Line */}
              <div className="absolute left-[11px] top-3 bottom-6 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-primary/10" />

              {education.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="relative group"
                  >

                    {/* Timeline Dot */}
                    <div className="absolute -left-8 top-7 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 group-hover:scale-125 transition-transform duration-300">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>

                    {/* Education Card */}
                    <div
                      className={`relative p-5 md:p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-15px_hsl(var(--primary)/0.5)]
                      ${
                        item.highlight
                          ? "bg-primary/5 border-primary/40"
                          : "bg-card/60 border-border/50 hover:border-primary/40"
                      }`}
                    >

                      {/* Latest Badge */}
                      {item.highlight && (
                        <div className="absolute top-4 right-4">
                          <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30 font-semibold">
                            LATEST
                          </span>
                        </div>
                      )}

                      <div className="flex items-start gap-4">

                        {/* Icon */}
                        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                          <Icon size={23} className="text-primary" />
                        </div>

                        {/* Details */}
                        <div className="min-w-0 flex-1">

                          {/* Year */}
                          <div className="flex items-center gap-2 text-primary text-xs font-semibold mb-3">
                            <CalendarDays size={14} />
                            {item.year}
                          </div>

                          <h4 className="font-bold text-base md:text-lg leading-snug mb-1">
                            {item.title}
                          </h4>

                          <p className="text-sm text-primary/90 mb-3">
                            {item.subtitle}
                          </p>

                          <div className="flex items-start gap-2 text-muted-foreground text-xs leading-relaxed mb-3">
                            <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                            <span>{item.institution}</span>
                          </div>

                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/70 border border-border/50 text-xs font-semibold">
                            <Award size={14} className="text-primary" />
                            {item.score}
                          </div>

                        </div>
                      </div>

                      {/* Bottom Accent */}
                      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500 rounded-full" />

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
