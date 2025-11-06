import React from "react";

function Footer() {
  return (
    <footer className="max-w-4xl mx-auto px-6 py-16 border-t border-gray-200 dark:border-gray-800">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          © {new Date().getFullYear()} Daniyal Siddiqui
        </p>

        <div className="flex gap-6">
          <a
            href="mailto:dsiddiq2@uic.edu"
            className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-colors"
          >
            Email
          </a>
          <a
            href="https://github.com/daniyal0506"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/daniyalsiddiq/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
