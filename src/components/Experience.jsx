import React from "react";
import experience from "../data/experience";

function Experience() {
  const education = [
    {
      degree: "Master of Science in Computer Science",
      school: "Georgia Institute of Technology",
      location: "Atlanta, GA",
      year: "Expected January 2027",
      gpa: null
    },
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Illinois Chicago",
      location: "Chicago, IL",
      year: "May 2025",
      gpa: "3.9/4.0"
    }
  ];

  const certifications = [
    {
      name: "Security+",
      issuer: "CompTIA",
      year: "September 2025"
    }
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
      {/* Experience Section */}
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <div
              key={index}
              className="group relative pl-8 pb-8 border-l-2 border-gray-200 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 transform -translate-x-[9px] w-4 h-4 rounded-full bg-purple-600 border-4 border-white"></div>

              <div className="space-y-2">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-purple-600 font-medium">
                      {item.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>{item.year}</span>
                    <span>•</span>
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Link */}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-600 hover:underline"
                  >
                    View project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-12">
          Education
        </h2>

        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-100"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.degree}
                  </h3>
                  <p className="text-purple-600 font-medium mt-1">
                    {item.school}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{item.location}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-gray-900 font-medium">{item.year}</p>
                  {item.gpa && (
                    <p className="text-sm text-gray-600 mt-1">GPA: {item.gpa}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Section */}
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-purple-600 mb-12">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-purple-500 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {cert.name}
              </h3>
              <p className="text-purple-600 font-medium text-sm">
                {cert.issuer}
              </p>
              <p className="text-gray-600 text-sm mt-2">{cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
