"use client"

import type React from "react"

import { Mail, Phone, Linkedin, MapPin, ArrowRight, Send, CheckCircle } from "lucide-react"
import { useState } from "react"

export function Contact() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const contactMethods = [
    {
      id: "email",
      icon: Mail,
      label: "Email",
      value: "inforinas99@gmail.com",
      href: "mailto:inforinas99@gmail.com",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: "phone",
      icon: Phone,
      label: "Phone",
      value: "+91 9562 545 416",
      href: "tel:+919562545416",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "location",
      icon: MapPin,
      label: "Location",
      value: "Calicut, India",
      href: "#",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "linkedin",
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/rinas0090",
      href: "https://linkedin.com/in/rinas0090",
      color: "from-indigo-500 to-purple-500",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate form submission (replace with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } catch (error) {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      {/* Background gradient elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Header Section */}
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
          Let's Connect
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I'm always open to discussing new opportunities, projects, and ideas. Let's create something amazing together!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Contact Form */}
        <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="relative group h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
            <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 h-full hover:border-white/20 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 text-white">Send me a message</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input */}
                <div className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all duration-300"
                  />
                </div>

                {/* Email Input */}
                <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all duration-300"
                  />
                </div>

                {/* Subject Input */}
                <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project Inquiry"
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all duration-300"
                  />
                </div>

                {/* Message Textarea */}
                <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group/btn flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-muted disabled:to-muted text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 disabled:shadow-none"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : submitStatus === "success" ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="space-y-6">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <div
                key={method.id}
                className="animate-fade-in"
                style={{ animationDelay: `${0.15 + index * 0.1}s` }}
                onMouseEnter={() => setHoveredCard(method.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <a
                  href={method.href}
                  target={method.id === "linkedin" ? "_blank" : undefined}
                  rel={method.id === "linkedin" ? "noopener noreferrer" : undefined}
                  className="group relative block"
                >
                  {/* Gradient background on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${method.color} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>

                  {/* Card */}
                  <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 group-hover:border-white/20 rounded-xl p-6 transition-all duration-300 flex items-center gap-4">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${method.color} p-2.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-full h-full text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-muted-foreground mb-1">{method.label}</p>
                      <p className="text-base font-semibold text-white group-hover:text-emerald-400 transition-colors duration-300 break-all">
                        {method.value}
                      </p>
                    </div>

                    {/* Arrow indicator */}
                    <ArrowRight className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0" />
                  </div>
                </a>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2025 Muhammed Rinas. All rights reserved.</p>
      </div>
    </section>
  )
}
