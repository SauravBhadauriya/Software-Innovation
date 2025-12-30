import { Code2, Brain, Headset, Zap } from "lucide-react"


const expertiseAreas = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Scalable web and mobile applications built with cutting-edge technologies for enterprise-grade performance.",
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
    <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto bg-white/90 p-4 rounded-lg">
        <div className="text-center flex flex-col justify-center items-center  mb-16">
          <h2 className="border-b-3 w-150 text-4xl sm:text-5xl font-bold pb-2 border-sky-400 text-foreground mb-4">Our Expertise Areas</h2>
      
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We specialize in cutting-edge technologies that drive digital transformation and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl  hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer opacity-95  shadow-lg"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 mx-auto">
                  <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 text-center group-hover:text-primary transition-colors">{area.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-center">{area.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
