'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Globe, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  
  // Mouse tracking logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Create a spotlight effect mask
  const maskImage = useMotionTemplate`radial-gradient(600px at ${mouseX}px ${mouseY}px, white, transparent)`;

  return (
    <section 
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark text-white selection:bg-brand-primary selection:text-white"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#52796f 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Animated Floating Blobs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, -50, 0],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary rounded-full mix-blend-multiply filter blur-[128px] opacity-40"
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0], 
          y: [0, 100, 0],
          scale: [1, 1.5, 1] 
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary rounded-full mix-blend-multiply filter blur-[128px] opacity-40"
      />

      {/* Spotlight Overlay */}
      <motion.div
        className="absolute inset-0 z-10 bg-brand-primary/10 pointer-events-none"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-secondary/20 border border-brand-secondary/50 text-brand-secondary text-sm font-medium mb-6 backdrop-blur-md">
            Next Generation Corporate Solutions
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-brand-light to-brand-secondary">
            Innovate. Scale. <br />
            <span className="text-brand-primary">Dominate.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            We build digital ecosystems that empower enterprises to navigate the future. 
            Seamless integration, robust security, and unparalleled user experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-8 py-4 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-full font-semibold transition-all overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            
            <button className="px-8 py-4 bg-transparent border border-slate-700 hover:border-brand-secondary text-white rounded-full font-semibold transition-colors backdrop-blur-sm">
              View Case Studies
            </button>
          </div>
        </motion.div>

        {/* Floating Cards / Objects */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { icon: Globe, title: "Global Reach", desc: "Connecting markets across 40+ countries." },
            { icon: Zap, title: "High Performance", desc: "Optimized infrastructure for zero latency." },
            { icon: ShieldCheck, title: "Enterprise Security", desc: "Bank-grade encryption standards." }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-brand-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-brand-primary/20 flex items-center justify-center mb-4 text-brand-primary">
                <item.icon />
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}