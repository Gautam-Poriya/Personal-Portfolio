import { useState, useEffect } from 'react'

const About = () => {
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

    const element = document.getElementById('about')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const skills = [
    'MERN Stack', 'Prisma', 'Express.js', 'MySQL', 'Docker', 'React', 'JavaScript', 'TypeScript', 'Node.js', 'MongoDB'
  ]



  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Gradient overlay for seamless transition from hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 via-gray-900/80 to-transparent"></div>
      {/* Gradient overlay for seamless transition to services */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Left Column - Developer Visual */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="h-full">
              {/* Main Code Editor Container */}
              <div className="w-full h-full min-h-[500px] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                {/* Code Editor Header */}
                <div className="bg-gray-700 px-4 py-3 flex items-center space-x-2">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="ml-4 text-gray-300 text-sm font-mono">developer.jsx</div>
                </div>
                
                {/* Code Content */}
                <div className="p-6 font-mono text-sm">
                  <pre className="text-gray-300">
{`import { useState, useEffect } from 'react';

const Developer = () => {
  const [passion, setPassion] = useState('coding');
  
  return (
    <div>
      <h1>Building the future</h1>
      <p>One line of code at a time</p>
    </div>
  );
};

export default Developer;`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="h-full flex flex-col justify-center space-y-8">
              {/* Header Section */}
              <div>
                <h2 className="section-title font-bold text-white mb-6 text-3xl lg:text-4xl">
                  About <span className="gradient-text-dark">Me</span>
                </h2>
                                 <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                   I'm a Full Stack Developer skilled in building scalable web applications with React, 
                   Tailwind CSS, Redux, Node.js, Express, and Prisma. I've worked with databases like 
                   PostgreSQL and MongoDB, and implemented secure authentication using Firebase and JWT.
                 </p>
                 <p className="text-lg text-gray-300 leading-relaxed">
                   My projects range from PDF parsing tools to IoT-based smart parking systems, 
                   reflecting my passion for solving real-world problems with technology. I'm always 
                   eager to learn, adapt, and deliver impactful solutions.
                 </p>
              </div>

              {/* Skills Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white">Technical Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <div 
                      key={skill}
                      className={`px-4 py-2 bg-gray-800/50 border border-blue-500/30 rounded-full text-blue-400 font-medium text-sm transition-all duration-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 hover:scale-105 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{ transitionDelay: `${index * 0.1}s` }}
                    >
                      #{skill}
                    </div>
                  ))}
                </div>
              </div>

                             {/* CTA Section */}
               <div className="flex flex-col sm:flex-row gap-4">
                 {/* <a 
                   href="/resume.html" 
                   className="btn-primary-dark flex-1 text-center"
                   target="_blank"
                   rel="noopener noreferrer"
                 >
                   View Resume
                 </a> */}
                 <a 
                   href="https://drive.google.com/file/d/15d5myNZsTydb8FZdBxO_6pHD_H8sszPX/view?usp=drive_link"
                   className="px-6 py-3 border border-blue-500 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all duration-300 flex-1 text-center"
                   target="_blank"
                   rel="noopener noreferrer"
                 >
                   Download Resume
                 </a>
               </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About 