"use client";
import React, { useState } from "react";
import { TbBrandCSharp,TbBrandPrisma } from 'react-icons/tb';
import { BsFiletypeScss } from 'react-icons/bs';
import { 
    VscJson ,
    VscVscode,
} from 'react-icons/vsc';
import {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaGitAlt,
  FaDocker,
  FaHtml5,
  FaCss3Alt,
  FaFileImage,
  FaBrain,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiOllama,
  SiExpress,
  SiNgrok,
  SiLaravel,
  SiPostman,
  SiKalilinux,
  SiGithub,
  SiVercel,
  SiOpenai,
  SiXampp,
  SiN8N,
  SiDotnet,
} from "react-icons/si";

import { IconType } from "react-icons";
import {
  skillCategories,
  skillTabs,
  additionalCompetencies,
  SkillCategory,
} from "@/constant/constant";

// Icon mapping object with proper typing
const iconMap: Record<string, IconType> = {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaGitAlt,
  FaDocker,
  FaHtml5,
  FaCss3Alt,
  FaFileImage,
  FaBrain,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiOllama,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiExpress,
  SiLaravel,
  SiN8N,
  SiNgrok,
  SiKalilinux,
  SiXampp,
  SiPostman,
  SiGithub,
  SiVercel,
  SiDotnet,
  SiOpenai,
  VscJson,
  VscVscode,
  TbBrandCSharp,
  TbBrandPrisma,
  BsFiletypeScss
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState<SkillCategory>("frontend");

  return (
    <div className="relative pt-20 pb-20 bg-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative w-[90%] xl:w-[85%] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeIn">
          <p className="text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2">
            My Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto">
            Proficient in modern technologies and frameworks to build scalable,
            high-performance applications.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {skillTabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-all duration-300 animate-slideUp ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-105"
                  : "bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-cyan-500/20"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {skillCategories[activeTab].map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || FaBrain;

            return (
              <div
                key={skill.name}
                className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Skill Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent
                        className={`${skill.color
                          .split(" ")[0]
                          .replace("from-", "text-")}`}
                      />
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold text-white ${skill.nameHoverColor} transition-colors duration-300`}>
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-cyan-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg`}
                    style={{
                      width: `${skill.level}%`,
                      boxShadow: `0 0 20px rgba(6, 182, 212, 0.5)`,
                    }}
                  >
                    {/* Animated shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                </div>

                {/* Level indicator */}
                <div className="flex justify-between mt-2 text-xs text-slate-500">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills Summary */}
        <div
          className="mt-16 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 sm:p-12 rounded-2xl border border-cyan-500/20 animate-slideUp"
          style={{ animationDelay: "0.6s" }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8">
            Additional <span className="text-cyan-400">Competencies</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {additionalCompetencies.map((competency, index) => (
              <div
                key={competency}
                className="group flex items-center space-x-2 bg-slate-800/30 px-4 py-3 rounded-lg border border-cyan-500/10 hover:border-cyan-400/30 hover:bg-slate-800/50 transition-all duration-300 animate-slideUp"
                style={{ animationDelay: `${0.7 + index * 0.05}s` }}
              >
                <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white transition-colors duration-300">
                  {competency}
                </span>
              </div>
            ))}
          </div>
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

export default Skills;
