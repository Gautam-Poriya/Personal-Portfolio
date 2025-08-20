import { useEffect, useState } from "react";
import rightImage from "../gautam_gmail_profile.jpg";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 pt-16 lg:pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 opacity-90"></div>
      <div className="absolute top-20 left-20 w-64 h-64 md:w-80 md:h-80 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
      <div
        className="absolute top-40 right-20 w-64 h-64 md:w-80 md:h-80 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-64 h-64 md:w-80 md:h-80 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Main Heading */}
            <h1 className="hero-title font-bold text-white mb-6 sm:mb-8 lg:mb-10 animate-slide-up">
              Creative Full Stack <br />
              <span className="gradient-text-dark">Developer</span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 lg:mb-16 max-w-2xl leading-relaxed animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              I specialize in crafting digital products that are both
              technically solid and visually intuitive using the MERN stack.
            </p>

            {/* Stats */}
            {/* <div className="flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12 mb-8 sm:mb-12 lg:mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">5+</div>
                <div className="text-gray-400 text-sm sm:text-base">Years Experience</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">100+</div>
                <div className="text-gray-400 text-sm sm:text-base">Projects Completed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">50+</div>
                <div className="text-gray-400 text-sm sm:text-base">Happy Clients</div>
              </div>
            </div> */}

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start animate-slide-up"
              style={{ animationDelay: "0.6s" }}
            >
              <button
                onClick={() => scrollToSection("#portfolio")}
                className="btn-primary-dark animate-glow"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-secondary-dark bg-white/10 border-white/30 text-white hover:bg-white hover:text-gray-900"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            className="flex justify-center lg:justify-end animate-slide-up"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img
                  src={rightImage}
                  alt="Professional male developer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Elements around image */}
              <div
                className="absolute -top-4 -right-4 w-16 h-16 bg-blue-500 rounded-full opacity-80 animate-bounce"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-500 rounded-full opacity-80 animate-bounce"
                style={{ animationDelay: "2s" }}
              ></div>
              <div className="absolute top-1/2 -left-8 w-8 h-8 bg-indigo-500 rounded-full opacity-60 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional floating elements for mobile */}
      <div
        className="md:hidden absolute top-1/4 left-4 w-16 h-16 bg-white/20 rounded-full opacity-30 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="md:hidden absolute bottom-1/4 right-4 w-12 h-12 bg-white/20 rounded-full opacity-30 animate-float"
        style={{ animationDelay: "3s" }}
      ></div>

      {/* Gradient overlay for seamless transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
    </section>
  );
};

export default Hero;
