'use client';

import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl font-bold mb-8">Let's <span className="text-brand-primary">Talk.</span></h1>
              <p className="text-slate-400 text-lg mb-12">
                Have a project in mind? We'd love to hear from you. 
                Fill out the form or reach us directly.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary">
                    <Mail />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email Us</h3>
                    <p className="text-slate-400">hello@corpx.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary">
                    <Phone />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Call Us</h3>
                    <p className="text-slate-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Visit Us</h3>
                    <p className="text-slate-400">101 Tech Boulevard, Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">First Name</label>
                    <input type="text" className="w-full bg-brand-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Last Name</label>
                    <input type="text" className="w-full bg-brand-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <input type="email" className="w-full bg-brand-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Message</label>
                  <textarea rows={4} className="w-full bg-brand-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="Tell us about your project..." />
                </div>
                <button type="button" className="w-full py-4 bg-brand-primary hover:bg-brand-primary/90 rounded-lg font-bold transition-all">Send Message</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}