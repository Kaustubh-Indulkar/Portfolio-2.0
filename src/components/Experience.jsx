
import {
  ExternalLink,
  BriefcaseBusiness,
  CalendarDays,
  Award,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const internships = [
  {
    id: 1,
    title: "Data Analytics Process Automation Intern",
    organization: "Alteryx SparkED",
    duration: "January 2025 - March 2025",
    description:
      "Acquired hands-on experience in data preparation, cleansing, and workflow automation using Alteryx, gaining insights into business analytics and earning a certificate jointly issued by Alteryx, EduSkills, and AICTE.",
    image: "/projects/Internship 1.png",
    tags: ["Alteryx", "Data Analytics", "Process Automation"],
    demoUrl: "/projects/Internship 1.png",
  },
  {
    id: 2,
    title: "AI & Cloud Intern",
    organization: "Edunet Foundation",
    duration: "December 2023 - January 2024",
    description:
      "Built a content-based Movie Recommendation System using IBM Cloud and SkillsBuild resources, applying metadata-driven techniques to deliver personalized movie suggestions.",
    image: "/projects/Certificate.png",
    tags: ["IBM Cloud", "Python", "Machine Learning"],
    demoUrl: "/projects/Certificate.png",
  },
  {
    id: 3,
    title: "AWS AI-ML Virtual Internship Program",
    organization: "EduSkills",
    duration: "September 2023 - November 2023",
    description:
      "Gained hands-on experience in Artificial Intelligence and Machine Learning, leveraging AWS resources to enhance practical skills and contribute to project success.",
    image: "/projects/AWS Internship.jpeg",
    tags: ["AWS", "Artificial Intelligence", "Machine Learning"],
    demoUrl: "/projects/AWS Internship.jpeg",
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-4 relative font-mono overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-primary/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-primary/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <div className="flex items-center justify-center gap-2 text-primary text-sm mb-4">
            <Sparkles size={16} />
            PROFESSIONAL JOURNEY
            <Sparkles size={16} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            My <span className="text-primary">Experience</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            A journey of learning, practical exposure, and professional
            development through internships in data analytics,
            artificial intelligence, cloud computing, and automation.
          </p>

        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {internships.map((internship) => (
            <div
              key={internship.id}
              className="group relative flex flex-col bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_15px_40px_-15px_hsl(var(--primary)/0.45)]"
            >

              {/* Top Accent */}
              <div className="h-1 w-full bg-gradient-to-r from-primary/30 via-primary to-purple-400" />

              {/* Certificate Preview */}
              <div className="relative h-52 bg-secondary/30 overflow-hidden p-3">

                <img
                  src={internship.image}
                  alt={`${internship.title} certificate`}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />

                {/* Number */}
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-primary text-xs">
                  EXPERIENCE / {String(internship.id).padStart(2, "0")}
                </div>

                {/* Preview Link */}
                <a
                  href={internship.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${internship.title} certificate`}
                  className="absolute top-5 right-5 p-2.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <ArrowUpRight size={19} />
                </a>

              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">

                {/* Organization */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <BriefcaseBusiness size={17} />
                  </div>

                  <span className="text-sm font-semibold text-primary">
                    {internship.organization}
                  </span>
                </div>

                {/* Internship Title */}
                <h3 className="text-lg font-bold leading-snug mb-4 group-hover:text-primary transition-colors duration-300">
                  {internship.title}
                </h3>

                {/* Duration */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <CalendarDays size={15} className="text-primary shrink-0" />
                  {internship.duration}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {internship.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {internship.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] rounded-full border border-primary/20 bg-primary/5 text-muted-foreground group-hover:border-primary/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Certificate Button */}
                <a
                  href={internship.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-primary/30 bg-primary/5 text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Award size={17} />
                  View Certificate
                  <ExternalLink size={15} />
                </a>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />

            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Sparkles size={15} className="text-primary" />
            Every experience is another step forward.
          </p>
        </div>

      </div>
    </section>
  );
};
