"use client"

import { useRef, useEffect, useState } from "react"

export function FeaturesSection() {
  const features = [
    {
      icon: "🌱",
      title: "Seed to Idea Conversion",
      description: "Drop a thought seed and let AI grow it into a complete idea with structured insights.",
    },
    {
      icon: "🌳",
      title: "Growth Visualization",
      description: "Watch ideas turn into trees through dynamic growth animations and interactive trees.",
    },
    {
      icon: "🌿",
      title: "Branches & Action Steps",
      description: "Every tree grows branches—your personalized action steps with AI guidance.",
    },
    {
      icon: "🏡",
      title: "Idea Garden Dashboard",
      description: "Manage and nurture all your ideas in one peaceful, organized space.",
    },
  ]

  const { ref, inView } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-accent/5 pointer-events-none" />

      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/15 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent/15 rounded-full blur-3xl pointer-events-none animate-blob" />
      <div
        className="absolute top-1/2 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none animate-scale-bounce"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold text-foreground mb-4 text-balance animate-slide-in-down">
            Features That Help Your Ideas{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Bloom</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance animate-slide-in-down stagger-1">
            Experience the complete idea transformation journey with AI-powered insights and interactive visualizations
          </p>
        </div>

        {/* Features Grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 cursor-pointer overflow-hidden ${
                inView ? "animate-slide-in-down" : "opacity-0"
              }`}
              style={{ animationDelay: inView ? `${index * 0.15}s` : "0s" }}
            >
              {/* Animated gradient border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              </div>

              {/* Animated background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              {/* Icon with enhanced animation */}
              <div className="relative z-10 text-5xl mb-6 group-hover:scale-150 group-hover:animate-bounce-subtle transition-all duration-300 inline-block">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="relative z-10 text-xl font-bold text-foreground mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
                {feature.title}
              </h3>
              <p className="relative z-10 text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                {feature.description}
              </p>

              {/* Corner decoration */}
              <div className="absolute bottom-4 right-4 w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function useIntersectionObserver(options: any) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (options?.triggerOnce) {
          observer.unobserve(entry.target)
        }
      }
    }, options)

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}
