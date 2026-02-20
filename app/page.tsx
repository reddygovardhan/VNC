'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Database, Lock, Cpu, BarChart, Globe, Mail, MapPin, Phone, ArrowUpRight, Quote, Radio, Clapperboard, Megaphone } from 'lucide-react';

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

const stats = [
  { label: 'Years Experience', value: '10+' },
  { label: 'Projects Delivered', value: '500+' },
  { label: 'Global Partners', value: '40+' },
  { label: 'Team Members', value: '200+' },
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'CTO', company: 'TechFlow', quote: 'CORPX transformed our infrastructure. The migration was seamless and performance improved by 300%.', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Michael Chen', role: 'Director of Operations', company: 'LogiChain', quote: 'Their AI solutions helped us predict market trends with uncanny accuracy. A game changer.', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Elena Rodriguez', role: 'CISO', company: 'SecureBank', quote: 'Security is paramount for us. CORPX delivered a fortress-like architecture that we trust implicitly.', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />
      
      <Hero />

      {/* Clients Section */}
      <section className="py-10 bg-brand-dark border-b border-white/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-slate-500 text-sm mb-8 uppercase tracking-widest">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Acme Corp', 'GlobalTech', 'Nebula', 'Vertex', 'Horizon', 'Pinnacle'].map((client, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold text-slate-300 hover:text-brand-primary cursor-default transition-colors">{client}</span>
            ))}
          </div>
        </div>
      </section>

      {/* About / Why Choose Us Section */}
      <section id="about" className="py-24 bg-brand-light text-brand-dark relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -inset-4 bg-brand-secondary/20 rounded-3xl transform -rotate-3"></div>
              <div className="relative h-[400px] w-full bg-slate-200 rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for an image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-primary to-brand-secondary text-white/50 font-bold text-2xl">
                  Corporate Image
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <h4 className="text-brand-primary font-bold uppercase tracking-wider mb-2">Why Choose Us</h4>
              <h2 className="text-4xl font-bold mb-6 text-slate-900">
                Strategic vision for a <span className="text-brand-secondary">digital world.</span>
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We leverage cutting-edge technology to drive business transformation. 
                Our team of experts combines creative design with technical excellence 
                to deliver solutions that matter.
              </p>
              
              <ul className="space-y-4">
                {['Data-Driven Analytics', 'Cloud Architecture', 'UX/UI Design Systems'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-2 h-2 rounded-full bg-brand-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Stats Strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-200 pt-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-brand-primary mb-2">{stat.value}</div>
                <div className="text-slate-500 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 bg-brand-dark relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-brand-primary">Solutions</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Comprehensive technology services tailored to your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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

      {/* Case Studies Section */}
      <section id="work" className="py-24 bg-brand-dark relative border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Recent <span className="text-brand-primary">Case Studies</span></h2>
              <p className="text-slate-400 max-w-xl">
                See how we help companies navigate complex digital challenges.
              </p>
            </div>
            <Link href="/case-studies" className="hidden md:flex items-center gap-2 text-brand-primary font-semibold hover:text-white transition-colors">
              View All Work <ArrowUpRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Global FinTech Migration', category: 'Cloud Infrastructure', result: '99.99% Uptime' },
              { title: 'AI-Driven Logistics', category: 'Machine Learning', result: '40% Efficiency Boost' },
              { title: 'Secure Banking App', category: 'Cybersecurity', result: 'Zero Breaches' },
            ].map((study, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-brand-primary/50 transition-all"
              >
                <div className="aspect-video bg-slate-800 relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent opacity-60"></div>
                   <div className="absolute bottom-4 left-4">
                     <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-xs font-medium border border-brand-primary/20 backdrop-blur-md">
                       {study.category}
                     </span>
                   </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-primary transition-colors">{study.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">Achieved {study.result}</p>
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-brand-secondary transition-colors">
                    Read Case Study <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
             <Link href="/case-studies" className="flex items-center gap-2 text-brand-primary font-semibold hover:text-white transition-colors mx-auto">
              View All Work <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-brand-light text-brand-dark overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-brand-primary">Testimonials</span></h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our partners have to say.
            </p>
          </div>
          
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-brand-light to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-light to-transparent z-10 pointer-events-none" />
            
            <div className="min-h-[300px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="w-full md:w-[600px] p-8 rounded-2xl bg-white shadow-xl border border-slate-100 relative"
                >
                  <Quote className="absolute top-8 right-8 text-brand-primary/20 w-12 h-12" />
                  <p className="text-slate-600 mb-6 relative z-10 italic text-lg leading-relaxed">"{testimonials[activeIndex].quote}"</p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[activeIndex].image} 
                      alt={testimonials[activeIndex].name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-brand-primary/20" 
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{testimonials[activeIndex].name}</h4>
                      <p className="text-sm text-slate-500">{testimonials[activeIndex].role}, {testimonials[activeIndex].company}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all ${i === activeIndex ? 'bg-brand-primary w-8' : 'bg-slate-300 hover:bg-brand-primary/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Careers Teaser */}
      <section id="careers" className="py-20 bg-brand-secondary/10">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Join the Revolution</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            We are always looking for exceptional talent to join our team. 
            Explore opportunities to work on groundbreaking projects.
          </p>
          <button className="px-8 py-3 bg-transparent border border-white/20 hover:bg-brand-primary hover:border-brand-primary rounded-full font-semibold transition-all">
            View Open Positions
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's <span className="text-brand-primary">Talk.</span></h2>
              <p className="text-slate-400 mb-12 text-lg">
                Ready to start your next project? Contact us for a free consultation.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary"><Mail /></div>
                  <div>
                    <h3 className="font-semibold text-lg">Email Us</h3>
                    <p className="text-slate-400">hello@corpx.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary"><Phone /></div>
                  <div>
                    <h3 className="font-semibold text-lg">Call Us</h3>
                    <p className="text-slate-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-brand-secondary/20 text-brand-secondary"><MapPin /></div>
                  <div>
                    <h3 className="font-semibold text-lg">Visit Us</h3>
                    <p className="text-slate-400">101 Tech Boulevard, Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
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
            </div>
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