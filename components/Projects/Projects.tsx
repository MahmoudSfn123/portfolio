"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCalendar,
  FaUser,
  FaCheckCircle,
  FaDownload,
} from "react-icons/fa";
import { VscJson } from 'react-icons/vsc';
import { projectsData, projectFilters } from "@/constant/constant";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("web");

  const filteredProjects = projectsData.filter(
    (project) => project.category === activeFilter
  );

  return (
    <div className="relative pt-20 pb-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-40 left-20 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative w-[90%] xl:w-[85%] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeIn">
          <p className="text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2">
            My Work
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto">
            Real-world projects showcasing my expertise in full-stack
            development, AI integration, and modern web technologies.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {projectFilters.map((filter, index) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-all duration-300 animate-slideUp hover:cursor-pointer ${
                activeFilter === filter.id
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-105"
                  : "bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-cyan-500/20"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 overflow-hidden animate-slideUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-700 group">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 opacity-100 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>

                <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold z-20">
                  {project.type}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 mb-4 text-xs sm:text-sm text-slate-400">
                  <div className="flex items-center space-x-1">
                    <FaCalendar className="w-3 h-3" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FaUser className="w-3 h-3" />
                    <span>{project.supervisor}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-cyan-500/10 text-cyan-400 rounded text-xs font-medium border border-cyan-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-slate-700/50 text-slate-400 rounded text-xs font-medium">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Key Features */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase mb-2">
                    Key Features:
                  </p>
                  <ul className="space-y-1">
                    {project.features.slice(0, 5).map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-xs sm:text-sm text-slate-400"
                      >
                        <FaCheckCircle className="w-3 h-3 text-cyan-400 mr-2 mt-1 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-slate-700">
                  {/* Conditional button for AI Workflows vs regular projects */}
                  {project.category === "ai" && project.workflowJsonLink ? (
                    <Link
                      href={project.workflowJsonLink}
                      download
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-all duration-300 text-sm font-medium group/btn"
                    >
                      <VscJson className="w-5 h-5 group-hover/btn:scale-110 transition-transform duration-300 text-yellow-400" />
                      <span>JSON</span>
                      <FaDownload className="w-3 h-3 text-yellow-400" />
                    </Link>
                  ) : (
                    <Link
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-all duration-300 text-sm font-medium group/btn"
                    >
                      <FaGithub className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                      <span>Code</span>
                    </Link>
                  )}

                  <Link
                    href={project.videoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg transition-all duration-300 text-sm font-medium group/btn"
                  >
                    <FaExternalLinkAlt className="w-3 h-3 group-hover/btn:scale-110 transition-transform duration-300" />
                    <span>Live</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out both;
        }
      `}</style>
    </div>
  );
};

export default Projects;