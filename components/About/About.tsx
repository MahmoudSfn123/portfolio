"use client";
import React from "react";
import Link from "next/link";
import {
  FaCheckCircle,
  FaCode,
  FaLaptopCode,
  FaServer,
  FaRocket,
  FaLightbulb,
} from "react-icons/fa";

const About = () => {
  return (
    <div className="relative pt-20 pb-20 bg-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative w-[90%] xl:w-[85%] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeIn">
          <p className="text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full animate-slideIn"></div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto text-center mb-12 space-y-6">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white animate-slideUp">
            I&apos;m <span className="text-cyan-400">Mahmoud Saifan</span>
          </h3>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed animate-slideUp delay-100">
            I&apos;m a passionate Full Stack Developer specializing in building
            robust, scalable, and AI-powered web applications. With expertise in
            both frontend and backend development, I integrate modern
            technologies and AI tools to transform ideas into intelligent
            digital experiences.
          </p>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed animate-slideUp delay-200">
            I enjoy crafting clean code, intuitive interfaces, and seamless user
            experiences, while leveraging AI workflows, OCR, and automation to
            deliver innovative and impactful solutions. I&apos;m always learning and
            exploring new technologies to stay at the forefront of web
            development and AI.
          </p>
        </div>

        {/* Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 animate-slideUp delay-300">
            <h4 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">
              5+
            </h4>
            <p className="text-sm sm:text-base text-slate-400">
              Projects Completed
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 animate-slideUp delay-400">
            <h4 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">
              1+
            </h4>
            <p className="text-sm sm:text-base text-slate-400">
              Years Experience
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 animate-slideUp delay-500">
            <h4 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">
              10+
            </h4>
            <p className="text-sm sm:text-base text-slate-400">AI Workflows</p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 animate-slideUp delay-600">
            <h4 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2 group-hover:scale-110 transition-transform duration-300">
              20+
            </h4>
            <p className="text-sm sm:text-base text-slate-400">Technologies</p>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-700">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaCode className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Clean Code
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Writing maintainable, scalable, and well-documented code following
              industry best practices.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-800">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaLaptopCode className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Responsive Design
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Creating seamless experiences across all devices with mobile-first
              approach and modern UI/UX.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-900">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaServer className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Backend Mastery
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Building robust APIs, databases, and server-side logic for
              high-performance applications.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-1000">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaRocket className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Performance First
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Optimizing speed, efficiency, and user experience with
              cutting-edge performance techniques.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-1100">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaLightbulb className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Problem Solving
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Analytical thinking and creative solutions to complex technical
              challenges and requirements.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp delay-1200">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
              <FaCheckCircle className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white mb-3">
              Continuous Learning
            </h4>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Always exploring new technologies and improving skills.
            </p>
          </div>
        </div>

        {/* Quote Section */}
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 sm:p-12 rounded-2xl border border-cyan-500/20 animate-slideUp delay-1300">
          <div className="text-5xl sm:text-6xl text-cyan-400/20 mb-4">&apos;&apos;</div>
          <p className="text-lg sm:text-xl md:text-2xl text-white font-medium italic mb-4">
            &quot;Code is like humor. When you have to explain it, it&apos;s bad.&quot;
          </p>
          <p className="text-sm sm:text-base text-slate-400">- Cory House</p>
        </div>

        {/* CTA Button */}
        {/* CTA Button */}
        <div className="text-center mt-12 animate-slideUp delay-1400">
          <Link
            href="/cv/Mahmoud_Saifan-CV.pdf"
            download="Mahmoud_Saifan-CV.pdf"
            className="group px-8 py-3 text-sm sm:text-base cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-white inline-flex items-center space-x-2 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 font-medium relative overflow-hidden hover:scale-105 no-underline"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <span className="relative z-10">Download My Resume</span>
          </Link>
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
        @keyframes slideIn {
          from {
            width: 0;
          }
          to {
            width: 6rem;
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
        .animate-slideIn {
          animation: slideIn 1s ease-out 0.5s both;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out both;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-700 {
          animation-delay: 0.7s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
        .delay-900 {
          animation-delay: 0.9s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-1100 {
          animation-delay: 1.1s;
        }
        .delay-1200 {
          animation-delay: 1.2s;
        }
        .delay-1300 {
          animation-delay: 1.3s;
        }
        .delay-1400 {
          animation-delay: 1.4s;
        }
      `}</style>
    </div>
  );
};

export default About;
