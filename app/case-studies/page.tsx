'use client';

import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const caseStudies = [
  { title: 'Global FinTech Migration', category: 'Cloud Infrastructure', result: '99.99% Uptime', description: 'Migrating a legacy banking system to a hybrid cloud architecture.' },
  { title: 'AI-Driven Logistics', category: 'Machine Learning', result: '40% Efficiency Boost', description: 'Optimizing supply chain routes using predictive algorithms.' },
  { title: 'Secure Banking App', category: 'Cybersecurity', result: 'Zero Breaches', description: 'Implementing biometric authentication and end-to-end encryption.' },
  { title: 'Retail Analytics Dashboard', category: 'Big Data', result: '25% Revenue Growth', description: 'Real-time customer behavior tracking and visualization.' },
  { title: 'Smart City IoT Grid', category: 'IoT Ecosystems', result: '30% Energy Savings', description: 'Connecting municipal infrastructure for automated management.' },
  { title: 'Telehealth Platform', category: 'Web Development', result: '1M+ Users', description: 'Scalable video consultation platform compliant with HIPAA.' },
];

export default function CaseStudies() {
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
              Our <span className="text-brand-primary">Work</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Explore how we've helped leading enterprises solve complex challenges and achieve digital transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-brand-primary/50 transition-all flex flex-col"
              >
                <div className="aspect-video bg-slate-800 relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent opacity-60"></div>
                   <div className="absolute bottom-4 left-4">
                     <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-xs font-medium border border-brand-primary/20 backdrop-blur-md">
                       {study.category}
                     </span>
                   </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-primary transition-colors">{study.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 flex-1">{study.description}</p>
                  <div className="mt-auto">
                    <p className="text-brand-secondary text-sm font-semibold mb-4">Achieved {study.result}</p>
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-brand-secondary transition-colors">
                        Read Case Study <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-brand-dark border-t border-white/10 py-12 text-slate-400">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-white font-bold text-xl">CORP<span className="text-brand-secondary">X</span></span>
            <p className="text-sm mt-2">© 2024 All rights reserved.</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}