'use client';
import { ArrowRight, Play, X } from "lucide-react"
import Image from "next/image"
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function Hero() {
  const [openForm, setOpenForm] = useState(false);
  const [openLearnMore, setOpenLearnMore] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Enhanced Background */}
        <div className="absolute inset-0 -z-10">
          <Image 
            src="/img/Aboutus/Hero.jpg"
            alt="Inventix Cyber Security Solutions"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            className="brightness-[0.4] opacity-90"
          />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-t from-secondary/20 via-primary/10 to-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-ping" />
        </div>

        <div className="mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex bg-white/50 items-center gap-2 px-4 py-2 text-primary text-sm font-medium rounded-full mb-8 backdrop-blur-sm">
            <Play className="w-4 h-4" />
            Innovation Leaders Since 2023
          </div>

          <h1 className="text-2xl sm:text-7xl font-black bg-gradient-to-r from-foreground via-primary w-400 to-accent bg-clip-text text-transparent mb-8 leading-[0.9] tracking-tight">
            At Inventix, we are dedicated to staying at the forefront of{' '}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent drop-shadow-lg">
              technology
            </span>
          </h1>

          <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Our commitment to constant innovation ensures your business is always equipped for tomorrow's challenges.
            <span className="block mt-4 font-semibold text-foreground/80">
              Empower your organization to explore uncharted territories and unlock the full potential of technology.
            </span>
          </p>

          {/* Enhanced CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
            {/* Start Your Transformation Button */}
            <button 
              className="group relative px-10 py-4 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground text-lg font-semibold rounded-2xl hover:shadow-2xl hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              onClick={() => setOpenForm(true)}
            >
              <span className="relative z-10 flex items-center gap-3">
                Start Your Transformation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            {/* Learn More Button */}
            <button 
              className="group px-10 py-4 border-2 border-border/50 bg-background/80 backdrop-blur-sm text-foreground text-lg font-semibold rounded-2xl hover:border-primary/50 hover:bg-primary/5 hover:shadow-xl transition-all duration-300 flex items-center gap-3"
              onClick={() => setOpenLearnMore(true)}
            >
              Learn More
              <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 pt-16 border-t border-border/50 flex flex-col sm:flex-row gap-12 justify-center items-center text-muted-foreground/80">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-white/70 mb-1">50+</div>
              <div className="text-sm">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-white/70 mb-1">98%</div>
              <div className="text-sm">Client Satisfaction</div>
            </div>
            <div className="text-center hidden md:block">
              <div className="text-3xl sm:text-4xl font-black text-white/70 mb-1">24/7</div>
              <div className="text-sm">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Dialog - Highest z-index */}
      <Dialog open={openForm} onOpenChange={setOpenForm}>
        <DialogContent className="!max-w-md sm:!max-w-lg p-0 max-h-[95vh] overflow-y-auto z-[9999]">
          <DialogHeader className="p-8 pb-6">
            <DialogTitle className="text-2xl font-bold">Start Your Transformation</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Fill out this form and our team will contact you shortly.
            </DialogDescription>
          </DialogHeader>
          <div className="p-8 pt-0 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Your company name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Tell us about your project..." rows={4} />
            </div>
          </div>
          <div className="flex gap-3 p-6 pt-0 border-t">
            <Button 
              type="button" 
              variant="ghost" 
              className="flex-1 h-12"
              onClick={() => setOpenForm(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 h-12 bg-gradient-to-r from-primary to-accent">
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Learn More Dialog - Highest z-index */}
      <Dialog open={openLearnMore} onOpenChange={setOpenLearnMore}>
        <DialogContent className="!max-w-2xl p-0 max-h-[95vh] overflow-y-auto z-[9999]">
          <DialogHeader className="p-8 pb-6">
            <DialogTitle className="text-2xl font-bold text-center">Discover Inventix Solutions</DialogTitle>
            <DialogDescription className="text-muted-foreground text-center">
              Learn how we transform businesses with cutting-edge technology solutions.
            </DialogDescription>
          </DialogHeader>
          <div className="p-8 pt-0 space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Why Choose Inventix?</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center mt-0.5">
                      <span className="text-xs font-bold text-primary">✓</span>
                    </div>
                    <span>50+ successful projects delivered</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center mt-0.5">
                      <span className="text-xs font-bold text-primary">✓</span>
                    </div>
                    <span>98% client satisfaction rate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center mt-0.5">
                      <span className="text-xs font-bold text-primary">✓</span>
                    </div>
                    <span>24/7 dedicated support</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Our Expertise</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <h4 className="font-semibold text-foreground">AI & Machine Learning</h4>
                    <p className="text-sm text-muted-foreground mt-1">Intelligent solutions that learn and adapt.</p>
                  </div>
                  <div className="p-4 bg-accent/5 rounded-xl border border-accent/10">
                    <h4 className="font-semibold text-foreground">Cloud Infrastructure</h4>
                    <p className="text-sm text-muted-foreground mt-1">Scalable, secure cloud architectures.</p>
                  </div>
                  <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/10">
                    <h4 className="font-semibold text-foreground">Cyber Security</h4>
                    <p className="text-sm text-muted-foreground mt-1">Enterprise-grade protection systems.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center pt-4 border-t border-border/50">
              <p className="text-lg font-semibold text-foreground mb-4">
                Ready to transform your business?
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/25 w-full sm:w-auto"
                onClick={() => {
                  setOpenLearnMore(false);
                  setOpenForm(true);
                }}
              >
                Get Started Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
