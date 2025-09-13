"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Code, Palette, Database, Cloud } from "lucide-react"

interface Skill {
  name: string
  level: number
  category: string
}

interface SkillCategory {
  title: string
  icon: React.ReactNode
  skills: Skill[]
  color: string
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: <Code className="h-6 w-6" />,
    color: "text-blue-500",
    skills: [
      { name: "JavaScript", level: 90, category: "programming" },
      { name: "Python", level: 85, category: "programming" },
      { name: "C++", level: 80, category: "programming" },
      { name: "C", level: 75, category: "programming" },
      { name: "Java", level: 70, category: "programming" },
    ],
  },
  {
    title: "Web Technologies",
    icon: <Database className="h-6 w-6" />,
    color: "text-green-500",
    skills: [
      { name: "React", level: 90, category: "web" },
      { name: "Node.js", level: 85, category: "web" },
      { name: "Express.js", level: 85, category: "web" },
      { name: "Next.js", level: 80, category: "web" },
      { name: "TypeScript", level: 75, category: "web" },
      { name: "HTML/CSS", level: 95, category: "web" },
      { name: "Tailwind CSS", level: 85, category: "web" },
      { name: "Socket.io", level: 80, category: "web" },
    ],
  },
  {
    title: "Databases & Tools",
    icon: <Palette className="h-6 w-6" />,
    color: "text-purple-500",
    skills: [
      { name: "MongoDB", level: 80, category: "database" },
      { name: "MySQL", level: 75, category: "database" },
      { name: "Git", level: 85, category: "tools" },
      { name: "Figma", level: 70, category: "tools" },
      { name: "MATLAB", level: 65, category: "tools" },
    ],
  },
  {
    title: "Core Competencies",
    icon: <Cloud className="h-6 w-6" />,
    color: "text-orange-500",
    skills: [
      { name: "Data Structures & Algorithms", level: 85, category: "core" },
      { name: "Version Control", level: 80, category: "core" },
    ],
  },
]

const additionalSkills = [
  "REST APIs",
  "JWT Authentication",
  "WebSocket",
  "Real-time Applications",
  "E-commerce Development",
  "Payment Integration",
  "Responsive Design",
  "Problem Solving",
  "Team Leadership",
  "Mentoring",
]

export function SkillsSection() {
  const [visibleCategories, setVisibleCategories] = useState<number[]>([])
  const [animatedSkills, setAnimatedSkills] = useState<string[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = categoryRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCategories((prev) => [...prev, index])
            // Animate skill bars after a short delay
            setTimeout(() => {
              skillCategories[index].skills.forEach((skill) => {
                setAnimatedSkills((prev) => [...prev, `${index}-${skill.name}`])
              })
            }, 200)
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
    <section id="skills" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Expertise across the full technology stack with a focus on modern web development
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              ref={(el) => {
                categoryRefs.current[categoryIndex] = el
              }}
              className={`transition-all duration-700 ${
                visibleCategories.includes(categoryIndex) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Card className="group hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6">
                  {/* Category Header */}
                  <div className="flex items-center mb-6">
                    <div className={`${category.color} mr-3`}>{category.icon}</div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>

                  {/* Skills with Progress Bars */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress
                          value={animatedSkills.includes(`${categoryIndex}-${skill.name}`) ? skill.level : 0}
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-6">Additional Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
