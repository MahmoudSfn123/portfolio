"use client"
import React from 'react'
import {  FaDatabase,  FaServer, FaCogs, FaShieldAlt } from 'react-icons/fa'
import { SiNextdotjs, SiLaravel } from 'react-icons/si'

const Services = () => {
  const services = [
    
    {
      icon: <FaServer className='w-8 h-8' />,
      title: "Backend Development",
      description: "Creating robust server-side applications, APIs, and microservices with scalable architecture.",
      features: ["Scalable Backend", "Node.js & Express", "Laravel PHP"]
    },
    {
      icon: <FaDatabase className='w-8 h-8' />,
      title: "Database Design",
      description: "Designing and optimizing database structures for efficient data management and retrieval.",
      features: ["MongoDB", "MySQL", "Data Modeling"]
    },
    {
      icon: <SiNextdotjs className='w-8 h-8' />,
      title: "MERN Stack",
      description: "Full-stack development using MongoDB, Express.js, React, and Node.js for complete solutions.",
      features: ["Full-Stack Apps", "RESTful API Integration" , "Real-time Features"]
    },
    {
      icon: <SiLaravel className='w-8 h-8' />,
      title: "Laravel Development",
      description: "Building enterprise-level applications with Laravel framework and modern PHP practices.",
      features: ["MVC Architecture", "Authentication & Authorization", "Blade Templating"]
    },
    {
      icon: <FaCogs className='w-8 h-8' />,
      title: "n8n Automation",
      description: "Creating powerful workflow automation solutions to streamline business processes and operations.",
      features: ["Workflow Builder", "API Integration", "Task Automation"]
    },
    {
      icon: <FaShieldAlt className='w-8 h-8' />,
      title: "Security & Testing",
      description: "Implementing security best practices and comprehensive testing to ensure reliable applications.",
      features: ["Code Security", "Unit Testing", "Performance Testing"]
    }
  ]

  return (
    <div className='relative pt-20 pb-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden'>
      {/* Animated Background Elements */}
      <div className='absolute top-40 right-20 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-40 left-20 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse'></div>
      
      <div className='relative w-[90%] xl:w-[85%] mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-16 animate-fadeIn'>
          <p className='text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2'>
            What I Offer
          </p>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white'>
            My <span className='text-cyan-400'>Services</span>
          </h2>
          <div className='w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full'></div>
          <p className='text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto'>
            Providing end-to-end development solutions to bring your ideas to life with modern technologies and best practices.
          </p>
        </div>

        {/* Services Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {services.map((service, index) => (
            <div 
              key={index}
              className='group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp'
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Overlay on Hover */}
              <div className='absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-blue-600/0 group-hover:from-cyan-400/5 group-hover:to-blue-600/5 rounded-2xl transition-all duration-500'></div>
              
              {/* Icon */}
              <div className='relative w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-cyan-500/30'>
                {service.icon}
              </div>

              {/* Content */}
              <div className='relative'>
                <h3 className='text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300'>
                  {service.title}
                </h3>
                <p className='text-sm sm:text-base text-slate-400 leading-relaxed mb-4'>
                  {service.description}
                </p>

                {/* Features List */}
                <ul className='space-y-2'>
                  {service.features.map((feature, idx) => (
                    <li key={idx} className='flex items-center text-xs sm:text-sm text-slate-500 group-hover:text-slate-400 transition-colors duration-300'>
                      <div className='w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2 group-hover:scale-125 transition-transform duration-300'></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover Arrow */}
              <div className='absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0'>
                <div className='w-8 h-8 bg-cyan-400/20 rounded-full flex items-center justify-center'>
                  <svg className='w-4 h-4 text-cyan-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                  </svg>
                </div>
              </div>
            </div>
          ))}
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

export default Services