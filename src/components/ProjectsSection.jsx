
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Sparkles,
  Layers,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Content Generator",
    description:
      "Developed a full-stack AI content generation application using Next.js, React, Tailwind CSS, and TypeScript, integrating Gemini with Clerk authentication to generate high-quality content based on user prompts.",
    image: "/projects/InspireAI_ Neon Content Creation Hub.png",
    tags: ["React", "Tailwind CSS", "Next.js", "Clerk", "Gemini API"],
    demoUrl: "https://ai-content-generator-lemon.vercel.app/",
    githubUrl: "https://github.com/Kaustubh-Indulkar/AI-Content-Generator",
    type: "AI Application",
  },
  {
    id: 2,
    title: "EcomIQ AI-Powered Operational Intelligence Platform",
    description:
      "An AI-powered e-commerce intelligence platform that analyzes real-time operational data using Kafka, PySpark, and PostgreSQL. It enables users to investigate sales trends, identify root causes of business issues, and generate actionable insights through natural language queries.",
    image: "/projects/Ecom IQ Bot_ Real-Time Insights.png",
    tags: [
      "Python",
      "PySpark",
      "PostgreSQL",
      "FastAPI",
      "Apache Kafka",
      "Google Gemini",
    ],
    demoUrl:
      "https://github.com/Kaustubh-Indulkar/EcomIQ-AI-Powered-Operational-Intelligence-Platform-",
    githubUrl:
      "https://github.com/Kaustubh-Indulkar/EcomIQ-AI-Powered-Operational-Intelligence-Platform-",
    type: "Big Data & AI",
  },
  {
    id: 3,
    title: "Walmart – Automated Data Engineering Pipeline",
    description:
      "An automated data engineering pipeline built using Apache Airflow, dbt, and Databricks. It orchestrates data workflows, performs data transformations, and organizes datasets into structured layers to ensure reliable, scalable, and analytics-ready data.",
    image: "/projects/Walmart Data Engineering Dashboard.png",
    tags: [
      "Python",
      "Apache Airflow",
      "dbt",
      "Databricks",
      "SQL",
    ],
    demoUrl:
      "https://github.com/Kaustubh-Indulkar/Walmart_Airflow_DBT_Project",
    githubUrl:
      "https://github.com/Kaustubh-Indulkar/Walmart_Airflow_DBT_Project",
    type: "Data Engineering",
  },
];

export const ProjectsSection = () => {
  return (
    <section
      id="projects"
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
            SELECTED WORK
            <Sparkles size={16} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            A collection of projects where I combine programming,
            data engineering, and AI to solve practical problems
            and build meaningful solutions.
          </p>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_15px_40px_-15px_hsl(var(--primary)/0.45)]"
            >

              {/* Project Image */}
              <div className="relative h-52 overflow-hidden bg-secondary/30">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                {/* Project Number */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-primary text-xs">
                  PROJECT / {String(project.id).padStart(2, "0")}
                </div>

                {/* Project Type */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-white bg-background/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <Layers size={13} className="text-primary" />
                  {project.type}
                </div>

                {/* Hover Icon */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-background/80 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight size={19} />
                </div>

              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow">

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-full border border-primary/20 bg-primary/5 text-muted-foreground transition-colors duration-300 group-hover:border-primary/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold leading-snug mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-7 flex-grow">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border/50">

                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all duration-300"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="p-2.5 rounded-xl border border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <Github size={19} />
                  </a>

                </div>

              </div>

              {/* Bottom Hover Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />

            </div>
          ))}

        </div>

        {/* GitHub Footer */}
        <div className="mt-16 text-center">

          <p className="text-muted-foreground text-sm mb-5">
            Interested in exploring more of my work?
          </p>

          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Kaustubh-Indulkar"
          >
            <Github size={18} />
            Explore My GitHub
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>
    </section>
  );
};
