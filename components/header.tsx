"use client"

import { Mail, Phone, Linkedin } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border border-white/10 animate-fade-in-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Muhammed Rinas
            </h1>
            <p className="text-xs text-muted-foreground tracking-widest uppercase">Associate Consultant</p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:inforinas99@gmail.com"
              className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+919562545416"
              className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/rinas0090"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
