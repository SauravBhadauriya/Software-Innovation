import { Mail, Phone, MapPin, Send, User, Mail as MailIcon, MessageCircle } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-28  px-4 sm:px-6 lg:px-8 bg-gradient-to-b  from-card/50 to-background/80 relative overflow-hidden">
      <div className="flex-1 justify-center items-center text-center">
      <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-lg font-semibold rounded-3xl mb-12 backdrop-blur-sm border border-primary/20">
              <Phone className="w-5 h-5" />
              Get In Touch
            </div>
            
            <h2 className="text-3xl lg:text-5xl font-black bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-8 leading-tight">
              Let's Talk About
              <span className="block text-white/10 bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-lg">
                Your Next Project
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground/90 mb-16  leading-relaxed font-light">
              Ready to transform your business? Reach out to our team today and let's discuss how Inventix can help you achieve your technology goals.
            </p></div>
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <div className="lg:order-2">
            

            <div className="space-y-8 ">
              <div className="group p-8 rounded-3xl bg-background/50 backdrop-blur-sm border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                <div className="w-50 gap-4 text-center  h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Phone className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">Phone</h4>
                </div>
                <a href="tel:+358444455551" className="text-xl text-muted-foreground hover:text-primary font-semibold transition-all group-hover:translate-x-2">
                  +358 4444 55551
                </a>
              </div>

              <div className="group p-8 rounded-3xl bg-background/50 backdrop-blur-sm border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                <div className="w-50 text-center gap-4 h-16 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <Mail className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">Email</h4>
                </div>
                <a href="mailto:hello@inventix.tech" className="text-xl text-muted-foreground hover:text-primary font-semibold transition-all group-hover:translate-x-2">
                  hello@inventix.tech
                </a>
              </div>

             <div className="group p-8 rounded-3xl bg-background/50 backdrop-blur-sm border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                <div className="w-50 text-center gap-4 h-16 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  <MapPin className="w-8 h-8 text-black group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">Location</h4>
                </div>
                <p className="text-xl text-muted-foreground font-semibold">Vantaa, Finland</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:order-1">
            <div className="p-12 rounded-3xl bg-background/60 backdrop-blur-2xl border border-border/50 shadow-2xl">
              <form className="space-y-8">
                <div className="relative">
                  <div className="absolute left-4 top-4 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full pl-16 pr-6 py-6 rounded-2xl bg-background/50 border border-border/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/70 focus:ring-4 focus:ring-primary/20 transition-all duration-300 text-lg"
                    placeholder="Your Full Name"
                  />
                </div>

                <div className="relative">
                  <div className="absolute left-4 top-4 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MailIcon className="w-5 h-5 text-primary" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full pl-16 pr-6 py-6 rounded-2xl bg-background/50 border border-border/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-secondary/70 focus:ring-4 focus:ring-secondary/20 transition-all duration-300 text-lg"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="relative">
                  <div className="absolute left-4 top-4 w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                  <textarea
                    id="message"
                    rows={6}
                    required
                    className="w-full pl-16 pr-6 py-6 rounded-2xl bg-background/50 border border-border/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent/70 focus:ring-4 focus:ring-accent/20 transition-all duration-300 resize-none text-lg"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full px-8 py-8 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground text-xl font-bold rounded-3xl hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-500 overflow-hidden shadow-xl"
                >
                  <span className="flex items-center justify-center gap-3 relative z-10">
                    Send Message
                    <Send className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/50 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
