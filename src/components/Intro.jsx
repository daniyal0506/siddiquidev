import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faAnglesDown } from "@fortawesome/free-solid-svg-icons";

function Intro() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center py-16 relative" data-aos="fade-up">
      <div className="max-w-4xl w-full text-center px-4">
        <div className="mb-8">
          <img
            className="h-32 w-32 rounded-full border-4 border-gray-200 dark:border-gray-700 shadow-xl mx-auto mb-6 transition-transform duration-300 hover:scale-105"
            src="./assets/me-img.jpeg"
            alt="Profile"
          />
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 text-transparent bg-clip-text">
            Daniyal Siddiqui
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Backend Software Engineer
          </p>
          <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-6">
            Java | Spring Boot | Microservices
          </p>
          <div className="flex justify-center space-x-4 mb-8">
            <a
              href="https://github.com/daniyal0506"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faGithub} className="h-6 w-6 text-gray-800 dark:text-gray-200" />
            </a>
            <a
              href="https://www.linkedin.com/in/daniyalsiddiq/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faLinkedinIn} className="h-6 w-6 text-gray-800 dark:text-gray-200" />
            </a>
          </div>
        </div>

        <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          <p className="text-xl font-medium text-gray-800 dark:text-gray-100">
            Backend Software Engineer specializing in building scalable, high-performance
            systems with Java and Spring Boot
          </p>
          <p>
            Based in Chicago, I architect and develop robust microservices that handle
            millions of transactions. With expertise in Java, Spring Boot, and distributed
            systems, I focus on writing clean, maintainable code that scales efficiently
            and delivers real business value.
          </p>
          <p>
            My experience includes optimizing claims processing systems at Health Care Service
            Corporation, where I enhanced 10+ microservices, achieved 100% test coverage,
            and reduced deployment times by 30% through automated CI/CD pipelines.
          </p>
          <p>
            I'm passionate about performance optimization, test-driven development, and
            building systems that are reliable, maintainable, and battle-tested in production.
            Always eager to tackle complex technical challenges and collaborate with talented teams.
          </p>
        </div>
      </div>

      <div className="absolute bottom-8">
        <FontAwesomeIcon 
          icon={faAnglesDown} 
          className="text-gray-400 dark:text-gray-600 animate-bounce" 
          size="lg" 
        />
      </div>
    </div>
  );
}

export default Intro;
