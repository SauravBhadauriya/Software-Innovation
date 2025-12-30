'use client';
import Image from "next/image";
import { SparklesCore } from "@/components/ui/sparkles";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const job_opportunities = [
  {
    title: "Senior Frontend Developer",
    type: "Full-time",
    location: "Remote",
    salary: "$80k - $120k",
    description: "Lead frontend development using React, Next.js, and modern UI libraries."
  },
  {
    title: "Fullstack Developer",
    type: "Full-time",
    location: "Hybrid (Bangalore)",
    salary: "$70k - $110k",
    description: "Build end-to-end solutions with React, Node.js, and cloud services."
  },
  {
    title: "UI/UX Designer",
    type: "Full-time",
    location: "Remote",
    salary: "$60k - $95k",
    description: "Create intuitive designs with Figma and collaborate with development teams."
  },
  {
    title: "DevOps Engineer",
    type: "Full-time",
    location: "Remote",
    salary: "$90k - $140k",
    description: "Manage cloud infrastructure and CI/CD pipelines for scalable applications."
  }
]

const hr_contacts = {
  name: "Priya Sharma",
  position: "Head of Talent Acquisition",
  phone: "+91 98765 43210",
  email: "careers@inventix.com",
  availability: "Mon-Fri, 9AM-6PM IST"
}

export default function CareerPage() {
  const [openJobs, setOpenJobs] = useState(false);
  const [openContact, setOpenContact] = useState(false);

  const handleClick = (setter) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setter(true);
  }

  return (
    <>
      <main className="overflow-x-hidden">
        <Image
          src="/career_herobanner.png"
          alt="Career Banner"
          width={1020}
          height={400}
          className="w-full h-auto"
        />

        {/* HERO SECTION */}
        <div className="relative border border-border/50 bg-gradient-to-br from-background to-muted/30 rounded-3xl mx-4 sm:mx-8 lg:mx-auto max-w-6xl my-20 p-8 sm:p-12 lg:p-16 min-h-[40vh] flex flex-col justify-center items-center text-center gap-8 shadow-2xl">
          <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden rounded-3xl">
            <SparklesCore
              className="w-full h-full opacity-20"
              particleClassName="fill-accent/30"
              particleSize={4}
              particleCount={80}
            />
          </div>

          <div className="relative z-10 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Welcome to Software Innovation Careers
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              At Software Innovation, we're not just building solutions; we're shaping the future of technology.
              Join our team and become part of a dynamic environment where creativity, innovation, and collaboration thrive.
            </p>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="relative border border-border/50 bg-gradient-to-br from-background to-muted/30 rounded-3xl mx-4 sm:mx-8 lg:mx-auto max-w-6xl my-24 p-8 sm:p-12 lg:p-16 min-h-[40vh] flex flex-col justify-center items-center text-center gap-8 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden rounded-3xl">
            <SparklesCore
              className="w-full h-full opacity-20"
              particleClassName="fill-accent/30"
              particleSize={4}
              particleCount={80}
            />
          </div>

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Join Inventix?
            </h2>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
              Ready to embark on a journey with Inventix Technologies? Explore our current openings and apply through our online portal.
              We look forward to welcoming individuals who share our passion for innovation and excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* View Open Positions Button */}
              <div 
                className="cursor-pointer"
                onClick={handleClick(setOpenJobs)}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div className="group relative px-8 py-4 bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground rounded-xl font-semibold hover:shadow-2xl hover:shadow-primary/25 hover:scale-[1.02] transition-all duration-300 overflow-hidden shadow-lg">
                  <span className="relative z-10 flex items-center gap-3">
                    View Open Positions
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Contact Us Button */}
              <div 
                className="cursor-pointer"
                onClick={handleClick(setOpenContact)}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div className="group px-8 py-4 border-2 border-primary bg-background/80 backdrop-blur-sm text-primary font-semibold rounded-xl hover:border-primary/50 hover:bg-primary/5 hover:shadow-xl transition-all duration-300 flex items-center gap-3">
                  Contact Us
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Current Openings Dialog */}
      <Dialog open={openJobs} onOpenChange={setOpenJobs}>
        <DialogContent className="!max-w-4xl p-0 max-h-[90vh] overflow-y-auto z-[9999]">
          <DialogHeader className="p-8 pb-6">
            <DialogTitle className="text-3xl font-bold text-center">Current Job Opportunities</DialogTitle>
            <DialogDescription className="text-center text-lg">
              Explore exciting career opportunities at Inventix. Apply for positions that match your skills.
            </DialogDescription>
          </DialogHeader>
          <div className="p-8 pt-0 grid md:grid-cols-2 gap-6">
            {job_opportunities.map((job, index) => (
              <Card key={index} className="hover:shadow-xl transition-all border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-start justify-between">
                    <span className="text-2xl font-bold text-foreground">{job.title}</span>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                      {job.type}
                    </span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {job.location} • {job.salary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-2xl">
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Us Dialog */}
      <Dialog open={openContact} onOpenChange={setOpenContact}>
        <DialogContent className="!max-w-md sm:!max-w-lg p-0 max-h-[90vh] z-[9999]">
          <DialogHeader className="p-8 pb-6 text-center">
            <DialogTitle className="text-3xl font-bold">Contact Our HR Team</DialogTitle>
            <DialogDescription className="text-lg">
              Reach out to our talent acquisition team for career opportunities and questions.
            </DialogDescription>
          </DialogHeader>
          <div className="p-8 pt-0 space-y-8">
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">PS</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{hr_contacts.name}</h3>
                <p className="text-lg text-muted-foreground mb-6">{hr_contacts.position}</p>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl hover:bg-background">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <a href={`tel:${hr_contacts.phone}`} className="text-lg font-medium hover:text-primary transition-colors block">
                    {hr_contacts.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl hover:bg-background">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href={`mailto:${hr_contacts.email}`} className="text-lg font-medium hover:text-primary transition-colors block">
                    {hr_contacts.email}
                  </a>
                </div>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground mb-2">Availability</p>
                <p className="font-semibold">{hr_contacts.availability}</p>
              </div>
            </div>

            <Button className="w-full h-14 bg-gradient-to-r from-primary to-accent text-lg hover:shadow-2xl">
              Send Application Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
