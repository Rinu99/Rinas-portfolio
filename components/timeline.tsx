"use client"

import { Card } from "@/components/ui/card"

const experiences = [
  {
    period: "01/2025 – Present",
    title: "Associate Consultant",
    company: "Infosys Ltd",
    location: "Trivandrum, India",
    highlights: [
      "Interacting with international clients to understand requirements and deliver tailored technical solutions",
      "Bridging communication between business stakeholders and development teams to ensure project success",
      "Ensure high-quality deliverables through continuous client feedback and iterative improvement",
      "Manage project timelines, mitigate risks, and resolve issues under tight deadlines",
    ],
  },
  {
    period: "04/2023 – 12/2024",
    title: "Senior Systems Engineer",
    company: "Infosys Ltd",
    location: "Trivandrum, India",
    highlights: [
      "Designed and developed RESTful APIs to support key features in e-commerce applications",
      "Ensured smooth integration across system components",
      "Tools used: Eclipse, Postman, RAD, VS Code, Git",
    ],
  },
  {
    period: "11/2021 – 03/2023",
    title: "Systems Engineer",
    company: "Infosys Ltd",
    location: "Trivandrum, India",
    highlights: [
      "Specialized in performing sanity testing to guarantee overall stability and usability of websites",
      "Hands-on experience in HTML and CSS, contributing to aesthetic appeal and user experience",
      "Worked on e-commerce website development and optimization",
    ],
  },
]

export function Timeline() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h2 className="text-3xl font-bold mb-12">Professional Experience</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent to-transparent transform sm:-translate-x-1/2"></div>

        {/* Timeline items */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative pl-8 sm:pl-0 ${index % 2 === 0 ? "sm:pr-1/2 sm:text-right" : "sm:ml-1/2 sm:pl-8"}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-accent border-4 border-background transform sm:left-1/2 sm:-translate-x-1/2"></div>

              {/* Content card */}
              <Card className="bg-card border-border p-6 hover:border-accent transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{exp.title}</h3>
                    <p className="text-sm text-accent">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground whitespace-nowrap ml-4">{exp.period}</span>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>

                <ul className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-foreground flex gap-3">
                      <span className="text-accent mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
