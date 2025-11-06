import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";

function ExperienceItem({ year, title, duration, details, link, location }) {
  return (
    <li className="mb-10 ml-6">
      <div className="absolute w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full -left-2 border-4 border-white dark:border-gray-900"></div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
        <div className="flex flex-wrap items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
              {year}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {duration}
            </span>
          </div>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm flex items-center space-x-1"
            >
              <span>View Work</span>
              <FontAwesomeIcon icon={faExternalLinkAlt} className="text-xs" />
            </a>
          )}
        </div>

        <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h4>
        <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4 flex items-center">
          <FontAwesomeIcon icon={faCircle} className="text-xs mr-2" />
          {location}
        </p>

        <div className="text-gray-600 dark:text-gray-300 space-y-2">
          {details.split('\n').map((point, index) => {
            const trimmed = point.trim();
            if (!trimmed) return null;

            return (
              <p key={index} className="leading-relaxed">
                {trimmed}
              </p>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export default ExperienceItem;
