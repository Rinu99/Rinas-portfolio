"use client"

import { Briefcase, MapPin, Calendar } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      period: "01/2025 – Present",
      title: "Associate Consultant",
      company: "Infosys Ltd",
      location: "Trivandrum, India",
      highlights: [
        "Interacting with international clients to understand requirements and deliver tailored technical solutions.",
        "Bridging communication between business stakeholders and development teams to ensure project success.",
        "Ensure high-quality deliverables through continuous client feedback and iterative improvement.",
        "Manage project timelines, mitigate risks, and resolve issues under tight deadlines.",
      ],
    },
    {
      period: "04/2023 – 12/2024",
      title: "Senior Systems Engineer",
      company: "Infosys Ltd",
      location: "Trivandrum, India",
      highlights: [
        "Designed and developed RESTful APIs to support key features in e-commerce applications.",
        "Ensured smooth integration across system components.",
        "Tools used: Eclipse, Postman, RAD, VS Code, Git.",
      ],
    },
    {
      period: "11/2021 – 03/2023",
      title: "Systems Engineer",
      company: "Infosys Ltd",
      location: "Trivandrum, India",
      highlights: [
        "Specialized in performing sanity testing to guarantee the overall stability and usability of websites.",
        "Hands-on experience in HTML and CSS, contributing to the aesthetic appeal and user experience of e-commerce websites.",
      ],
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="mb-16 animate-fade-in-up">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Professional Experience</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
      </div>

      <div className="relative">
        {/* Vertical center line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary animate-pulse"></div>

        {/* Timeline items */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
              {/* Alternating left and right layout */}
              <div className={`flex ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"} gap-8 items-center`}>
                {/* Left/Right content area */}
                <div className="w-full md:w-1/2">
                  <div className="group relative bg-gradient-to-br from-card to-card/80 border border-border rounded-2xl p-8 hover:border-accent transition-all duration-500 hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-2 overflow-hidden">
                    {/* Animated background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Period badge */}
                      <div className="inline-flex items-center gap-2 mb-4">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-sm font-bold text-primary bg-primary/15 px-3 py-1 rounded-full">
                          {exp.period}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300 flex items-center gap-2">
                        <Briefcase className="w-6 h-6 text-accent" />
                        {exp.title}
                      </h3>

                      {/* Company and location */}
                      <p className="text-lg font-semibold text-accent mb-1">{exp.company}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>

                      {/* Divider */}
                      <div className="w-12 h-1 bg-gradient-to-r from-accent to-primary rounded-full mb-6 group-hover:w-full transition-all duration-500"></div>

                      {/* Highlights */}
                      <ul className="space-y-3">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-3 group/item">
                            <span className="text-accent font-bold flex-shrink-0 group-hover/item:text-primary transition-colors">
                              ✓
                            </span>
                            <span className="group-hover/item:text-foreground transition-colors">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Center timeline dot */}
                <div className="hidden md:flex w-full md:w-auto justify-center">
                  <div className="relative">
                    <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-full border-4 border-background shadow-lg animate-pulse"></div>
                    <div className="absolute inset-0 w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-full animate-ping opacity-20"></div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-full md:w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
