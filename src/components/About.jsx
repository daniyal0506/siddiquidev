import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faJava,
  faPython,
  faReact,
  faNodeJs,
  faGitAlt,
  faDocker,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDatabase,
  faLeaf,
  faCode,
  faCog,
} from "@fortawesome/free-solid-svg-icons";

function About() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillCategories = [
    {
      title: "Languages",
      skills: [
        {
          name: "Java",
          icon: faJava,
          usedIn: {
            projects: ["Three Card Poker"],
            experiences: ["Associate Developer - HCSC", "Associate Developer Intern - HCSC"]
          }
        },
        {
          name: "Python",
          icon: faPython,
          usedIn: {
            projects: ["Pacman Python Game"],
            experiences: ["NLP Intern - UIC"]
          }
        },
        {
          name: "JavaScript",
          icon: faCode,
          usedIn: {
            projects: ["GradePulse"],
            experiences: ["Associate Developer - HCSC", "Associate Developer Intern - HCSC"]
          }
        },
        {
          name: "C++",
          icon: faCode,
          usedIn: {
            projects: ["Huffman Encoding", "Search Engine - Inverted Index"],
            experiences: ["Teaching Assistant - DSA"]
          }
        },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        {
          name: "Spring Boot",
          icon: faLeaf,
          usedIn: {
            projects: [],
            experiences: ["Associate Developer - HCSC", "Associate Developer Intern - HCSC"]
          }
        },
        {
          name: "React",
          icon: faReact,
          usedIn: {
            projects: ["GradePulse"],
            experiences: []
          }
        },
        {
          name: "Node.js",
          icon: faNodeJs,
          usedIn: {
            projects: ["GradePulse"],
            experiences: []
          }
        },
      ],
    },
    {
      title: "Databases",
      skills: [
        {
          name: "SQL",
          icon: faDatabase,
          usedIn: {
            projects: [],
            experiences: ["Associate Developer - HCSC", "Associate Developer Intern - HCSC"]
          }
        },
        {
          name: "PostgreSQL",
          icon: faDatabase,
          usedIn: {
            projects: ["GradePulse"],
            experiences: ["Associate Developer - HCSC"]
          }
        },
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        {
          name: "Git",
          icon: faGitAlt,
          usedIn: {
            projects: ["All Projects"],
            experiences: ["All Experiences"]
          }
        },
        {
          name: "Docker",
          icon: faDocker,
          usedIn: {
            projects: [],
            experiences: ["Associate Developer - HCSC"]
          }
        },
        {
          name: "Jenkins",
          icon: faCog,
          usedIn: {
            projects: [],
            experiences: ["Associate Developer - HCSC", "Associate Developer Intern - HCSC"]
          }
        },
      ],
    },
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <div className="space-y-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-purple-600 mb-6">
            About Me
          </h1>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              Software Engineer based in Chicago with a passion for building things that make life easier (or at least less annoying). I love solving real-world problems through clean, efficient code and am always on the lookout for new tools, tech, and challenges to level up my skills.
            </p>
            <p>
              I'm particularly interested in the intersection between cybersecurity and software development, exploring how secure design and development practices can shape more resilient applications.
            </p>
            <p>
              I enjoy learning fast, collaborating with smart people, and turning ideas into working products. Whether it's a new framework or an obscure bug, I'm always curious and up for the challenge.
            </p>
          </div>
        </div>

        {/* Skills highlight */}
        <div>
          <h2 className="text-3xl font-bold text-purple-600 mb-8">
            What I Work With
          </h2>
          <div className="space-y-8">
            {skillCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="relative flex flex-col items-center justify-center p-5 bg-white rounded-xl border border-gray-200 hover:border-purple-500 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <FontAwesomeIcon
                        icon={skill.icon}
                        className="text-3xl text-gray-600 group-hover:text-purple-600 transition-colors mb-3"
                      />
                      <span className="text-sm font-medium text-gray-700 text-center">
                        {skill.name}
                      </span>

                      {/* Tooltip */}
                      {hoveredSkill === skill.name && (skill.usedIn.projects.length > 0 || skill.usedIn.experiences.length > 0) && (
                        <div className="absolute z-10 bottom-full mb-2 w-64 p-4 bg-gray-900 text-white rounded-lg shadow-xl">
                          <div className="text-xs space-y-2">
                            {skill.usedIn.projects.length > 0 && (
                              <div>
                                <p className="font-semibold text-purple-300 mb-1">Projects:</p>
                                <ul className="list-disc list-inside space-y-1">
                                  {skill.usedIn.projects.map((project, idx) => (
                                    <li key={idx}>{project}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {skill.usedIn.experiences.length > 0 && (
                              <div>
                                <p className="font-semibold text-purple-300 mb-1">Experience:</p>
                                <ul className="list-disc list-inside space-y-1">
                                  {skill.usedIn.experiences.map((exp, idx) => (
                                    <li key={idx}>{exp}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                          {/* Arrow */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                            <div className="border-8 border-transparent border-t-gray-900"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
