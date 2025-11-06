import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faJava,
  faPython,
  faJs,
  faReact,
  faDocker,
  faGitAlt,
  faAws,
  faNodeJs,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDatabase,
  faServer,
  faCode,
  faCog,
} from "@fortawesome/free-solid-svg-icons";

function Skills() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const skillCategories = [
    {
      title: "Backend Development",
      icon: faServer,
      color: "from-blue-600 to-blue-400",
      skills: [
        { name: "Java", icon: faJava, level: "Expert" },
        { name: "Spring Boot", icon: faJava, level: "Expert" },
        { name: "Spring MVC", icon: faJava, level: "Advanced" },
        { name: "Spring Data JPA", icon: faJava, level: "Advanced" },
        { name: "Hibernate", icon: faDatabase, level: "Advanced" },
        { name: "RESTful APIs", icon: faServer, level: "Expert" },
        { name: "Microservices", icon: faCog, level: "Advanced" },
        { name: "JRules", icon: faCode, level: "Intermediate" },
      ],
    },
    {
      title: "Databases & Data",
      icon: faDatabase,
      color: "from-green-600 to-green-400",
      skills: [
        { name: "SQL", icon: faDatabase, level: "Advanced" },
        { name: "PostgreSQL", icon: faDatabase, level: "Advanced" },
        { name: "MySQL", icon: faDatabase, level: "Advanced" },
        { name: "Oracle DB", icon: faDatabase, level: "Intermediate" },
        { name: "MongoDB", icon: faDatabase, level: "Intermediate" },
        { name: "Redis", icon: faDatabase, level: "Intermediate" },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: faCog,
      color: "from-purple-600 to-purple-400",
      skills: [
        { name: "Jenkins", icon: faCog, level: "Advanced" },
        { name: "Docker", icon: faDocker, level: "Advanced" },
        { name: "UrbanCode Deploy", icon: faCog, level: "Intermediate" },
        { name: "Git", icon: faGitAlt, level: "Advanced" },
        { name: "Maven", icon: faCode, level: "Advanced" },
        { name: "Gradle", icon: faCode, level: "Intermediate" },
        { name: "AWS", icon: faAws, level: "Intermediate" },
      ],
    },
    {
      title: "Testing & Quality",
      icon: faCode,
      color: "from-orange-600 to-orange-400",
      skills: [
        { name: "JUnit", icon: faJava, level: "Expert" },
        { name: "Mockito", icon: faJava, level: "Advanced" },
        { name: "REST Assured", icon: faServer, level: "Advanced" },
        { name: "Integration Testing", icon: faCode, level: "Advanced" },
        { name: "Unit Testing", icon: faCode, level: "Expert" },
      ],
    },
    {
      title: "Other Languages",
      icon: faCode,
      color: "from-pink-600 to-pink-400",
      skills: [
        { name: "Python", icon: faPython, level: "Advanced" },
        { name: "JavaScript", icon: faJs, level: "Advanced" },
        { name: "TypeScript", icon: faJs, level: "Intermediate" },
        { name: "C++", icon: faCode, level: "Intermediate" },
        { name: "Node.js", icon: faNodeJs, level: "Intermediate" },
        { name: "React", icon: faReact, level: "Intermediate" },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 text-transparent bg-clip-text">
            Technical Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Specialized in backend development with Java and Spring Boot,
            building scalable microservices and robust APIs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div className="flex items-center mb-6">
                <div
                  className={`p-3 rounded-lg bg-gradient-to-r ${category.color} mr-4`}
                >
                  <FontAwesomeIcon
                    icon={category.icon}
                    className="text-white text-xl"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={skill.icon}
                      className="text-gray-600 dark:text-gray-400"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        {skill.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {skill.level}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Strengths */}
        <div
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 rounded-xl p-8 text-white"
          data-aos="fade-up"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Core Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">100%</div>
              <p className="text-blue-100">Test Coverage Achievement</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">10+</div>
              <p className="text-blue-100">Microservices Enhanced</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">30%</div>
              <p className="text-blue-100">Deployment Time Reduction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
