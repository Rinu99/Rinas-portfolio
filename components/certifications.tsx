import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"

const certifications = [
  {
    title: "Infosys Certified Javascript Developer",
    issuer: "Infosys",
    icon: Award,
  },
  {
    title: "Infosys Certified Spring Boot Developer",
    issuer: "Infosys",
    icon: Award,
  },
  {
    title: "Infosys Certified IBM WebSphere Commerce Developer",
    issuer: "Infosys",
    icon: Award,
  },
]

export function Certifications() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-border">
      <h2 className="text-3xl font-bold mb-12 animate-fade-in-up">Certifications</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certifications.map((cert, index) => {
          const IconComponent = cert.icon
          return (
            <Card
              key={index}
              className="bg-card border-border p-6 flex flex-col items-center text-center hover:border-accent hover:shadow-lg transition-all duration-300 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <IconComponent className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                {cert.title}
              </h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
