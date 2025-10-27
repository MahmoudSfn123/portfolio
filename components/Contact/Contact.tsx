"use client"
import React, { useState } from 'react'
import {  FaPaperPlane } from 'react-icons/fa'
import { contactInfo, socialLinks } from '@/constant/constant'
import Toast from '../Toast/Toast'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type })
    // Auto-hide after 5 seconds
    setTimeout(() => {
      setToast(null)
    }, 5000)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (response.ok && data.success) {
        showToast('Message sent successfully! I will get back to you soon.', 'success')
        // Reset form
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        showToast('Failed to send message. Please try again or email me directly.', 'error')
      }
    } catch (error) {
      console.error('Form error:', error)
      showToast('Failed to send message. Please try again or email me directly.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='relative pt-20 pb-20 bg-slate-900 overflow-hidden'>
      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      {/* Animated Background Elements */}
      <div className='absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse'></div>
      <div className='absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse'></div>
      
      <div className='relative w-[90%] xl:w-[85%] mx-auto'>
        {/* Section Header */}
        <div className='text-center mb-16 animate-fadeIn'>
          <p className='text-cyan-400 text-sm sm:text-base font-semibold uppercase tracking-wider mb-2'>
            Get In Touch
          </p>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white'>
            Contact <span className='text-cyan-400'>Me</span>
          </h2>
          <div className='w-24 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mt-4 rounded-full'></div>
          <p className='text-base sm:text-lg text-slate-400 mt-6 max-w-2xl mx-auto'>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          
          {/* Contact Information */}
          <div className='animate-slideUp'>
            <h3 className='text-2xl sm:text-3xl font-bold text-white mb-8'>Let&apos;s Talk</h3>
            
            {/* Contact Cards */}
            <div className='space-y-6 mb-8'>
              {contactInfo.map((info, index) => (
                <div
                  key={info.id}
                  className='group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/20 animate-slideUp'
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className='flex items-center space-x-4'>
                    <div className='w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300'>
                      <info.icon className='w-6 h-6 text-white' />
                    </div>
                    <div className='flex-1'>
                      <p className='text-sm text-slate-400 mb-1'>{info.title}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className='text-base sm:text-lg text-white font-medium hover:text-cyan-400 transition-colors duration-300'
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className='text-base sm:text-lg text-white font-medium'>{info.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className='animate-slideUp' style={{ animationDelay: '0.4s' }}>
              <h4 className='text-xl font-bold text-white mb-4'>Follow Me</h4>
              <div className='flex space-x-4'>
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={`w-12 h-12 bg-slate-800/50 border border-cyan-500/20 rounded-xl flex items-center justify-center text-slate-400 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 ${social.color}`}
                    aria-label={social.name}
                  >
                    <social.icon className='w-5 h-5' />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='animate-slideUp' style={{ animationDelay: '0.3s' }}>
            <h3 className='text-2xl sm:text-3xl font-bold text-white mb-8'>Send Message</h3>
            
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                <div>
                  <label htmlFor='name' className='block text-sm font-medium text-slate-300 mb-2'>
                    Your Name
                  </label>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className='w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='John Doe'
                  />
                </div>
                <div>
                  <label htmlFor='email' className='block text-sm font-medium text-slate-300 mb-2'>
                    Your Email
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className='w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='john@example.com'
                  />
                </div>
              </div>

              <div>
                <label htmlFor='subject' className='block text-sm font-medium text-slate-300 mb-2'>
                  Subject
                </label>
                <input
                  type='text'
                  id='subject'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className='w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                  placeholder='Project Inquiry'
                />
              </div>

              <div>
                <label htmlFor='message' className='block text-sm font-medium text-slate-300 mb-2'>
                  Message
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  rows={6}
                  className='w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed'
                  placeholder='Tell me about your project...'
                ></textarea>
              </div>

              <button
                type='submit'
                disabled={isSubmitting}
                className='group w-full px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-white font-semibold inline-flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 relative overflow-hidden hover:scale-105 disabled:hover:scale-100'
              >
                <div className='absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700'></div>
                <span className='relative z-10'>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <FaPaperPlane className='w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300' />
              </button>
            </form>
          </div>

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

export default Contact