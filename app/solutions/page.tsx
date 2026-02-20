'use client';

import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { Cloud, Database, Lock, Cpu, BarChart, Globe, Radio, Clapperboard, Megaphone } from 'lucide-react';

const solutions = [
  { icon: Radio, title: 'Media Broadcasting', desc: 'Advanced broadcasting solutions for electronic and digital media sectors.' },
  { icon: Clapperboard, title: 'Media Management', desc: 'End-to-end content lifecycle management for print and digital assets.' },
  { icon: Megaphone, title: 'Digital Marketing & Consulting', desc: 'Strategic consulting across social, electronic, and print media channels.' },
  { icon: Cloud, title: 'Cloud Infrastructure', desc: 'Scalable, resilient cloud architectures designed for enterprise workloads.' },
  { icon: Lock, title: 'Cybersecurity', desc: 'Advanced threat detection and zero-trust security frameworks.' },
  { icon: Database, title: 'Big Data Analytics', desc: 'Turn raw data into actionable insights with our AI-driven analytics.' },
  { icon: Cpu, title: 'AI & Machine Learning', desc: 'Automate processes and predict trends with custom ML models.' },
  { icon: BarChart, title: 'Digital Strategy', desc: 'Comprehensive roadmaps for digital transformation and growth.' },
  { icon: Globe, title: 'IoT Ecosystems', desc: 'Connect and manage devices securely across global networks.' },
];

export default function Solutions() {
  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Future-Proof <span className="text-brand-primary">Solutions</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              We engineer robust digital platforms that drive efficiency and innovation.
              Explore our suite of enterprise-grade services.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-primary/50 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-6 text-brand-primary group-hover:scale-110 transition-transform">
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-primary/10 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to transform your business?</h2>
          <button className="px-8 py-3 bg-brand-primary hover:bg-brand-primary/90 rounded-full font-semibold transition-colors">
            Schedule a Consultation
          </button>
        </div>
      </section>
    </main>
  );
}