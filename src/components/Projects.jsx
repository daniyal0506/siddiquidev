import React from "react";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-16">
        Projects
      </h2>

      <div className="space-y-12">
        {projects.map((project, index) => (
          <div key={index}>
            <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
              {/* Project image */}
              <div className="w-full md:w-1/2">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-8 aspect-video shadow-lg transition-all duration-300">
                  <img
                    src={project.imgUrl}
                    alt={project.title}
                    className="w-full h-full object-contain transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "./assets/placeholder-project.png";
                    }}
                  />
                </div>
              </div>

              {/* Project info */}
              <div className="w-full md:w-1/2 space-y-4">
                <h3 className="text-3xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-300 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-purple-600 font-medium hover:gap-4 transition-all group"
                  >
                    View Project
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Divider line except for last item */}
            {index < projects.length - 1 && (
              <div className="mt-12 border-t border-gray-200"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
