import { ArrowRight } from "lucide-react"

const services = [
  {
    number: "01",
    title: "Digital Transformation",
    description:
      "Navigate the complexities of modern business with our comprehensive digital transformation strategies tailored to your industry.",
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
    <section id="services" className="py-20  px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto bg-white/90 p-4 rounded-lg">
        <div className="text-center flex justify-center flex-col items-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent mb-6 border-b-3 border-sky-400 w-110">
            What We Offer
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive solutions spanning the entire technology spectrum to drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative p-10 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-gradient-to-br from-primary/5 to-secondary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 overflow-hidden h-full">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent -z-10 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative text-5xl font-black text-primary/10 group-hover:text-primary/20 transition-all duration-500 mb-6">
                  {service.number}
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-6 group-hover:text-primary transition-all duration-300 leading-tight">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground group-hover:text-foreground/90 transition-all duration-300 leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <div className="flex items-center gap-2 text-primary group-hover:translate-x-2 transition-transform duration-300">
                  Learn More
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
