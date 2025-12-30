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
    <section id="expertise" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/50 to-background/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-3xl sm:text-6xl lg:text-5xl font-black bg-gradient-to-r from-foreground via-primary/90 to-accent bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
            Our Expertise Areas
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground/90 max-w-4xl mx-auto leading-relaxed font-light">
            We specialize in cutting-edge technologies that drive digital transformation and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="group relative p-12 rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl hover:border-primary/70 hover:bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-700 cursor-pointer h-full overflow-hidden"
              >
                {/* Animated background overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                
                {/* Icon Container */}
                <div className="relative w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl flex items-center justify-center mb-10 mx-auto group-hover:bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-all duration-700 shadow-xl group-hover:shadow-2xl">
                  <Icon className="w-12 h-12 text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 drop-shadow-lg" />
                </div>
                
                {/* Content */}
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 group-hover:text-primary transition-all duration-500 leading-tight tracking-tight">
                    {area.title}
                  </h3>
                  <p className="text-lg text-muted-foreground/80 group-hover:text-foreground/95 transition-all duration-500 leading-relaxed tracking-wide">
                    {area.description}
                  </p>
                </div>
                
                {/* Hover glow ring */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 -m-1" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
