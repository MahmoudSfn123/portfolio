"use client"
import React from 'react'
import { FaBriefcase, FaGraduationCap, FaCalendar, FaMapMarkerAlt, FaUser, FaCheckCircle } from 'react-icons/fa'
import { experiences, education } from '@/constant/constant'
import Link from 'next/link'

const Experiences = () => {
  return (
    <div className='relative pt-20 pb-20 bg-slate-900 overflow-hidden'>
      {/* Animated Background Elements */}
      <div className='absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse'></div>
      
      <div className='relative w-[90%] xl:w-[85%] mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-16 animate-fadeIn'>
          <p className='text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2'>
            My Journey
          </p>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white'>
            Experience & <span className='text-cyan-400'>Education</span>
          </h2>
          <div className='w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full'></div>
          <p className='text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto'>
            Professional training and academic background that shaped my development expertise.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          
          {/* Work Experience Column */}
          <div className='animate-slideUp'>
            <div className='flex items-center space-x-3 mb-8'>
              <div className='w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center'>
                <FaBriefcase className='w-6 h-6 text-white' />
              </div>
              <h3 className='text-2xl sm:text-3xl font-bold text-white'>Work Experience</h3>
            </div>

            {/* Timeline */}
            <div className='relative'>
              {/* Vertical Line */}
              <div className='absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent'></div>

              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className='relative pl-16 pb-12 last:pb-0 animate-slideUp'
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className='absolute left-0 top-0 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300'>
                    <div className='w-4 h-4 bg-white rounded-full'></div>
                  </div>

                  {/* Experience Card */}
                  <div className='group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/20'>
                    
                    {/* Header */}
                    <h4 className='text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300'>
                      {exp.title}
                    </h4>
                    <p className='text-base sm:text-lg text-cyan-400 font-semibold mb-3'>
                      {exp.role}
                    </p>

                    {/* Meta Info */}
                    <div className='flex flex-wrap gap-4 mb-4 text-xs sm:text-sm text-slate-400'>
                      <div className='flex items-center space-x-1'>
                        <FaCalendar className='w-3 h-3' />
                        <span>{exp.date}</span>
                      </div>
                      {exp.duration && (
                        <div className='px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded text-xs'>
                          {exp.duration}
                        </div>
                      )}
                      <div className='flex items-center space-x-1'>
                        <FaMapMarkerAlt className='w-3 h-3' />
                        <span>{exp.location}</span>
                      </div>
                      <div className='flex items-center space-x-1'>
                        <FaUser className='w-3 h-3' />
                        <span>{exp.supervisor}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className='space-y-2 mb-4'>
                      {exp.description.map((item, idx) => (
                        <li key={idx} className='flex items-start text-xs sm:text-sm text-slate-300'>
                          <FaCheckCircle className='w-3 h-3 text-cyan-400 mr-2 mt-1 flex-shrink-0' />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className='flex flex-wrap gap-2'>
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className='px-2 py-1 bg-slate-700/50 text-slate-300 rounded text-xs font-medium border border-slate-600/50'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className='animate-slideUp' style={{ animationDelay: '0.3s' }}>
            <div className='flex items-center space-x-3 mb-8'>
              <div className='w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center'>
                <FaGraduationCap className='w-6 h-6 text-white' />
              </div>
              <h3 className='text-2xl sm:text-3xl font-bold text-white'>Education</h3>
            </div>

            {/* Timeline */}
            <div className='relative'>
              {/* Vertical Line */}
              <div className='absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent'></div>

              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className='relative pl-16 pb-12 last:pb-0 animate-slideUp'
                  style={{ animationDelay: `${0.5 + index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className='absolute left-0 top-0 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300'>
                    <FaGraduationCap className='w-5 h-5 text-white' />
                  </div>

                  {/* Education Card */}
                  <div className='group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/20'>
                    
                    {/* Header */}
                    <h4 className='text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300'>
                      {edu.degree}
                    </h4>
                    <p className='text-base sm:text-lg text-cyan-400 font-semibold mb-3'>
                      {edu.institution}
                    </p>

                    {/* Meta Info */}
                    <div className='flex flex-wrap gap-4 mb-4 text-xs sm:text-sm text-slate-400'>
                      <div className='flex items-center space-x-1'>
                        <FaCalendar className='w-3 h-3' />
                        <span>{edu.date}</span>
                      </div>
                      <div className='px-2 py-0.5 bg-green-500/10 text-green-400 rounded text-xs font-semibold'>
                        {edu.status}
                      </div>
                      <div className='flex items-center space-x-1'>
                        <FaMapMarkerAlt className='w-3 h-3' />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className='text-xs sm:text-sm text-slate-300 leading-relaxed'>
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Download CV Button */}
        <div className='mt-16 text-center animate-slideUp' style={{ animationDelay: '0.9s' }}>
          <p className='text-slate-400 mb-6'>Want to know more about my background?</p>
          <Link 
          href="/cv/Mahmoud_Saifan-CV.pdf"
          download="Mahmoud_Saifan-CV.pdf"className='group px-8 py-3 text-sm sm:text-base cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-white inline-flex items-center space-x-2 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 font-medium relative overflow-hidden hover:scale-105'>
            <div className='absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
            <span className='relative z-10'>Download Full Resume</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
  )
}

export default Experiences