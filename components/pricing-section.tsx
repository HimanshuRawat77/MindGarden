"use client"

import { useState } from "react"

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null)

  const plans = [
    {
      name: "Seed",
      description: "Perfect for getting started",
      price: isYearly ? "₹0" : "₹0",
      period: "Forever free",
      features: ["3 ideas per month", "Basic growth tree", "Community support", "Export as text"],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Sprout",
      description: "For active creators",
      price: isYearly ? "₹1,990" : "₹199",
      period: isYearly ? "/year" : "/month",
      features: [
        "Unlimited ideas",
        "Rich visualization",
        "Export options (PDF, JSON)",
        "Priority AI assistance",
        "Idea collaboration",
        "Email support",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Tree",
      description: "For teams & professionals",
      price: isYearly ? "₹4,990" : "₹499",
      period: isYearly ? "/year" : "/month",
      features: [
        "Everything in Sprout",
        "Team collaboration",
        "Advanced growth paths",
        "Custom AI prompts",
        "Priority support",
        "API access",
        "Analytics dashboard",
      ],
      cta: "Get Started",
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-accent/5 pointer-events-none animate-gradient" />

      <div className="absolute -top-40 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute -bottom-40 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none animate-rotate-slow" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-6xl font-bold text-foreground mb-4 text-balance animate-slide-in-down">
            Choose Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Growth Plan</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 animate-slide-in-down stagger-1">
            Start free and scale as your ideas grow
          </p>

          {/* Toggle with enhanced animation */}
          <div className="flex justify-center items-center gap-4 animate-slide-in-down stagger-2">
            <span
              className={`text-sm font-bold transition-all duration-300 ${
                !isYearly ? "text-primary scale-110" : "text-muted-foreground"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative inline-flex h-8 w-16 items-center rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/30"
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-gradient-to-r from-primary to-accent shadow-lg transition-all duration-300 ${
                  isYearly ? "translate-x-9" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-sm font-bold transition-all duration-300 ${
                isYearly ? "text-accent scale-110" : "text-muted-foreground"
              }`}
            >
              Yearly
              {isYearly && (
                <span className="ml-2 text-xs bg-gradient-to-r from-primary to-accent text-white px-3 py-1 rounded-full animate-pulse font-semibold">
                  Save 20%
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`relative rounded-2xl transition-all duration-500 animate-slide-in-down overflow-hidden group ${
                plan.highlighted
                  ? "md:scale-105 glass ring-2 ring-primary hover:shadow-2xl hover:shadow-primary/50"
                  : "glass border border-primary/20 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20"
              } ${hoveredPlan === index ? "-translate-y-4" : ""}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Top label with animation */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-bold animate-bounce-subtle shadow-lg">
                  Most Popular 🚀
                </div>
              )}

              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 overflow-hidden rounded-2xl transition-opacity">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              </div>

              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              <div className="relative p-8">
                {/* Plan name */}
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 group-hover:text-foreground transition-colors">
                  {plan.description}
                </p>

                {/* Price with animation */}
                <div className="mb-8">
                  <span className="text-6xl font-bold text-foreground group-hover:scale-110 transition-transform duration-300 inline-block">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-4 rounded-xl font-bold mb-8 transition-all duration-300 hover:shadow-xl relative overflow-hidden group/btn ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-primary/50 hover:scale-105"
                      : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 hover:scale-105"
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {plan.cta}
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </span>
                  {plan.highlighted && (
                    <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  )}
                </button>

                {/* Features */}
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3 group/feature">
                      <span className="text-primary text-lg flex-shrink-0 mt-0.5 group-hover/feature:scale-125 transition-transform duration-300">
                        ✨
                      </span>
                      <span className="text-foreground/90 group-hover/feature:text-foreground transition-colors">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ hint */}
        <div className="text-center mt-12 animate-slide-in-down stagger-4">
          <p className="text-muted-foreground">
            All plans include a 14-day free trial.{" "}
            <a
              href="#"
              className="text-primary font-bold hover:underline hover:scale-110 transition-all inline-block group"
            >
              Questions?
              <span className="group-hover:translate-x-1 transition-transform inline-block ml-1">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
