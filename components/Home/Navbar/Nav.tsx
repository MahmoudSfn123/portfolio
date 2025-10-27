"use client";
import { quickLinks } from "@/constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiDownload } from "react-icons/bi";
import { FaCode } from "react-icons/fa";
import { HiBars3BottomRight } from "react-icons/hi2";

type Props = {
  openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavbg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavbg(true);
      if (window.scrollY < 90) setNavbg(false);
    };

    window.addEventListener("scroll", handler);

    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className={`transition-all ${
        navBg ? "bg-[#0f142ed9] shadow-md" : "fixed"
      } duration-200 h-[12vh] z-[10000] fixed w-full`}
    >
      <div className="flex items-center h-full justify-between w-[95%] sm:w-[92%] lg:w-[90%] xl:w-[88%] mx-auto gap-6 lg:gap-12">
        {/* LOGO */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
          <div className="relative w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9">
            <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-20"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <FaCode className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white" />
            </div>
          </div>
          <h1 className="text-sm sm:text-base md:text-lg text-white font-bold">
            Mahmoud
          </h1>
        </div>

        {/* navlinks */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 flex-grow justify-center">
          {quickLinks.map((link) => {
            return (
              <Link
              key={link.id}
                href={link.href}
                className="text-xs xl:text-sm hover:text-cyan-300 text-white font-medium transition-all duration-200"
              >
                <p>{link.name}</p>
              </Link>
            );
          })}
        </div>
        {/* buttons */}
        <div className="flex items-center flex-shrink-0">
          {/* CV button */}
          <Link
            href="/cv/Mahmoud_Saifan-CV.pdf"
            download="Mahmoud_Saifan-CV.pdf"
            className="group px-4 sm:px-5 xl:px-6 py-2 xl:py-2.5 text-xs xl:text-sm cursor-pointer rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-white flex items-center space-x-1.5 xl:space-x-2 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 font-medium relative overflow-hidden no-underline"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <BiDownload className="w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4 group-hover:animate-bounce" />
            <span>Download CV</span>
          </Link>
          {/* Burger menu */}
          <HiBars3BottomRight
            onClick={openNav}
            className="w-7 h-7 ml-3 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
