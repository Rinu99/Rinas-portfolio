import { MapPin, Sparkles, ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-sm font-medium text-accent">Welcome to my portfolio</span>
          </div>

          <div>
            <h2 className="text-6xl sm:text-7xl font-bold text-balance mb-6 leading-tight">
              Java WCS Developer &{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift">
                Consultant
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Associate Consultant with 3+ years of experience in Java development and e-commerce solutions. Specialized
              in full-stack development, client communication, and delivering scalable, high-quality applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 pt-8">
            <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
              <span>Calicut, India</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="w-3 h-3 rounded-full bg-accent animate-pulse-ring"></span>
              <span>Available for opportunities</span>
            </div>
          </div>

          <div className="pt-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 hover:scale-105"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="flex justify-center items-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative group">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>

            {/* Photo container with border */}
            <div className="relative w-80 h-80 rounded-2xl border-2 border-accent/30 overflow-hidden bg-black/40 backdrop-blur-md group-hover:border-accent/60 transition-all duration-100">
              <img
                src="/RINAS-1.jpg"
                alt="Muhammed Rinas"
                className="w-full h-110 object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
