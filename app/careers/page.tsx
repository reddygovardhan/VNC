'use client';

import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

const jobs = [
  { title: 'Senior Full Stack Engineer', dept: 'Engineering', type: 'Full-time', loc: 'Remote' },
  { title: 'UI/UX Designer', dept: 'Design', type: 'Full-time', loc: 'New York, NY' },
  { title: 'Product Manager', dept: 'Product', type: 'Full-time', loc: 'London, UK' },
  { title: 'DevOps Specialist', dept: 'Operations', type: 'Contract', loc: 'Remote' },
];

export default function Careers() {
  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />

      <section className="pt-32 pb-12 px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-6"
        >
          Join the <span className="text-brand-secondary">Revolution</span>
        </motion.h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-12">
          We are looking for visionaries, creators, and problem solvers. 
          Help us shape the future of technology.
        </p>
      </section>

      <section className="container mx-auto px-6 pb-24">
        <div className="grid gap-6 max-w-4xl mx-auto">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-brand-primary hover:bg-white/10 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-brand-primary transition-colors">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                  <span className="bg-white/5 px-3 py-1 rounded-full">{job.dept}</span>
                  <span className="flex items-center gap-1"><Clock size={14}/> {job.type}</span>
                  <span className="flex items-center gap-1"><MapPin size={14}/> {job.loc}</span>
                </div>
              </div>
              
              <button className="px-6 py-2 rounded-full border border-white/20 hover:bg-brand-primary hover:border-brand-primary transition-all flex items-center gap-2 text-sm font-medium">
                Apply Now <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-brand-secondary/10">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-4">Don't see the right fit?</h3>
          <p className="text-slate-400 mb-8">
            We are always looking for talent. Send your resume to careers@corpx.com
          </p>
        </div>
      </section>
    </main>
  );
}