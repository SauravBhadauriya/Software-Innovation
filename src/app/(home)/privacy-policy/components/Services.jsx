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
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-8 leading-tight">
            What We Offer
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground/90 max-w-4xl mx-auto leading-relaxed font-light">
            Comprehensive solutions spanning the entire technology spectrum to drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer h-full">
              <div className="relative p-12 rounded-3xl border border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/60 hover:bg-gradient-to-br from-primary/10 to-secondary/10 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-700 overflow-hidden h-full">
                {/* Number Badge */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-primary to-accent text-primary-foreground text-2xl font-black rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 z-10 shadow-primary/25">
                  {service.number}
                </div>
                
                {/* Content */}
                <div className="relative z-20 pt-12">
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 group-hover:text-primary transition-all duration-500 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-lg text-muted-foreground/80 group-hover:text-foreground/90 transition-all duration-500 leading-relaxed mb-10">
                    {service.description}
                  </p>
                  
                  {/* CTA */}
                  <div className="flex items-center gap-3 text-primary group-hover:text-primary font-semibold text-base opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    Learn More
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
