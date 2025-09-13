"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar } from "lucide-react"

interface EducationItem {
  institution: string
  degree: string
  duration: string
  grade: string
  description: string
}

export function EducationSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [educationData, setEducationData] = useState<EducationItem[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        setEducationData(data.education)
      })
      .catch((err) => console.error("Failed to fetch education data:", err))
  }, [])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...prev, index])
          }
        },
        { threshold: 0.2 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [educationData])

  if (educationData.length === 0) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="education" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            <GraduationCap className="inline-block mr-3 h-8 w-8 text-primary" />
            Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Academic foundation and continuous learning journey
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />

          <div className="space-y-12">
            {educationData.map((item, index) => (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`relative transition-all duration-700 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-x-0"
                    : `opacity-0 ${index % 2 === 0 ? "-translate-x-10" : "translate-x-10"}`
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1.5 md:-translate-x-1.5 top-6" />

                <div
                  className={`ml-12 md:ml-0 ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-auto"} md:w-1/2`}
                >
                  <Card className="group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <Calendar className="h-4 w-4 text-primary mr-2" />
                        <Badge variant="outline" className="text-xs">
                          {item.duration}
                        </Badge>
                      </div>

                      <h3 className="text-xl font-semibold mb-2 text-balance">{item.degree}</h3>
                      <p className="text-primary font-medium mb-3">{item.institution}</p>

                      <p className="text-sm text-muted-foreground mb-3">Grade: {item.grade}</p>

                      <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>

                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Award className="h-4 w-4 text-secondary mr-2" />
                          <span className="text-sm font-medium">Academic Excellence</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
