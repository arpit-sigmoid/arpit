/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  Code2, 
  Database, 
  Cpu, 
  Globe2, 
  Users2, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  ChevronRight,
  ShieldCheck,
  BarChart3,
  Settings2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const IBM_BLUE = "#0f62fe";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#0f62fe] flex items-center justify-center rounded-sm">
            <Cloud className="text-white w-5 h-5" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${isScrolled ? 'text-black' : 'text-white'}`}>
            Cloud Tech <span className="font-light">International</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Approach', 'Global', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-medium hover:text-[#0f62fe] transition-colors ${isScrolled ? 'text-gray-600' : 'text-white/90'}`}
            >
              {item}
            </a>
          ))}
          <button className="bg-[#0f62fe] text-white px-5 py-2 text-sm font-medium hover:bg-[#0043ce] transition-all flex items-center gap-2">
            Contact Us <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-black' : 'text-white'} /> : <Menu className={isScrolled ? 'text-black' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden"
          >
            {['Services', 'Approach', 'Global', 'About'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg font-medium text-gray-800 border-b border-gray-100 pb-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-[#0f62fe] text-white py-3 font-medium">Contact Us</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#000000]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#0f62fe_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#0f62fe]/10 border border-[#0f62fe]/30 px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#0f62fe] rounded-full animate-pulse"></span>
            <span className="text-[#0f62fe] text-xs font-bold uppercase tracking-widest">Global Tech Excellence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Architecting the <span className="text-[#0f62fe]">Digital Future</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            Cloud Tech International delivers enterprise-grade Software Development, Cloud, Data, and AI solutions with a 99.5% SLA commitment.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#0f62fe] text-white px-8 py-4 font-medium hover:bg-[#0043ce] transition-all flex items-center gap-2 group">
              Explore Services <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 text-white px-8 py-4 font-medium hover:bg-white/10 transition-all">
              Our Legacy
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden md:block relative"
        >
          <div className="relative z-10 bg-gradient-to-br from-gray-900 to-black p-8 border border-white/10 rounded-sm shadow-2xl">
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Cpu className="w-6 h-6 text-[#0f62fe]" />, label: "AI & ML" },
                { icon: <Cloud className="w-6 h-6 text-[#0f62fe]" />, label: "Cloud Native" },
                { icon: <Database className="w-6 h-6 text-[#0f62fe]" />, label: "Data Eng" },
                { icon: <Code2 className="w-6 h-6 text-[#0f62fe]" />, label: "Software" },
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-6 border border-white/5 hover:border-[#0f62fe]/50 transition-all group">
                  {item.icon}
                  <p className="text-white font-medium mt-4">{item.label}</p>
                  <div className="h-1 w-0 group-hover:w-full bg-[#0f62fe] transition-all duration-300 mt-2"></div>
                </div>
              ))}
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#0f62fe]/20 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-900/20 blur-[100px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { icon: <Clock />, value: "5+", label: "Years of Legacy" },
    { icon: <Users2 />, value: "100+", label: "Happy Customers" },
    { icon: <Globe2 />, value: "6", label: "Countries Present" },
    { icon: <ShieldCheck />, value: "99.5%", label: "SLA Commitment" },
  ];

  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-[#0f62fe] mb-4 flex justify-center md:justify-start">
                {React.cloneElement(stat.icon as React.ReactElement, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Software Development",
      desc: "Custom enterprise applications built with modern frameworks and scalable architectures.",
      icon: <Code2 className="w-10 h-10" />,
      features: ["Full-stack Web", "Mobile Apps", "Microservices"]
    },
    {
      title: "Cloud & DevOps",
      desc: "Seamless cloud migration and automated CI/CD pipelines for maximum efficiency.",
      icon: <Cloud className="w-10 h-10" />,
      features: ["AWS/Azure/GCP", "Kubernetes", "Infrastructure as Code"]
    },
    {
      title: "Data Engineering",
      desc: "Robust data pipelines and warehousing solutions to turn raw data into insights.",
      icon: <Database className="w-10 h-10" />,
      features: ["ETL Pipelines", "Data Lakes", "Real-time Analytics"]
    },
    {
      title: "Artificial Intelligence",
      desc: "Cutting-edge AI and Machine Learning models tailored to your business needs.",
      icon: <Cpu className="w-10 h-10" />,
      features: ["Generative AI", "Predictive Models", "NLP Solutions"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-[#0f62fe] uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 max-w-2xl">
            Comprehensive technology services for the modern enterprise.
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 border border-gray-200 hover:border-[#0f62fe] transition-all flex flex-col h-full"
            >
              <div className="text-[#0f62fe] mb-6">{service.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-8 flex-grow">{service.desc}</p>
              <ul className="space-y-2">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-[#0f62fe]" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { title: "Assess", desc: "Deep dive into your current infrastructure and business goals.", icon: <BarChart3 /> },
    { title: "Recommend", desc: "Strategic roadmap and technology stack selection.", icon: <Settings2 /> },
    { title: "Implement", desc: "Agile development and seamless integration of solutions.", icon: <Code2 /> },
    { title: "Maintain", desc: "24/7 support and continuous optimization of systems.", icon: <ShieldCheck /> },
  ];

  return (
    <section id="approach" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-[#0f62fe] uppercase tracking-[0.2em] mb-4">The Methodology</h2>
          <h3 className="text-4xl font-bold text-gray-900">Our Proven Approach</h3>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-[#0f62fe] group-hover:bg-[#0f62fe] group-hover:text-white transition-all duration-300 shadow-sm">
                  {React.cloneElement(step.icon as React.ReactElement, { className: "w-8 h-8" })}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => {
  const countries = ["USA", "Singapore", "France", "UK", "Italy", "India"];
  
  return (
    <section id="global" className="py-24 bg-[#000000] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-[#0f62fe] uppercase tracking-[0.2em] mb-4">Global Reach</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Serving customers across 6 countries.</h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              With a presence in major tech hubs, we bring international expertise to local challenges, ensuring your business stays ahead in the global market.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {countries.map((country) => (
                <div key={country} className="flex items-center gap-3 bg-white/5 p-4 border border-white/10">
                  <Globe2 className="w-5 h-5 text-[#0f62fe]" />
                  <span className="font-medium">{country}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-[#0f62fe]/10 rounded-full flex items-center justify-center relative">
               <Globe2 className="w-64 h-64 text-[#0f62fe]/30 animate-[spin_20s_linear_infinite]" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-6xl font-bold text-white mb-2">100+</p>
                    <p className="text-[#0f62fe] font-bold uppercase tracking-widest text-sm">Global Clients</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#0f62fe] flex items-center justify-center rounded-sm">
                <Cloud className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                Cloud Tech <span className="font-light">International</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8">
              Empowering enterprises with next-generation technology solutions. Legacy of excellence, committed to your growth.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cloud & DevOps</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Engineering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artificial Intelligence</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Approach</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© 2026 Cloud Tech International. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#0f62fe] selection:text-white">
      <Nav />
      <Hero />
      <Stats />
      <Services />
      <Approach />
      <GlobalPresence />
      
      {/* CTA Section */}
      <section className="py-24 bg-[#0f62fe]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to transform your business?</h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            Join 100+ happy customers who trust Cloud Tech International for their digital transformation journey.
          </p>
          <button className="bg-white text-[#0f62fe] px-10 py-4 font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
            Get Started Today
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
