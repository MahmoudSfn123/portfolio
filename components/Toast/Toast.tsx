"use client"
import React from 'react'
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  return (
    <div className='fixed top-4 right-4 left-4 sm:left-auto sm:top-6 sm:right-6 z-[12000] animate-slideIn'>
      <div className={`
        flex items-center space-x-2 sm:space-x-3 px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl shadow-2xl backdrop-blur-sm border
        ${type === 'success' 
          ? 'bg-gradient-to-r from-green-500/90 to-emerald-500/90 border-green-400/50' 
          : 'bg-gradient-to-r from-red-500/90 to-rose-500/90 border-red-400/50'
        }
        w-full sm:min-w-[320px] sm:max-w-md sm:w-auto
      `}>
        {/* Icon */}
        <div className='flex-shrink-0'>
          {type === 'success' ? (
            <FaCheckCircle className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          ) : (
            <FaExclamationCircle className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          )}
        </div>

        {/* Message */}
        <div className='flex-1 min-w-0'>
          <p className='text-white font-medium text-sm sm:text-base break-words'>
            {message}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className='flex-shrink-0 hover:bg-white/20 rounded-lg p-1 transition-colors duration-200 touch-manipulation'
          aria-label='Close notification'
        >
          <FaTimes className='w-4 h-4 text-white' />
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @media (max-width: 640px) {
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-100%);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default Toast