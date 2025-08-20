import { useState, useEffect } from 'react'

const Services = () => {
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

    const element = document.getElementById('services')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'A full-stack web app that lets users upload PDF files, select parsing modes (Fast, Accurate, Premium), and extract structured content in formats like plain text, JSON, Markdown, XLSX, and image layout.',
      icon: '🌐',
      features: ['Responsive Design', 'PDF Upload & Parsing Modes', 'Google Authentication','Multi-Format Output','Data Storage with PostgreSQL']
    },
    {
      id: 2,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android using React Native and Flutter.',
      icon: '📱',
      features: ['Cross-platform', 'Native Performance', 'App Store Ready']
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces designed with user experience in mind.',
      icon: '🎨',
      features: ['User Research', 'Wireframing', 'Prototyping']
    },
    {
      id: 4,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions using AWS, Azure, and Google Cloud.',
      icon: '☁️',
      features: ['AWS Services', 'DevOps', 'CI/CD Pipeline']
    },
    {
      id: 5,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs built with Node.js, Python, and modern database technologies.',
      icon: '🔌',
      features: ['REST APIs', 'GraphQL', 'Database Design']
    },
    {
      id: 6,
      title: 'Consulting',
      description: 'Technical consulting and architecture planning for startups and established businesses.',
      icon: '💡',
      features: ['Technical Planning', 'Code Review', 'Mentoring']
    }
  ]

  return (
    <section id="services" className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Gradient overlay for seamless transition from about */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 via-gray-900/80 to-transparent"></div>
      {/* Gradient overlay for seamless transition to portfolio */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="section-title font-bold text-white mb-6">
            My <span className="gradient-text-dark">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            I offer comprehensive digital solutions to help your business grow and succeed in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:bg-gray-800/70 hover:border-gray-600/50 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Service Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {service.icon}
              </div>

              {/* Service Content */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                    <svg className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Button */}
              <div className="mt-6">
                <button className="text-blue-400 font-semibold hover:text-blue-300 transition-colors duration-200 group-hover:translate-x-2  ">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-300 mb-8">
            Don't see what you're looking for? Let's discuss your project!
          </p>
          <button className="btn-primary-dark">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  )
}

export default Services 