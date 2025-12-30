import Image from "next/image"

export default function PrivacyHero() {
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 -z-10">
        <Image 
          src="/img/Privacy/Hero.jpg"
          alt="Privacy Policy - Inventix Security Solutions"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          className="brightness-[0.3] opacity-85"
        />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/15 via-accent/10 to-secondary/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-secondary/15 via-primary/10 to-accent/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-ping" />
      </div>

      <div className="mx-auto text-center max-w-4xl">
        {/* Badge */}
        <div className="inline-flex bg-white/60 items-center gap-2 px-6 py-3 text-primary text-base font-semibold rounded-full mb-12 backdrop-blur-md border border-white/30">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V7a4 4 0 018 0z" clipRule="evenodd"/>
          </svg>
          Privacy & Security First
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-8 leading-[0.9] tracking-tight">
          Privacy Policy
        </h1>

        <div className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground/95 mb-20 max-w-3xl mx-auto leading-relaxed font-light">
          <p className="mb-8">
            Your trust is our top priority. At Inventix, we are committed to protecting your privacy and securing your data.
          </p>
          <span className="block font-semibold text-foreground/90 text-lg">
            Last Updated: December 30, 2025
          </span>
        </div>

        {/* Key Privacy Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-white/20">
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">100%</div>
            <div className="text-lg font-semibold text-white/80">Data Encryption</div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent mb-3">GDPR</div>
            <div className="text-lg font-semibold text-white/80">Compliant</div>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mb-3">ISO</div>
            <div className="text-lg font-semibold text-white/80">27001 Certified</div>
          </div>
        </div>
      </div>
    </section>
  )
}
