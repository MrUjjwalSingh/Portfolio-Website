"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ExternalLink, Github, Eye, Calendar, Users } from "lucide-react"

interface ProjectDetails {
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  category: string
  liveUrl?: string
  githubUrl?: string
  duration: string
  teamSize: string
  role: string
  challenges: string[]
  outcomes: string[]
}

const projects: ProjectDetails[] = [
  {
    title: "Chattly - Realtime Chat Application",
    description: "A real-time chat application with user authentication and WebSocket-based messaging for seamless communication.",
    longDescription:
      "Developed a comprehensive real-time chat application featuring user authentication, private messaging, group chats, and real-time notifications. The application uses WebSocket technology for instant message delivery and includes features like message history, user status indicators, and file sharing capabilities.",
    image: "/Chattly.png",
    technologies: ["React", "Express.js", "Socket.io", "MongoDB", "JWT"],
    category: "Web Application",
    liveUrl: "https://chattly2-0.onrender.com/signup",
    githubUrl: "https://github.com/ujjwalsingh/chattly",
    duration: "3 months",
    teamSize: "Solo Project",
    role: "Full-Stack Developer",
    challenges: [
      "Implementing real-time messaging with Socket.io",
      "Building secure user authentication and authorization",
      "Creating responsive UI for multiple device types",
    ],
    outcomes: [
      "Successfully implemented real-time messaging",
      "Created secure user authentication system",
      "Built scalable chat application architecture",
    ],
  },
  {
    title: "Bookish - E-commerce Platform",
    description: "A full-stack e-commerce website for browsing, managing, and purchasing books with online reading capabilities.",
    longDescription:
      "Built a comprehensive e-commerce platform for book lovers featuring online and offline book browsing, secure payment integration with Stripe, shopping cart functionality, and an innovative online reading feature. The platform includes user account management, order tracking, and administrative dashboard for inventory management.",
    image: "/bookish.png",
    technologies: ["JavaScript", "EJS", "Express.js", "MongoDB", "Stripe"],
    category: "E-commerce",
    liveUrl: "https://books-fd4v.onrender.com/",
    githubUrl: "https://github.com/ujjwalsingh/bookish",
    duration: "4 months",
    teamSize: "Solo Project",
    role: "Full-Stack Developer",
    challenges: [
      "Integrating secure payment processing with Stripe",
      "Implementing online book reading functionality",
      "Building comprehensive admin dashboard",
    ],
    outcomes: [
      "Successfully integrated payment processing",
      "Created innovative online reading feature",
      "Built complete e-commerce solution",
    ],
  },
]

const categories = ["All", "Web Application", "E-commerce"]

export function PortfolioSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index])
            }, index * 100)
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
  }, [filteredProjects])

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter((project) => project.category === selectedCategory))
    }
    setVisibleItems([]) // Reset visibility when filtering
  }, [selectedCategory])

  return (
    <section id="projects" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A showcase of impactful projects demonstrating technical expertise and problem-solving skills
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={`${project.title}-${selectedCategory}`}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-95"
              }`}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="secondary">
                          <Eye className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6">
                          <img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-64 object-cover rounded-lg"
                          />

                          <div className="grid md:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2 text-primary" />
                              <span>{project.duration}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2 text-primary" />
                              <span>{project.teamSize}</span>
                            </div>
                            <Badge variant="secondary">{project.role}</Badge>
                          </div>

                          <p className="text-muted-foreground leading-relaxed">{project.longDescription}</p>

                          <div>
                            <h4 className="font-semibold mb-2">Technologies Used:</h4>
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map((tech, techIndex) => (
                                <Badge key={techIndex} variant="outline">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Key Challenges:</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {project.challenges.map((challenge, challengeIndex) => (
                                <li key={challengeIndex} className="flex items-start">
                                  <span className="text-primary mr-2">•</span>
                                  {challenge}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Key Outcomes:</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {project.outcomes.map((outcome, outcomeIndex) => (
                                <li key={outcomeIndex} className="flex items-start">
                                  <span className="text-green-500 mr-2">✓</span>
                                  {outcome}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex space-x-4">
                            {project.liveUrl && (
                              <Button asChild>
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Live Demo
                                </a>
                              </Button>
                            )}
                            {project.githubUrl && (
                              <Button variant="outline" asChild>
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4 mr-2" />
                                  Source Code
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    {project.liveUrl && (
                      <Button size="sm" variant="secondary" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold mb-2 text-balance">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
