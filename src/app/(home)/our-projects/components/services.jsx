import { ArrowRight } from "lucide-react"

const services = [
  {
    number: "01",
    title: "Digital Transformation",
    description: "Navigate the complexities of modern business with our comprehensive digital transformation strategies tailored to your industry.",
  },
  {
    number: "02",
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migrations that enhance security, performance, and operational efficiency.",
  },
  {
    number: "03",
    title: "Blockchain & Web3",
    description: "Cutting-edge blockchain solutions and Web3 integrations for the next generation of decentralized applications.",
  },
  {
    number: "04",
    title: "IoT & Wearables",
    description: "Connected device solutions and wearable technology implementations for real-time data and insights.",
  },
  {
    number: "05",
    title: "Mobility Services",
    description: "MaaS platforms and mobile-first solutions designed for modern businesses and connected ecosystems.",
  },
  {
    number: "06",
    title: "IT Consulting",
    description: "Strategic technology consulting to align your IT infrastructure with your business objectives and future growth.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background/50 via-card/30 to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-28">
          <h2 className="text-3xl sm:text-6xl lg:text-5xl font-black bg-gradient-to-r from-foreground via-primary/95 to-accent bg-clip-text text-transparent mb-8 leading-[0.9] tracking-[-0.02em]">
            What We Offer
          </h2>
          <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground/90 max-w-4xl mx-auto leading-[1.5] font-light tracking-wide">
            Comprehensive solutions spanning the entire technology spectrum to drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer h-full">
              <div className="relative p-14 rounded-3xl border border-border/40 bg-card/90 backdrop-blur-2xl hover:border-primary/70 hover:bg-gradient-to-tl from-primary/15 via-card/80 to-secondary/10 hover:shadow-2xl hover:shadow-primary/25 transition-all duration-1000 overflow-hidden h-full">
                
                {/* Floating Number Badge */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br text-black from-primary via-accent to-secondary text-3xl font-black rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 z-20 shadow-primary/40 ring-2 ring-primary/30 group-hover:ring-primary/50">
                  {service.number}
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-1000 pointer-events-none" />
                
                {/* Content */}
                <div className="relative z-10 pt-20">
                  <h3 className="text-3xl font-bold text-foreground mb-8 group-hover:text-primary/95 transition-all duration-700 leading-tight tracking-tight text-center">
                    {service.title}
                  </h3>
                  <p className="text-lg text-muted-foreground/85 group-hover:text-foreground/95 transition-all duration-700 leading-relaxed mb-12 text-center tracking-wide">
                    {service.description}
                  </p>
                  
                  {/* Animated CTA */}
                  <div className="flex items-center justify-center gap-3 text-primary font-semibold text-lg opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                    Discover More
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
                  </div>
                </div>
                
                {/* Glow border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/30 via-transparent to-accent/30 opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-xl scale-105 -m-px pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
