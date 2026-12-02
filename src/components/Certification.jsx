
import {
  ExternalLink,
  Award,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const certification = [
  {
    id: 1,
    title: "Data Analytics Job Simulation",
    issuer: "Forage",
    image: "/projects/Certificate-1.png",
    demoUrl: "/projects/Certificate-1.png",
    category: "Data Analytics",
  },
  {
    id: 2,
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft & LinkedIn Learning",
    image: "/projects/Certificate-2.png",
    demoUrl: "/projects/Certificate-2.png",
    category: "Data Analytics",
  },
  {
    id: 3,
    title: "Introduction to Data Science Job Simulation",
    issuer: "Forage",
    image: "/projects/Certificate-3.png",
    demoUrl: "/projects/Certificate-3.png",
    category: "Data Science",
  },
  {
    id: 4,
    title: "Artificial Intelligence Primer Certification",
    issuer: "Infosys Springboard",
    image: "/projects/Certificate-4.png",
    demoUrl: "/projects/Certificate-4.png",
    category: "Artificial Intelligence",
  },
  {
    id: 5,
    title: "AWS Academy Data Engineering",
    issuer: "AWS Academy Graduate",
    image: "/projects/AWS Certificate.png",
    demoUrl: "/projects/AWS Certificate.png",
    category: "Data Engineering",
  },
  {
    id: 6,
    title: "C++ Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    image: "/projects/Certificate-6.png",
    demoUrl: "/projects/Certificate-6.png",
    category: "Programming",
  },
];

export const Certification = () => {
  return (
    <section
      id="certification"
      className="py-24 px-4 relative font-mono overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <div className="flex items-center justify-center gap-2 text-primary text-sm mb-4">
            <Sparkles size={16} />
            LEARNING & ACHIEVEMENTS
            <Sparkles size={16} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            My <span className="text-primary">Certifications</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            A collection of certifications and learning achievements
            reflecting my journey in data analytics, programming,
            artificial intelligence, and technology.
          </p>

          {/* Certificate Count */}
          <div className="flex justify-center mt-7">
            <div className="flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm">
              <Award size={16} />
              {certification.length} Verified Credentials
            </div>
          </div>

        </div>

        {/* Certificate Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {certification.map((certificate) => (
            <div
              key={certificate.id}
              className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card/60 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_15px_40px_-15px_hsl(var(--primary)/0.45)]"
            >

              {/* Top Accent */}
              <div className="h-1 w-full bg-gradient-to-r from-primary/30 via-primary to-purple-400 opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* Image Container */}
              <div className="relative h-56 bg-secondary/30 overflow-hidden p-4">

                {/* Image */}
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-60" />

                {/* Number */}
                <div className="absolute top-5 left-5 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-primary text-xs">
                  CERTIFICATE / {String(certificate.id).padStart(2, "0")}
                </div>

                {/* View Icon */}
                <a
                  href={certificate.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.title}`}
                  className="absolute top-5 right-5 p-2.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-primary opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  <ArrowUpRight size={19} />
                </a>

              </div>

              {/* Card Content */}
              <div className="p-6 relative">

                {/* Category */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <ShieldCheck size={17} />
                  </div>

                  <span className="text-xs text-primary tracking-wide">
                    {certificate.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold leading-snug mb-3 min-h-[3.5rem] group-hover:text-primary transition-colors duration-300">
                  {certificate.title}
                </h3>

                {/* Issuer */}
                <p className="text-sm text-muted-foreground mb-6">
                  Issued by {certificate.issuer}
                </p>

                {/* Button */}
                <a
                  href={certificate.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-primary/30 bg-primary/5 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  View Credential
                  <ExternalLink size={16} />
                </a>

              </div>

              {/* Bottom Glow */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />

            </div>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Sparkles size={15} className="text-primary" />
            Learning never stops. Every skill adds a new possibility.
          </p>
        </div>

      </div>
    </section>
  );
};
