import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-32 md:py-48">
      <div className="space-y-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed max-w-2xl">
            I'm always interested in hearing about new opportunities,
            collaborations, or just chatting about tech. Feel free to reach out!
          </p>
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="mailto:dsiddiq2@uic.edu"
            className="bg-white rounded-lg border border-gray-200 p-6 hover:border-purple-500 transition-colors group"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
              Email
            </h3>
            <p className="text-gray-600">
              dsiddiq2@uic.edu
            </p>
          </a>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Location
            </h3>
            <p className="text-gray-600">Chicago, IL</p>
          </div>
        </div>

        {/* Social links */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Connect
          </h2>
          <div className="flex gap-4">
            <a
              href="https://github.com/daniyal0506"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg border border-gray-200 hover:border-purple-500 transition-colors group"
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="text-xl text-gray-700 group-hover:text-purple-600 transition-colors"
              />
              <span className="font-medium text-gray-700 group-hover:text-purple-600 transition-colors">
                GitHub
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/daniyalsiddiq/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg border border-gray-200 hover:border-purple-500 transition-colors group"
            >
              <FontAwesomeIcon
                icon={faLinkedin}
                className="text-xl text-gray-700 group-hover:text-purple-600 transition-colors"
              />
              <span className="font-medium text-gray-700 group-hover:text-purple-600 transition-colors">
                LinkedIn
              </span>
            </a>
          </div>
        </div>

        {/* Optional: Contact form */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Or send a message
          </h2>
          <form
            action="https://getform.io/f/17e26fce-5d6a-476b-a0eb-6a581b76266a"
            method="POST"
            className="space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 resize-none"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
