"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Typewriter from "typewriter-effect";
import { BsArrowRight } from "react-icons/bs";
import ParticlesHero from "./ParticleBackground";

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center text-white overflow-hidden flex-col">
      <ParticlesHero />
      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-4">
        <div className="relative mb-6 animate-fade-in">
          {/* Subtle glow ring */}
          <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl"></div>
          
          {/* Image with professional border */}
          <div className="relative">
            <Image
              src="/images/profile1.jpeg"
              alt="heroimage"
              width={150}
              height={150}
              className="rounded-full border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20 hover:border-cyan-400/50 hover:shadow-cyan-400/30 transition-all duration-500"
            />
          </div>
        </div>
        
        <h1 className="text-xl sm:text-xl md:text-2xl lg:text-3xl mt-3 sm:mt-4 text-center font-bold tracking-wide w-full opacity-0 animate-fade-slide-up">
          Creating web products,
          <br />
          brands,
          <span className="text-cyan-200"> and experiences.</span>
        </h1>
        <h2 className="mt-2 sm:mt-4 text-xs sm:text-sm md:text-base lg:text-lg text-center font-normal w-full min-h-[3em] sm:min-h-[2em] flex flex-col sm:flex-row items-center justify-center opacity-0 animate-fade-slide-up-delay">
          <span className="block sm:inline">
            Hi! I&apos;m Mahmoud Saifan - A Passionate
          </span>{" "}
          <span className="text-cyan-200 font-bold block sm:inline mt-1 sm:mt-0 sm:ml-1">
            <Typewriter
              options={{
                strings: [
                  "Backend Developer",
                  "Laravel & MERN Developer",
                  "AI & n8n Workflows",
                  "Creator of Smart Web Solutions",
                ],
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 50,
              }}
            />
          </span>
        </h2>
        <Link href="#projects"  className="group mt-6 px-8 py-3 text-sm sm:text-base cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-white flex items-center space-x-2 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 font-medium relative overflow-hidden animate-fade-slide-up-delay-2">
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <span className="relative z-10">See my work</span>
          <BsArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
      
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fade-slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-slide-up {
          animation: fade-slide-up 0.8s ease-out 0.2s forwards;
        }
        
        .animate-fade-slide-up-delay {
          animation: fade-slide-up 0.8s ease-out 0.4s forwards;
        }
        
        .animate-fade-slide-up-delay-2 {
          animation: fade-slide-up 0.8s ease-out 0.6s forwards;
        }
      `}</style>
    </div>
  );
};

export default Hero;