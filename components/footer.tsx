"use client"

export function Footer() {
  const footerLinks = [
    { label: "About", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Contact", href: "#" },
  ]

  return (
    <footer className="relative py-16 px-4 sm:px-6 lg:px-8 glass border-t border-primary/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-background pointer-events-none animate-gradient" />

      <div className="absolute top-10 right-1/4 w-64 h-64 bg-primary/15 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-0 left-1/4 w-56 h-56 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-rotate-slow" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12 animate-slide-in-down">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 group hover:scale-105 transition-all cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold group-hover:animate-glow-pulse group-hover:shadow-lg transition-all">
                🌱
              </div>
              <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                MindGarden
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transform your thoughts into structured ideas with AI-powered growth paths. Your ideas deserve to
              flourish.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Product
            </h4>
            <ul className="space-y-3">
              {["Features", "Pricing", "Roadmap", "Blog"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary hover:translate-x-2 transition-all text-sm inline-block group font-medium"
                  >
                    {link}
                    <span className="group-hover:translate-x-1 inline-block transition-transform">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Company
            </h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Contact", "Press"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary hover:translate-x-2 transition-all text-sm inline-block group font-medium"
                  >
                    {link}
                    <span className="group-hover:translate-x-1 inline-block transition-transform">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Legal
            </h4>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Status"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary hover:translate-x-2 transition-all text-sm inline-block group font-medium"
                  >
                    {link}
                    <span className="group-hover:translate-x-1 inline-block transition-transform">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center gap-4 animate-slide-in-down stagger-1">
          <p className="text-muted-foreground text-sm font-medium">
            © 2025 MindGarden. Transforming thoughts into ideas.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-muted-foreground hover:text-primary transition-all hover:scale-125 hover:shadow-lg group relative"
              >
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/30 transition-all">
                  {social[0]}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
