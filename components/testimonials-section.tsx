"use client"

import { useState } from "react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Himanshu Singh Rawat",
      role: "Student",
      content: "Helped me convert scattered thoughts into actual study plans. My grades improved dramatically!",
      avatar: "👩‍🎓",
    },
    {
      name: "Kashvi Singh",
      role: "Founder",
      content: "My startup idea literally grew from a seed! The AI insights were invaluable for structuring my pitch.",
      avatar: "👨‍💼",
    },
    {
      name: "Meenakshi Chowdhary",
      role: "Designer",
      content:
        "The visualization feature is magical for brainstorming. It's like having a creative partner always available.",
      avatar: "👩‍🎨",
    },
  ]

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background pointer-events-none animate-gradient" />

      <div className="absolute top-20 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none animate-rotate-slow" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold text-foreground mb-4 text-balance animate-slide-in-down">
            Loved by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Thinkers & Creators
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-slide-in-down stagger-1">
            Join thousands who've transformed their thinking with MindGarden
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative glass rounded-2xl p-8 transition-all duration-500 hover:border-primary/80 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-4 animate-slide-in-down cursor-pointer ${
                hoveredIndex === index ? "scale-105" : "scale-100"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              </div>


              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />


              <div className="relative z-10 flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="text-xl group-hover:scale-125 transition-transform duration-300 animate-slide-in-down"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    ⭐
                  </span>
                ))}
              </div>


              <p className="relative z-10 text-foreground mb-6 leading-relaxed text-balance font-medium">
                {`"${testimonial.content}"`}
              </p>

 
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-2xl group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300 animate-scale-in">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
