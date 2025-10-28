import { Zap, Wrench, Users } from "lucide-react"

const skillCategories = [
  {
    category: "Technical",
    icon: Zap,
    skills: ["Java", "SQL", "RESTful APIs", "Spring Boot", "HTML/CSS", "Git"],
  },
  {
    category: "Tools & Platforms",
    icon: Wrench,
    skills: ["Eclipse", "Postman", "RAD", "VS Code", "WebSphere Commerce", "PTC Creo", "AutoCAD"],
  },
  {
    category: "Soft Skills",
    icon: Users,
    skills: ["Team Work", "Decision Making", "Client Communication", "Project Management", "Problem Solving"],
  },
]

export function Skills() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-border">
      <div className="mb-16 animate-fade-in-up">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Skills & Expertise</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <div
              key={index}
              className="bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/50 hover:border-accent/30 transition-all duration-300 rounded-2xl p-8 animate-fade-in-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {category.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/30 hover:scale-105 transition-all duration-300 cursor-default border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
