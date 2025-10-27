import { quickLinks } from "@/constant/constant";
import React from "react";
import Link from "next/link";
import { CgClose } from "react-icons/cg";

type Props={
  showNav:boolean;
  closeNav:() => void;
}

const MobileNav = ({closeNav , showNav}:Props) => {

  const navOpen = showNav ? "translate-x-0":'translate-x-[100%]';

  return (
    <div>
      {/* overlay */}
      <div 
        onClick={closeNav}
        className={`fixed inset-0 ${navOpen} transform transition-all duration-500 z-[100002] bg-black/80 backdrop-blur-sm w-full h-screen`}
      ></div>
      
      {/* navlinks*/}
      <div className={`text-white ${navOpen} fixed justify-center flex flex-col h-full transform transition-all duration-500 delay-300 w-[85%] sm:w-[70%] md:w-[50%] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl z-[100050] right-0 border-l border-cyan-500/20`}>
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 px-6 py-5 border-b border-cyan-500/20 bg-slate-900/50 backdrop-blur-sm">
          <h2 className="text-lg sm:text-xl font-bold text-cyan-400">Menu</h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col space-y-3 px-8 mt-8">
          {quickLinks.map((link, index) => {
            return (
              <Link 
              key={link.id}
                href={link.href}
                onClick={closeNav}
                className="group relative overflow-hidden"
                style={{
                  animation: showNav ? `slideIn 0.3s ease-out ${index * 0.1}s both` : 'none'
                }}
              >
                <div className="relative py-3 px-4 rounded-lg transition-all duration-300 hover:bg-cyan-500/10 hover:translate-x-2">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-cyan-400 group-hover:h-full transition-all duration-300 rounded-r"></span>
                  <p className="text-base sm:text-lg font-medium text-white group-hover:text-cyan-400 transition-colors duration-300 pl-3">
                    {link.name}
                  </p>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer decoration */}
        <div className="absolute bottom-8 left-8 right-8">
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
          <p className="text-center text-xs text-slate-400 mt-4">© 2025 Mahmoud Saifan</p>
        </div>

        {/* Close button */}
        <button
          onClick={closeNav}
          className="absolute top-5 right-6 p-2 rounded-lg bg-slate-800/50 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 group"
          aria-label="Close menu"
        >
          <CgClose className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MobileNav;