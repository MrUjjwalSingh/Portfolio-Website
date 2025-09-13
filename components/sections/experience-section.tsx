"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Briefcase, Calendar, MapPin, ExternalLink, Github } from "lucide-react"

interface Project {
  title: string
  description: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
}

interface Experience {
  title: string
  company: string
  location: string
  period: string
  type: string
  description: string
  achievements: string[]
  technologies: string[]
  projects?: Project[]
}

const experienceData: Experience[] = [
  {
    title: "Domain Lead - Web Development",
    company: "MATRIX Technical Club",
    location: "IIIT Sri City",
    period: "August 2025 - Present",
    type: "Leadership Role",
    description: "Leading the web development domain and mentoring junior members in modern web technologies.",
    achievements: [
      "Leading a team of 15+ developers in various web development projects",
      "Organizing workshops and technical sessions on React and Node.js",
      "Mentoring students in full-stack development best practices",
    ],
    technologies: ["React", "Node.js", "MongoDB", "Git"],
  },
  {
    title: "Core Member - Web Development",
    company: "ENIGMA Technical Club",
    location: "IIIT Sri City",
    period: "September 2024 - Present",
    type: "Technical Role",
    description: "Contributing as a technical team member in the Web Development domain, working on club projects and events.",
    achievements: [
      "Developed club website with modern responsive design",
      "Collaborated on multiple hackathon projects",
      "Participated in technical discussions and code reviews",
    ],
    technologies: ["JavaScript", "React", "Express.js", "CSS"],
  },
]

export function ExperienceSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [expandedProjects, setExpandedProjects] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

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
  }, [])

  const toggleProjects = (index: number) => {
    setExpandedProjects((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <section id="experience" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            <Briefcase className="inline-block mr-3 h-8 w-8 text-primary" />
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Professional journey building impactful digital solutions
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />

          <div className="space-y-12">
            {experienceData.map((experience, index) => (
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
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-2 md:-translate-x-2 top-6 border-2 border-background" />

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-auto"
                  } md:w-1/2`}
                >
                  <Card className="group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-center mb-2">
                          <Calendar className="h-4 w-4 text-primary mr-2" />
                          <Badge variant="outline" className="text-xs">
                            {experience.period}
                          </Badge>
                          <Badge variant="secondary" className="text-xs ml-2">
                            {experience.type}
                          </Badge>
                        </div>
                        <h3 className="text-xl font-semibold mb-1">{experience.title}</h3>
                        <p className="text-primary font-medium">{experience.company}</p>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {experience.location}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4 leading-relaxed">{experience.description}</p>

                      {/* Key Achievements */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Key Achievements:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {experience.achievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className="flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Technologies:</h4>
                        <div className="flex flex-wrap gap-1">
                          {experience.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Projects */}
                      {experience.projects && experience.projects.length > 0 && (
                        <div>
                          <Button variant="outline" size="sm" onClick={() => toggleProjects(index)} className="mb-3">
                            {expandedProjects.includes(index) ? "Hide" : "Show"} Key Projects
                          </Button>

                          {expandedProjects.includes(index) && (
                            <div className="space-y-3 animate-fade-in-up">
                              {experience.projects.map((project, projectIndex) => (
                                <Card key={projectIndex} className="bg-muted/50">
                                  <CardContent className="p-4">
                                    <div className="flex items-start justify-between mb-2">
                                      <h5 className="font-medium">{project.title}</h5>
                                      <div className="flex space-x-2">
                                        {project.liveUrl && (
                                          <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-primary/80"
                                          >
                                            <ExternalLink className="h-4 w-4" />
                                          </a>
                                        )}
                                        {project.githubUrl && (
                                          <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:text-primary/80"
                                          >
                                            <Github className="h-4 w-4" />
                                          </a>
                                        )}
                                      </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                                    <div className="flex flex-wrap gap-1">
                                      {project.technologies.map((tech, techIndex) => (
                                        <Badge key={techIndex} variant="outline" className="text-xs">
                                          {tech}
                                        </Badge>
                                      ))}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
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
