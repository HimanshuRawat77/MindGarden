"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function HeroSection() {
  const [count, setCount] = useState(0)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev < 500 ? prev + 25 : 500))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 8 }, (_, i) => ({
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }))
      setParticles(newParticles)
    }

    generateParticles()
    const interval = setInterval(generateParticles, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background animate-gradient pointer-events-none" />

      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(110,231,183,0.1)_1px,transparent_1px),linear-gradient(rgba(110,231,183,0.1)_1px,transparent_1px)] bg-[length:40px_40px] animate-pulse" />
      </div>

      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-float opacity-60" />
      <div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-float opacity-60"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-blob opacity-40" />

      {/* Animated particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-primary rounded-full animate-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: 0.6,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass animate-slide-in-down">
            <span className="text-primary animate-pulse">●</span>
            <span className="text-sm text-primary font-medium">AI-Powered Idea Growth</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold text-foreground leading-tight text-balance animate-slide-in-down stagger-1">
            Grow Your Thoughts into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-text">
              Beautiful Ideas
            </span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed text-balance animate-slide-in-down stagger-2">
            MindGarden transforms tiny thoughts into structured, actionable ideas using AI-powered growth paths. Watch
            your ideas flourish from seed to harvest.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slide-in-down stagger-3">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                <span>Plant Your First Idea</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            {/* Updated Watch Demo Button */}
            <Link
              href="https://www.youtube.com/watch?v=Xr69U3dx2QE"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 border-2 border-primary text-primary rounded-xl hover:bg-primary/10 transition-all font-bold hover:scale-105 duration-300 flex items-center gap-2"
            >
              <span>▶</span>
              Watch Demo
            </Link>
          </div>

          <div className="flex items-center gap-4 pt-4 animate-slide-in-down stagger-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-white border-2 border-background animate-scale-in hover:scale-125 transition-transform cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {i}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  {count}+
                </span>{" "}
                creators growing ideas daily
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-96 lg:h-full hidden lg:flex items-center justify-center animate-slide-in-down stagger-3">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl blur-3xl animate-glow-pulse" />

          <svg
            viewBox="0 0 300 400"
            className="w-full h-full max-w-sm relative z-10 animate-float-up"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-bounce-subtle">
              <rect x="50" y="320" width="200" height="60" fill="url(#soilGradient)" rx="10" filter="url(#glow)" />
            </g>
            <g className="animate-grow">
              <path
                d="M 150 320 Q 145 260 145 200 Q 145 140 150 80"
                stroke="url(#stemGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                filter="url(#glow)"
                opacity="0.9"
              />
            </g>
            <g className="animate-grow" style={{ animationDelay: "0.1s" }}>
              <path d="M 145 220 Q 100 210 80 190" stroke="url(#branchGradient)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 145 160 Q 80 150 60 130" stroke="url(#branchGradient)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 155 220 Q 200 210 220 190" stroke="url(#branchGradient)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 155 160 Q 220 150 240 130" stroke="url(#branchGradient)" strokeWidth="6" strokeLinecap="round" />
            </g>
            <g opacity="0.95" className="animate-rotate-slow">
              <circle cx="70" cy="180" r="12" fill="url(#leafGradient)" filter="url(#glow)" />
              <circle cx="230" cy="180" r="12" fill="url(#leafGradient)" filter="url(#glow)" />
              <circle cx="50" cy="120" r="10" fill="url(#leafGradient)" />
              <circle cx="250" cy="120" r="10" fill="url(#leafGradient)" />
            </g>
            <g className="animate-scale-bounce">
              <circle cx="150" cy="50" r="14" fill="url(#flowerGradient)" filter="url(#glow)" />
            </g>
            <defs>
              <linearGradient id="soilGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(139, 115, 85)" />
                <stop offset="100%" stopColor="rgb(101, 84, 63)" />
              </linearGradient>
              <linearGradient id="stemGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(110, 231, 183)" />
                <stop offset="100%" stopColor="rgb(52, 211, 153)" />
              </linearGradient>
              <linearGradient id="branchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(124, 198, 165)" />
                <stop offset="100%" stopColor="rgb(145, 210, 178)" />
              </linearGradient>
              <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(140, 210, 180)" />
                <stop offset="100%" stopColor="rgb(100, 180, 150)" />
              </linearGradient>
              <linearGradient id="flowerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(200, 230, 201)" />
                <stop offset="100%" stopColor="rgb(165, 214, 187)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}
