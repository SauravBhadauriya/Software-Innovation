import { Code2, Brain, Headset, Zap } from "lucide-react"

const expertiseAreas = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Scalable web and mobile applications built with cutting-edge technologies for enterprise-grade performance.",
  },
  {
    icon: Brain,
    title: "AI/ML Solutions",
    description: "Intelligent automation and data-driven insights to transform your business processes.",
  },
  {
    icon: Headset,
    title: "AR/VR Experiences",
    description: "Immersive experiences and innovative interfaces that redefine user engagement.",
  },
  {
    icon: Zap,
    title: "Product Implementation",
    description: "Dedicated R&D support bringing your vision to life with precision and innovation.",
  },
]

export default function Expertise() {
  return (
    <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent mb-6">
            Our Expertise Areas
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We specialize in cutting-edge technologies that drive digital transformation and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="group p-10 rounded-3xl border border-border bg-card/50 hover:border-primary/50 hover:bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 cursor-pointer h-full"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-500">
                  <Icon className="w-10 h-10 text-primary group-hover:scale-110 group-hover:text-primary transition-all duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-6 text-center group-hover:text-primary transition-all duration-300 leading-tight">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed group-hover:text-foreground/90 transition-all duration-300">
                  {area.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
