// src/components/sections/HeroSection.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import Copy from '@/components/Copy';
import TechLogos from '@/components/TechLogos';

export default function HeroSection() {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
     
      <Image
        src="/background3.jpg"
        alt="Background"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover opacity-65" 
      />
      
      <div className="relative z-10 px-4 w-full max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between">
        <div className="text-left md:pl-16 mt-8 md:mt-0">
          <Copy animateOnScroll={true}>
            <span className="block text-white/70 uppercase font-mono text-base font-medium mb-4">
              Software Engineer & Data Analyst
            </span>
          </Copy>
          <Copy delay={0.4}>
            <h1 className="text-[3.5rem] md:text-[5rem] font-medium tracking-tight leading-none text-white">
              Hello! I am <span className="text-green-500">Pranav</span> <br />
              Welcome to my Portfolio
            </h1>
          </Copy>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex items-center gap-6 mt-8"
          >
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="a"
              href="/Pranav Madhu Resume.pdf"
              download="Pranav Madhu Resume.pdf" 
              className="bg-green-500 hover:bg-green-600 text-black font-medium flex items-center space-x-2 px-6 py-3 transition-colors duration-300"
            >
              <HiDownload className="h-5 w-5" />
              <span>Download CV</span>
            </HoverBorderGradient>
            <a 
              href="https://www.linkedin.com/in/madhu-pranav/"
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-green-500 hover:text-white transition-colors hover:scale-110 duration-200"
            >
              <FaLinkedin size={32} />
            </a>
            <a 
              href="https://github.com/prnv-m"
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-green-500 hover:text-white transition-colors hover:scale-110 duration-200"
            >
              <FaGithub size={32} />
            </a>
          </motion.div>
        </div>

        {/* PROFILE PICTURE SECTION */}
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          
          {/* 1. The Rotating Dashed Ring */}
          <motion.div
            className="absolute inset-0 z-0"
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 20, // Slower rotation looks more elegant (like a radar)
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {/* SVG to create the dashed circle segments */}
            <svg 
              className="w-full h-full text-green-500" 
              viewBox="0 0 100 100" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50" 
                cy="50" 
                r="49" // Radius
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                // The magic happens here: 40px line, 20px gap, 20px line, 20px gap...
                // Adjust these numbers to change the length of the green dashes
                strokeDasharray="40 20 30 20" 
                strokeLinecap="round" 
              />
            </svg>
          </motion.div>

          {/* 2. A faint static ring behind it (optional, adds depth) */}
          <div className="absolute inset-0 rounded-full border border-green-500/20 z-0" />

          {/* 3. The Profile Image Container */}
          <motion.div
            className="relative w-[88%] h-[88%] rounded-full overflow-hidden z-10 border-2 border-green-500/30 bg-black/50"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: isImageLoaded ? 1 : 0,
              scale: isImageLoaded ? 1 : 0.9
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="/background2.jpeg" // Your profile image path
              alt="Pranav Madhu"
              fill
              className="object-cover"
              priority
              onLoad={() => setIsImageLoaded(true)}
            />
          </motion.div>
          
        </div>
      </div>

      <div className="absolute -bottom-8 left-0 right-0 bg-gradient-to-t from-black to-transparent pt-32 pb-8">
        <TechLogos />
      </div>
    </section>
  );
}