"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Award, Star, Users, Code, Zap } from "lucide-react"

interface Achievement {
  title: string
  description: string
  icon: React.ReactNode
  date: string
  category: string
  color: string
}

const achievements: Achievement[] = [
  {
    title: "Second Runner-up",
    description: "Secured third position in a competitive hackathon focusing on AI and web development solutions.",
    icon: <Trophy className="h-6 w-6" />,
    date: "2024",
    category: "Competition",
    color: "text-green-500",
  },
  {
    title: "Participant",
    description: "Participated in the global game development competition, showcasing creativity and technical skills.",
    icon: <Star className="h-6 w-6" />,
    date: "2025",
    category: "Competition",
    color: "text-yellow-500",
  },
  {
    title: "Course Completion",
    description: "Successfully completed comprehensive course on Regression & Classification in Machine Learning.",
    icon: <Award className="h-6 w-6" />,
    date: "2024",
    category: "Education",
    color: "text-blue-500",
  },
]

export function AchievementsSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // Stagger the animation of each achievement
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index])
            }, index * 100)
          }
        },
        { threshold: 0.3 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section id="achievements" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            <Trophy className="inline-block mr-3 h-8 w-8 text-primary" />
            Achievements & Awards
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Recognition for technical excellence and community contributions
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-95"
              }`}
            >
              <Card className="group hover:shadow-lg hover:scale-105 transition-all duration-300 h-full">
                <CardContent className="p-6 text-center">
                  {/* Icon */}
                  <div className={`${achievement.color} mb-4 flex justify-center`}>
                    <div className="p-3 bg-background rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                      {achievement.icon}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {achievement.category}
                  </Badge>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-2 text-balance">{achievement.title}</h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{achievement.description}</p>

                  {/* Date */}
                  <p className="text-xs text-primary font-medium">{achievement.date}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">2+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">15+</div>
            <div className="text-sm text-muted-foreground">Technologies Mastered</div>
          </div>
        </div>
      </div>
    </section>
  )
}
