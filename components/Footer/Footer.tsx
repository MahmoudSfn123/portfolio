"use client"
import React from 'react'
import Link from 'next/link'
import { socialLinks,quickLinks  } from '@/constant/constant'
import { FaHeart, FaRocket, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()


  return (
    <footer className='relative bg-slate-950 pt-16 pb-8 overflow-hidden'>
      {/* Animated Background Elements */}
      <div className='absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl'></div>
      <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl'></div>

      <div className='relative w-[90%] xl:w-[85%] mx-auto'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12'>
          
          {/* Brand Section */}
          <div className='lg:col-span-2'>
            <h3 className='text-2xl sm:text-3xl font-bold text-white mb-4'>
              Mahmoud&apos;s<span className='text-cyan-400'> Portfolio</span>
            </h3>
            <p className='text-slate-400 text-sm sm:text-base mb-6 max-w-md'>
              Crafting digital experiences with passion and precision. Let&apos;s build something amazing together.
            </p>
            <div className='flex items-center space-x-2 text-slate-400'>
              <FaRocket className='text-cyan-400 w-5 h-5' />
              <span className='text-sm'>Open to new opportunities</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-lg font-bold text-white mb-4'>Quick Links</h4>
            <ul className='space-y-3'>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className='text-slate-400 hover:text-cyan-400 transition-colors duration-300 text-sm sm:text-base inline-flex items-center group'
                  >
                    <span className='w-0 h-0.5 bg-cyan-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2'></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className='text-lg font-bold text-white mb-4'>Contact Info</h4>
            <ul className='space-y-3'>
              <li className='flex items-start space-x-3 text-slate-400 text-sm sm:text-base'>
                <FaEnvelope className='w-5 h-5 text-cyan-400 mt-1 flex-shrink-0' />
                <a href='mailto:Mahmoud.Saifan@hotmail.com' className='hover:text-cyan-400 transition-colors duration-300'>
                  Mahmoud.Saifan@hotmail.com
                </a>
              </li>
              <li className='flex items-start space-x-3 text-slate-400 text-sm sm:text-base'>
                <FaPhone className='w-5 h-5 text-cyan-400 mt-1 flex-shrink-0' />
                <a href='tel:+96176734127' className='hover:text-cyan-400 transition-colors duration-300'>
                  +961 76734127
                </a>
              </li>
              <li className='flex items-start space-x-3 text-slate-400 text-sm sm:text-base'>
                <FaMapMarkerAlt className='w-5 h-5 text-cyan-400 mt-1 flex-shrink-0' />
                <span>Barja, Lebanon</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className='w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent mb-8'></div>

        {/* Bottom Footer */}
        <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
          
          {/* Copyright */}
          <div className='text-slate-400 text-sm text-center md:text-left'>
            <p className='flex items-center justify-center md:justify-start flex-wrap'>
              <span className='mr-1'>© {currentYear} Mahmoud Saifan. Made with</span>
              <FaHeart className='text-red-500 w-4 h-4 mx-1 animate-pulse' />
              <span className='ml-1'>All rights reserved.</span>
            </p>
          </div>

          {/* Social Links */}
          <div className='flex items-center space-x-4'>
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.url}
                target='_blank'
                rel='noopener noreferrer'
                className={`w-10 h-10 bg-slate-800/50 border border-cyan-500/20 rounded-lg flex items-center justify-center text-slate-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 ${social.color}`}
                aria-label={social.name}
              >
                <social.icon className='w-4 h-4' />
              </Link>
            ))}
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className='group w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-110 hover:cursor-pointer'
            aria-label='Scroll to top'
          >
            <FaArrowUp className='w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300' />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer