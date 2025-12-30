import { ArrowRight, Play, Shield } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative  overflow-hidden">
     
       <Image 
          src="/img/Project/Hero.png"
          alt="Inventix Cyber Security Solutions"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          className="brightness-75"
        />
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-secondary/20 via-primary/10 to-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-2xl animate-ping" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-xl animate-bounce [animation-delay:2s]" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 justify-center items-center flex flex-col gap-50 ">
        {/* Innovation Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3  bg-gradient-to-r bg-white/50 from-primary/10 to-accent/10 text-primary text-sm font-semibold rounded-2xl mb-12 backdrop-blur-sm border border-primary/20 shadow-lg">
          <Play className="w-4 h-4" />
          Technology Innovation Leaders
        </div>

        {/* Main Headline */}
        {/* <h1 className="text-3xl sm:text-7xl  font-black bg-gradient-to-r from-foreground via-primary/90 to-accent bg-clip-text text-transparent mb-8 leading-[0.88] tracking-[-0.02em] drop-shadow-2xl">
          At Software
Innovation, we are dedicated to staying at the forefront of{' '}
          <span className="bg-gradient-to-r from-accent via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg animate-pulse">
            technology
          </span>
        </h1> */}

        {/* Subtitle */}
        {/* <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground/100 mb-16 max-w-4xl mx-auto leading-[1.4] font-light tracking-wide">
          Our commitment to constant innovation ensures your business is always equipped for tomorrow's challenges.
        </p>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-16 leading-relaxed">
          Empower your organization to explore uncharted territories and unlock the full potential of technology.
        </p> */}

        {/* Enhanced CTA Buttons */}
        {/* <div className="flex flex-col lg:flex-row gap-6 justify-center items-center max-w-2xl mx-auto mb-20 ">
          <button className="group relative px-12 py-5 bg-gradient-to-r from-primary to-accent text-primary-foreground text-lg font-bold rounded-3xl hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-500 overflow-hidden shadow-xl">
            <span className="relative z-10 flex items-center gap-3">
              Start Your Transformation
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent/50 to-primary opacity-0 group-hover:opacity-100 transition-all duration-500 -skew-x-3" />
          </button>
          
          <button className="group px-12 py-5 border-2 border-border/50 bg-background/80 backdrop-blur-xl text-foreground text-lg font-semibold rounded-3xl hover:border-primary/70 hover:bg-primary/5 hover:shadow-2xl transition-all duration-400 flex items-center gap-3 shadow-lg">
            Learn More
            <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          </button>
        </div> */}

        {/* Key Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto pt-12 border-t border-border/30 ">
          <div className="text-center group">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
              50+
            </div>
            <div className="text-lg font-semibold text-muted-foreground">Projects Delivered</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
              98%
            </div>
            <div className="text-lg font-semibold text-muted-foreground">Client Satisfaction</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
              24/7
            </div>
            <div className="text-lg font-semibold text-muted-foreground">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}
