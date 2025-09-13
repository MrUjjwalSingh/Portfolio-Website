"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Heart, Code, Users, Zap, Star } from "lucide-react"

interface PersonalData {
  name: string
  title: string
  location: string
  bio: string
  email: string
  phone: string
}

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [personalData, setPersonalData] = useState<PersonalData | null>(null)
  const [animatedElements, setAnimatedElements] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const elementRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        setPersonalData(data.personal)
      })
      .catch((err) => console.error("Failed to fetch resume data:", err))

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate elements with staggered delay
          setTimeout(() => {
            setAnimatedElements([0, 1, 2, 3, 4, 5])
          }, 200)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  if (!personalData) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full blur-xl animate-pulse" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-secondary/5 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent/5 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 right-1/3 w-16 h-16 bg-primary/10 rounded-full blur-lg animate-bounce" style={{ animationDuration: '4s', animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div
              className={`transition-all duration-700 delay-100 ${
                animatedElements.includes(0) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
                About <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Me</span>
              </h2>
            </div>
            <div
              className={`transition-all duration-700 delay-200 ${
                animatedElements.includes(1) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
            >
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
                {personalData.title} passionate about creating innovative web solutions
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Personal Info Card */}
            <div
              className={`transition-all duration-700 delay-300 ${
                animatedElements.includes(2) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <Card className="group hover:shadow-xl hover:scale-105 transition-all duration-500 bg-gradient-to-br from-background to-muted/50 border-primary/20">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3 group-hover:scale-105 transition-transform duration-300">
                      <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-300">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-foreground font-medium">{personalData.location}</span>
                    </div>

                    <div className="flex items-center space-x-3 group-hover:scale-105 transition-transform duration-300">
                      <div className="p-2 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors duration-300">
                        <Calendar className="h-5 w-5 text-secondary" />
                      </div>
                      <span className="text-foreground font-medium">Currently Pursuing B.Tech</span>
                    </div>

                    <div className="flex items-center space-x-3 group-hover:scale-105 transition-transform duration-300">
                      <div className="p-2 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                        <Heart className="h-5 w-5 text-accent" />
                      </div>
                      <span className="text-foreground font-medium">Passionate Problem Solver</span>
                    </div>

                    <div className="pt-4">
                      <h3 className="text-xl font-semibold mb-3 flex items-center">
                        <Code className="h-5 w-5 mr-2 text-primary" />
                        Specializations
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default">
                          Full-Stack Development
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default">
                          React & Node.js
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default">
                          Real-time Applications
                        </Badge>
                        <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default">
                          E-commerce Solutions
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Personal Statement */}
            <div
              className={`transition-all duration-700 delay-400 ${
                animatedElements.includes(3) ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold flex items-center">
                  <Star className="h-6 w-6 mr-3 text-primary animate-pulse" />
                  My Journey
                </h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <div
                    className={`transition-all duration-700 delay-500 ${
                      animatedElements.includes(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                  >
                    <p className="text-lg">{personalData.bio}</p>
                  </div>
                  <div
                    className={`transition-all duration-700 delay-600 ${
                      animatedElements.includes(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                  >
                    <p>
                      As a third-year computer science student at IIIT Sri City, I've developed strong expertise in modern
                      web technologies including React, Node.js, and MongoDB. My projects like Chattly and Bookish
                      demonstrate my ability to build scalable, real-world applications.
                    </p>
                  </div>
                  <div
                    className={`transition-all duration-700 delay-700 ${
                      animatedElements.includes(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    }`}
                  >
                    <p>
                      I'm actively involved in technical clubs as a domain lead and core member, where I mentor fellow
                      students and organize workshops. I believe in continuous learning and contributing to the developer
                      community through open-source projects and knowledge sharing.
                    </p>
                  </div>
                </div>

                {/* Animated Stats */}
                <div className="grid grid-cols-2 gap-4 pt-6">
                  <div className="text-center p-4 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors duration-300">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-5 w-5 text-primary mr-2" />
                      <span className="text-2xl font-bold text-primary">2+</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/5 rounded-lg hover:bg-secondary/10 transition-colors duration-300">
                    <div className="flex items-center justify-center mb-2">
                      <Zap className="h-5 w-5 text-secondary mr-2" />
                      <span className="text-2xl font-bold text-secondary">15+</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Technologies Mastered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
