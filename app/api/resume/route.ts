import { NextResponse } from "next/server"

export async function GET() {
  const resumeData = {
    personal: {
      name: "Ujjwal Singh",
      title: "Third Year Undergraduate - Computer Science",
      subtitle: "Full-Stack Developer & Problem Solver",
      email: "profujjwal007@gmail.com",
      phone: "6386664969",
      location: "Indian Institute of Information Technology, Sri City",
      bio: "Passionate computer science student with expertise in full-stack web development and a strong foundation in data structures and algorithms. Currently pursuing B.Tech at IIIT Sri City with hands-on experience in building scalable web applications.",
      github: "https://github.com/ujjwalsingh",
      linkedin: "https://linkedin.com/in/ujjwalsingh",
      resumeFile: "/ujjwal-singh-resume.pdf",
    },
    education: [
      {
        institution: "Indian Institute of Information Technology, Sri City",
        degree: "B.Tech in Computer Science",
        duration: "August 2023 - July 2027",
        grade: "7.6/10.00 CGPA",
        description:
          "Currently pursuing Bachelor of Technology in Computer Science with focus on software development, algorithms, and system design.",
      },
      {
        institution: "Delhi Public School Eldeco, Lucknow",
        degree: "CBSE Board - Class XII",
        duration: "2021 - 2022",
        grade: "93%",
        description: "Completed higher secondary education with distinction in Science stream.",
      },
      {
        institution: "Delhi Public School Eldeco, Lucknow",
        degree: "CBSE Board - Class X",
        duration: "2019 - 2020",
        grade: "93.6%",
        description: "Completed secondary education with excellent academic performance.",
      },
    ],
    skills: {
      "Programming Languages": [
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 85 },
        { name: "C++", level: 80 },
        { name: "C", level: 75 },
        { name: "Java", level: 70 },
      ],
      "Web Technologies": [
        { name: "React", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "Next.js", level: 80 },
        { name: "TypeScript", level: 75 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 85 },
        { name: "Socket.io", level: 80 },
      ],
      Databases: [
        { name: "MongoDB", level: 80 },
        { name: "MySQL", level: 75 },
      ],
      "Tools & Others": [
        { name: "Git", level: 85 },
        { name: "Figma", level: 70 },
        { name: "MATLAB", level: 65 },
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Version Control", level: 80 },
      ],
    },
    experience: [
      {
        company: "MATRIX Technical Club",
        position: "Domain Lead - Web Development",
        duration: "August 2025 - Present",
        location: "IIIT Sri City",
        description: "Leading the web development domain and mentoring junior members in modern web technologies.",
        achievements: [
          "Leading a team of 15+ developers in various web development projects",
          "Organizing workshops and technical sessions on React and Node.js",
          "Mentoring students in full-stack development best practices",
        ],
        technologies: ["React", "Node.js", "MongoDB", "Git"],
      },
      {
        company: "ENIGMA Technical Club",
        position: "Core Member - Web Development",
        duration: "September 2024 - Present",
        location: "IIIT Sri City",
        description:
          "Contributing as a technical team member in the Web Development domain, working on club projects and events.",
        achievements: [
          "Developed club website with modern responsive design",
          "Collaborated on multiple hackathon projects",
          "Participated in technical discussions and code reviews",
        ],
        technologies: ["JavaScript", "React", "Express.js", "CSS"],
      },
    ],
    projects: [
      {
        title: "Chattly - Realtime Chat Application",
        description:
          "A real-time chat application with user authentication and WebSocket-based messaging for seamless communication.",
        longDescription:
          "Developed a comprehensive real-time chat application featuring user authentication, private messaging, group chats, and real-time notifications. The application uses WebSocket technology for instant message delivery and includes features like message history, user status indicators, and file sharing capabilities.",
        technologies: ["React", "Express.js", "Socket.io", "MongoDB", "JWT"],
        features: [
          "Real-time messaging with Socket.io",
          "User authentication and authorization",
          "Private and group chat functionality",
          "Message history and persistence",
          "Online/offline user status",
          "File sharing capabilities",
        ],
        github: "https://github.com/ujjwalsingh/chattly",
        demo: "https://chattly-demo.vercel.app",
        image: "/chattly-project.png",
        category: "Web Application",
      },
      {
        title: "Bookish - E-commerce Platform",
        description:
          "A full-stack e-commerce website for browsing, managing, and purchasing books with online reading capabilities.",
        longDescription:
          "Built a comprehensive e-commerce platform for book lovers featuring online and offline book browsing, secure payment integration with Stripe, shopping cart functionality, and an innovative online reading feature. The platform includes user account management, order tracking, and administrative dashboard for inventory management.",
        technologies: ["JavaScript", "EJS", "Express.js", "MongoDB", "Stripe"],
        features: [
          "Book browsing and search functionality",
          "Shopping cart and checkout system",
          "Stripe payment integration",
          "Online book reading feature",
          "User account management",
          "Order history and tracking",
          "Admin dashboard for inventory",
        ],
        github: "https://github.com/ujjwalsingh/bookish",
        demo: "https://bookish-ecommerce.vercel.app",
        image: "/bookish-project.png",
        category: "E-commerce",
      },
    ],
    achievements: [
      {
        title: "Second Runner-up",
        organization: "AGENTICA Hackathon",
        date: "2024",
        description: "Secured third position in a competitive hackathon focusing on AI and web development solutions.",
      },
      {
        title: "Participant",
        organization: "GLOBE GAME JAM 2025",
        date: "2025",
        description:
          "Participated in the global game development competition, showcasing creativity and technical skills.",
      },
      {
        title: "Course Completion",
        organization: "Supervised Machine Learning",
        date: "2024",
        description: "Successfully completed comprehensive course on Regression & Classification in Machine Learning.",
      },
    ],
    
    
    volunteering: [
      {
        organization: "MATRIX Technical Club",
        role: "Web Development Domain Lead",
        duration: "2025 September- Present",
        description:
          "Organizing technical workshops and coding bootcamps for junior students, helping them learn modern web development technologies and best practices.",
      },
      {
        organization: "College Coding Community",
        role: "Web Development Core",
        duration: "2024 August- 2025 August",
        description:
          "Assisted in developing the college coding community’s website and in organizing workshops and coding bootcamps.",
      },
    ],
  }

  return NextResponse.json(resumeData)
}
