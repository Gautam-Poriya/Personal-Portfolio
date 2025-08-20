import { useState, useEffect } from 'react'

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('portfolio')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      id: 1,
      title: "PDF Parsing & Conversion Tool",
      category: "web",
      description: "A full-stack web application that allows users to upload PDF files and convert them into multiple formats including text, images, XLSX, JSON, and structured data. Features parsing mode options (Fast, Accurate, Premium) with real-time preview and download capabilities.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Firebase"],
      liveUrl: "https://file-sculpt-prase-poc-complete.onrender.com/",
      githubUrl: "https://github.com/Gautam-Poriya/File-Sculpt"
    },
    {
      id: 2,
      title: "Smart Parking Management System",
      category: "iot",
      description: "A comprehensive IoT-based parking management solution using MERN stack. Provides real-time parking space availability, reservation system, and GPS-based navigation to guide users to their reserved parking spots within parking lots.",
             image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "IoT", "GPS"],
      liveUrl: "#",
      githubUrl: "https://github.com/Gautam-Poriya/parking-system"
    },
    {
      id: 3,
      title: "Task Management Scrum Model",
      category: "web",
      description: "A comprehensive project management application built on Scrum methodology. Features sprint planning, backlog management, user story tracking, burndown charts, and team collaboration tools for agile development workflows.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB","Shadcn UI"],
      liveUrl: "#",
      githubUrl: "https://github.com/Gautam-Poriya/Task-Management-App"
    },
    // {
    //   id: 3,
    //   title: "E-commerce Platform",
    //   category: "web",
    //   description: "A complete e-commerce solution built with modern web technologies. Features user authentication, product management, shopping cart, payment integration, and responsive design for optimal user experience.",
    //   image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    //   tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Stripe"],
    //   liveUrl: "#",
    //   githubUrl: "#"
    // },
    // {
    //   id: 4,
    //   title: "Task Management App",
    //   category: "web",
    //   description: "A collaborative task management application with real-time updates, team collaboration features, and intuitive user interface. Built with modern web technologies for seamless project management.",
    //   image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
    //   tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    //   liveUrl: "#",
    //   githubUrl: "#"
    // },
    // {
    //   id: 5,
    //   title: "Weather Dashboard",
    //   category: "web",
    //   description: "A beautiful weather application with real-time data, location services, and interactive weather maps. Provides detailed weather forecasts and historical data visualization.",
    //   image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&h=300&fit=crop",
    //   tech: ["React.js", "Weather API", "Chart.js", "Tailwind CSS"],
    //   liveUrl: "#",
    //   githubUrl: "#"
    // },
    // {
    //   id: 6,
    //   title: "Data Analytics Dashboard",
    //   category: "web",
    //   description: "An interactive dashboard for data visualization and business intelligence. Features real-time data processing, customizable charts, and comprehensive reporting capabilities.",
    //   image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    //   tech: ["React.js", "Node.js", "PostgreSQL", "Chart.js", "D3.js"],
    //   liveUrl: "#",
    //   githubUrl: "#"
    // }
  ]



  return (
    <section id="portfolio" className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Gradient overlay for seamless transition from services */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 via-gray-900/80 to-transparent"></div>
      {/* Gradient overlay for seamless transition to testimonials */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="section-title font-bold text-white mb-6">
            My <span className="gradient-text-dark">Portfolio</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Here are some of my recent projects showcasing my expertise in full-stack development, IoT solutions, and modern web technologies. Each project represents real-world problem-solving and technical innovation.
          </p>
        </div>

        

                 {/* Projects Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden transition-all duration-500 hover:bg-gray-800/70 hover:border-gray-600/50 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                {/* Project Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                                     <a
                     href={project.githubUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                   >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                                     <a
                     href={project.liveUrl}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                   >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 text-sm rounded-full font-medium hover:bg-blue-500/20 hover:text-blue-300 transition-colors duration-200 border border-gray-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                                 {/* View Details Button */}
                 {/* <a 
                   href={project.liveUrl}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-blue-400 font-semibold hover:text-blue-300 transition-colors duration-200 inline-flex items-center"
                 >
                   View Details →
                 </a> */}
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  )
}

export default Portfolio 