"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react"

interface PersonalData {
  name: string
  title: string
  subtitle: string
  email: string
  phone: string
  location: string
  bio: string
  github: string
  linkedin: string
  resumeFile: string
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [typedText, setTypedText] = useState("")
  const [personalData, setPersonalData] = useState<PersonalData | null>(null)

  useEffect(() => {
    // Fetch resume data
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        setPersonalData(data.personal)
      })
      .catch((err) => console.error("Failed to fetch resume data:", err))

    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (personalData?.subtitle) {
      // Typing animation effect
      let index = 0
      const typingInterval = setInterval(() => {
        if (index < personalData.subtitle.length) {
          setTypedText(personalData.subtitle.slice(0, index + 1))
          index++
        } else {
          clearInterval(typingInterval)
        }
      }, 100)

      return () => clearInterval(typingInterval)
    }
  }, [personalData])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadResume = () => {
    if (personalData?.resumeFile) {
      const link = document.createElement("a")
      link.href = personalData.resumeFile
      link.download = `${personalData.name.replace(" ", "-")}-Resume.pdf`
      link.click()
    }
  }

  if (!personalData) {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </section>
    )
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-32 h-32 bg-accent/5 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-2xl">
              <img
                src="/Profile.png"
                alt={`${personalData.name} - ${personalData.title}`}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            <span className="block text-foreground">Hi, I'm</span>
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {personalData.name}
            </span>
          </h1>

          <div className="h-16 flex items-center justify-center mb-8">
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">{personalData.bio}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="group shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => scrollToSection("projects")}
            >
              View My Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="shadow-lg hover:shadow-xl transition-all duration-300 border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={downloadResume}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300 hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              className="group p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300 hover:scale-110"
              aria-label="Send Email"
            >
              <Mail className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("about")}
          className="p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300"
          aria-label="Scroll to About section"
        >
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </button>
      </div>
    </section>
  )
}
