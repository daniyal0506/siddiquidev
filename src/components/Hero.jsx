import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Hero() {
  const [showContent, setShowContent] = useState(false);
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    // Trigger animations in sequence
    setTimeout(() => setShowContent(true), 300);
    setTimeout(() => setShowImage(true), 600);
  }, []);

  return (
    <section className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          {/* Left side - Content */}
          <div
            className={`flex-1 space-y-8 transform transition-all duration-1000 ${
              showContent
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Name and title */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-purple-600 leading-tight">
                Daniyal Siddiqui
              </h1>
              <div>
                <p className="text-2xl md:text-3xl text-gray-600 font-light">
                  Software Engineer
                </p>
                <p className="text-lg text-gray-600 italic mt-2">
                  Chicago, IL
                </p>
              </div>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-xl">
                Software Engineer based in Chicago with a passion for building things that make life easier (or at least less annoying).
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/daniyal0506"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 rounded-full bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FontAwesomeIcon icon={faGithub} className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/daniyalsiddiq/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 rounded-full bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-110"
              >
                <FontAwesomeIcon icon={faLinkedin} className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right side - Vertical Image */}
          <div
            className={`flex-shrink-0 transform transition-all duration-1000 ${
              showImage
                ? "opacity-100 translate-x-0 scale-100"
                : "opacity-0 translate-x-12 scale-95"
            }`}
          >
            <div className="relative">
              <img
                src="./assets/profile-pic.jpeg"
                alt="Daniyal Siddiqui"
                className="w-64 h-80 md:w-80 md:h-96 object-cover object-left-top rounded-3xl shadow-2xl border-8 border-purple-100"
              />
              {/* Optional: Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-100 rounded-full -z-10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
