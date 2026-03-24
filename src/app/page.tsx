"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Play, 
  Upload, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Layers, 
  Music, 
  Download,
  CheckCircle2
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen selection:bg-braun-orange selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-morphism border-b bg-white/80 dark:bg-braun-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-braun-orange rounded-full flex items-center justify-center">
              <Play className="w-4 h-4 text-white fill-current translate-x-0.5" />
            </div>
            <span className="text-xl font-bold tracking-tight">VidFix</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-braun-orange transition-colors">Features</Link>
            <Link href="#pricing" className="text-sm font-medium hover:text-braun-orange transition-colors">Pricing</Link>
            <Link href="/login" className="px-5 py-2.5 rounded-full text-sm font-bold bg-braun-dark text-white hover:bg-braun-orange transition-all">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={fadeIn}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-braun-yellow/10 border border-braun-yellow/20 text-braun-orange text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3" />
                Next Gen Video Generation
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight">
                Turn your <span className="text-braun-orange italic">images</span> into marketing <span className="underline decoration-4 decoration-braun-yellow">gold</span>.
              </h1>
              
              <p className="text-xl text-braun-gray leading-relaxed max-w-lg">
                Upload your product shots, add your copy, and let VidFix generate scroll-stopping marketing videos in seconds. Deterministic, high-quality, and SaaS-ready.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link 
                  href="/dashboard" 
                  className="px-8 py-4 rounded-full bg-braun-orange text-white font-bold text-center hover:shadow-xl hover:shadow-braun-orange/20 transition-all active:scale-95 inline-flex items-center justify-center gap-2"
                >
                  Start Project <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  href="#demo" 
                  className="px-8 py-4 rounded-full bg-braun-light-gray text-braun-dark font-bold text-center hover:bg-braun-gray/10 transition-all inline-flex items-center justify-center gap-2 border border-black/5"
                >
                  Watch Demo
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-braun-orange/20 to-transparent rounded-[2rem] blur-3xl opacity-20" />
              <div className="relative z-10 w-full h-full rounded-[2.5rem] overflow-hidden border-8 border-white dark:border-braun-dark shadow-2xl">
                <Image 
                  src="/hero.png" 
                  alt="VidFix Hero" 
                  fill 
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Split */}
        <section id="features" className="py-24 bg-braun-light-gray/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">How it works</h2>
              <p className="text-braun-gray font-medium">From static images to professional video content in 4 simple steps.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Upload, title: "Upload Assets", desc: "Select 2-5 product images to start your project." },
                { icon: Layers, title: "Add Context", desc: "Write short, punchy marketing text for each slide." },
                { icon: Music, title: "Style & Music", desc: "Choose your visual style and background track." },
                { icon: Download, title: "Download", desc: "Export as MP4 optimized for social media platforms." },
              ].map((f, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-braun-dark/50 p-8 rounded-3xl border border-black/[0.03] shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-braun-orange/10 rounded-2xl flex items-center justify-center mb-6">
                    <f.icon className="w-6 h-6 text-braun-orange" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-braun-gray text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4">Choose your plan</h2>
              <p className="text-braun-gray">Simple pricing for companies of all sizes.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Junior", price: "10", limit: "3 videos / mo", color: "bg-white" },
                { name: "Enterprise", price: "30", limit: "10 videos / mo", color: "bg-braun-dark text-white", popular: true },
                { name: "Agency", price: "120", limit: "50 videos / mo", color: "bg-white" },
              ].map((p, i) => (
                <div 
                  key={i}
                  className={`relative p-10 rounded-[2.5rem] border shadow-sm flex flex-col ${p.color} ${p.popular ? "border-braun-orange" : "border-black/5"}`}
                >
                  {p.popular && (
                    <span className="absolute top-0 right-10 -translate-y-1/2 bg-braun-orange text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-lg font-bold mb-2 uppercase tracking-wide text-braun-gray">{p.name}</h3>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-5xl font-black">${p.price}</span>
                    <span className="text-sm font-medium opacity-60">/month</span>
                  </div>
                  
                  <ul className="space-y-4 mb-10 flex-grow">
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-braun-orange shrink-0" />
                      {p.limit}
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-braun-orange shrink-0" />
                      Full HD MP4 Exports
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-braun-orange shrink-0" />
                      Social Media Optimization
                    </li>
                    <li className="flex items-center gap-3 text-sm font-medium opacity-60">
                      <CheckCircle2 className="w-5 h-5 text-braun-orange shrink-0" />
                      Email Support
                    </li>
                  </ul>
                  
                  <button className={`w-full py-4 rounded-full font-bold transition-all active:scale-95 ${p.popular ? "bg-braun-orange text-white hover:bg-braun-orange/90" : "bg-braun-light-gray text-braun-dark hover:bg-braun-gray/20"}`}>
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t bg-braun-light-gray/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-braun-gray text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-braun-orange rounded-full flex items-center justify-center">
              <Play className="w-3 h-3 text-white fill-current translate-x-0.5" />
            </div>
            <span className="font-bold text-braun-dark">VidFix</span>
          </div>
          <p>© 2026 VidFix. Professional video generation for the modern web.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-braun-orange">Privacy</Link>
            <Link href="#" className="hover:text-braun-orange">Terms</Link>
            <Link href="#" className="hover:text-braun-orange">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
