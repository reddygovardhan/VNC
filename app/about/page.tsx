'use client';

import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-1/2"
            >
              <h4 className="text-brand-secondary font-bold uppercase tracking-widest mb-2">Who We Are</h4>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Architects of the <br/><span className="text-brand-primary">Digital Frontier.</span>
              </h1>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                Founded in 2015, CORPX has evolved from a boutique consultancy to a global technology powerhouse. We believe that technology should not just support business, but drive it forward.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                Our team comprises world-class engineers, designers, and strategists dedicated to solving the most complex challenges in the corporate world.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-1/2 relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary opacity-20 absolute -inset-4 blur-2xl"></div>
              <div className="relative aspect-square rounded-2xl bg-slate-800 border border-white/10 overflow-hidden flex items-center justify-center">
                 <span className="text-white/20 text-4xl font-bold">Team Photo</span>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years Experience', value: '10+' },
              { label: 'Projects Delivered', value: '500+' },
              { label: 'Global Partners', value: '40+' },
              { label: 'Team Members', value: '200+' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white/5 rounded-xl border border-white/5"
              >
                <div className="text-4xl font-bold text-brand-secondary mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-light text-brand-dark">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Mission</h2>
          <p className="text-2xl md:text-3xl font-light max-w-4xl mx-auto leading-normal">
            "To empower organizations with intelligent technology that fosters 
            <span className="text-brand-primary font-semibold"> sustainable growth</span> and 
            <span className="text-brand-secondary font-semibold"> global impact</span>."
          </p>
        </div>
      </section>
    </main>
  );
}