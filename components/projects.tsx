import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    period: "12/2022 – 04/2024",
    title: "Automobile Parts E-commerce Portal",
    company: "A leading American automobile manufacturer",
    description: "E-commerce portal for Rewards point functionality and API development",
    highlights: [
      "Developed RESTful APIs for rewards point system",
      "Implemented e-commerce features for automotive parts",
      "Integrated payment and inventory management systems",
      "Optimized database queries for improved performance",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "SQL", "WebSphere Commerce"],
  },
  {
    period: "05/2024 – 12/2024",
    title: "Whirlpool ",
    description: "Migration",
    highlights: [
      "Migrated the existing microservice code to WCS",
      "Worked on different E-marketing spots in CMC, has well versed experience in using CMC Tool",
      "Resolved defects & implemented necessary fixes",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "SQL", "WebSphere Commerce"],
  }
]

export function Projects() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-border">
      <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Featured Projects</h2>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <Card
            key={index}
            className="bg-card border-border p-8 hover:border-accent hover:shadow-xl transition-all duration-300 group animate-fade-in-up"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-accent font-medium">{project.company}</p>
              </div>
              <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">{project.period}</span>
            </div>

            <p className="text-foreground mb-4">{project.description}</p>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-muted-foreground mb-3">Key Achievements</h4>
              <ul className="space-y-2">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="text-sm text-foreground flex gap-3 group/item">
                    <ArrowRight className="w-4 h-4 text-accent flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 transition-transform duration-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-xs bg-accent/10 text-accent font-medium hover:bg-accent/20 transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
