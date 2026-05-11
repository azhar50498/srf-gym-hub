import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { MapPin, MessageCircle, X, Dumbbell, Activity, Users, Flame, Utensils, HeartPulse, Trophy, Copyright, Instagram, Facebook, Clock, Youtube } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

const Logo = React.memo(() => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="flex flex-row items-center select-none z-50 relative gap-3 cursor-pointer group" 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: 1000 }}
    >
      <motion.div 
        className="relative w-10 h-10 md:w-14 md:h-14 flex items-center justify-center shrink-0"
        animate={{
          rotateY: isHovered ? 25 : 0,
          rotateX: isHovered ? -15 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <img 
          src="https://res.cloudinary.com/dajvtytvg/image/upload/v1778480327/624621664_17842160061688429_7437559496326132530_n_gyjoit.jpg" 
          alt="SRF GYM Logo" 
          className="w-full h-full object-contain rounded-full drop-shadow-md" 
          loading="eager"
        />
      </motion.div>
      
      <div className="font-display font-bold text-lg md:text-2xl mt-1 flex gap-2 tracking-widest uppercase transition-all duration-300 group-hover:scale-105" style={{ willChange: "transform" }}>
        <span className="text-gray-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">SRF</span>
        <span className="text-gym-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]">GYM</span>
      </div>
    </div>
  );
});

const waLink = (text: string) => "https://wa.me/918299234940?text=" + encodeURIComponent(text);

const Embers = React.memo(() => {
  const embers = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 5 + 5,
    delay: Math.random() * 5,
    size: Math.random() * 4 + 2,
    xOffset: (Math.random() - 0.5) * 100,
  })), []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {embers.map((ember) => (
        <motion.div
          key={ember.id}
          className="absolute bottom-[-10%] rounded-full bg-gym-gold shadow-[0_0_10px_#FFB800,0_0_20px_#FF5C00]"
          style={{
            left: ember.left,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            willChange: 'transform, opacity'
          }}
          animate={{
            y: ['0vh', '-120vh'],
            x: ['0px', `${ember.xOffset}px`],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: ember.duration,
            delay: ember.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
});

const AIConcierge = React.memo(() => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
           <motion.div 
             initial={{ opacity: 0, scale: 0.8, y: 20 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             exit={{ opacity: 0, scale: 0.8, y: 20 }}
             className="absolute bottom-20 right-0 w-72 backdrop-blur-xl bg-gym-black/95 border border-gym-cyan/40 rounded-2xl p-5 shadow-[0_0_40px_rgba(0,229,255,0.2)]"
           >
              <div className="flex justify-between items-center mb-4">
                 <h4 className="font-heading text-lg font-bold text-gym-cyan tracking-wider flex items-center gap-2 uppercase">
                    <div className="w-2 h-2 rounded-full bg-gym-cyan animate-pulse" />
                    AI Concierge
                 </h4>
                 <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors"><X size={18}/></button>
              </div>
              <p className="text-sm text-gray-300 font-sans mb-5 leading-relaxed">How can I assist your transformation today?</p>
              <div className="flex flex-col gap-3">
                 <a href={waLink("Hi, I want to book a trial at SRF GYM!")} target="_blank" rel="noopener noreferrer">
                    <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors flex items-center gap-3 font-sans">
                      <Trophy size={16} className="text-gym-gold" /> Book Trial
                    </button>
                 </a>
                 <a href={waLink("Hi, I want to see the latest SRF Offers!")} target="_blank" rel="noopener noreferrer">
                    <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors flex items-center gap-3 font-sans">
                      <Flame size={16} className="text-gym-orange" /> See Offers
                    </button>
                 </a>
              </div>
           </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
         whileHover={{ scale: 1.1 }}
         whileTap={{ scale: 0.9 }}
         onClick={() => setOpen(!open)}
         className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gym-black border-2 border-gym-cyan flex items-center justify-center relative shadow-[0_0_20px_rgba(0,229,255,0.4)] group z-50 outline-none"
      >
         <div className="absolute inset-[-4px] rounded-full border border-gym-cyan/40 border-t-transparent animate-[spin_4s_linear_infinite]" />
         <div className="absolute inset-[2px] rounded-full border border-gym-cyan/30 border-b-transparent animate-[spin_3s_linear_infinite_reverse]" />
         <MessageCircle className="w-5 h-5 md:w-7 md:h-7 text-gym-cyan shrink-0 z-10 group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,1)] transition-all" />
      </motion.button>
    </div>
  )
});

export default function App() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300]);

  const features = [
    { name: "Strength Training", icon: <Dumbbell className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" /> },
    { name: "Functional Training", icon: <Activity className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" /> },
    { name: "Zumba Classes", icon: <Users className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" />, zumbaDecal: true },
    { name: "Cardio Zone", icon: <HeartPulse className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" /> },
    { name: "CrossFit Workouts", icon: <Flame className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" /> },
    { name: "Diet Chart & Supplement Store", icon: <Utensils className="w-7 h-7 sm:w-8 sm:h-8 text-white/50" /> },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-gym-black font-sans selection:bg-gym-red selection:text-white overflow-x-hidden text-white relative">
      
      {/* 1. THE CINEMATIC HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gym-black pt-20 pb-12 sm:pb-24">
        {/* Deep Matte Black / Video Layer w/ Parallax */}
        <motion.div 
          style={{ y: yParallax }} 
          className="absolute inset-x-0 -top-[20vh] bottom-[-20vh] z-0 bg-[#0a0a0a]"
        >
           <video src="https://res.cloudinary.com/dajvtytvg/video/upload/q_auto:eco,f_auto,w_1280/v1778481591/The_Luxury_shivamraisrf_.._gym_i%CC%87nstagood_ectow3.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0"></video>
           <Embers />
        </motion.div>
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 z-[5] bg-gradient-to-t from-[#0a0a0a] via-black/50 to-transparent pointer-events-none" />

        <header className="absolute top-0 left-0 w-full flex items-center justify-between px-4 md:px-8 lg:px-16 py-6 z-50 bg-transparent">
          <Logo />
          <div className="z-50">
            <a href="https://wa.me/918299234940?text=Hi,%20I%20want%20to%20book%20a%20trial%20at%20SRF%20GYM!" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 md:px-6 md:py-3 rounded-full bg-black/40 backdrop-blur-md border border-cyan-500 text-white text-xs md:text-base font-bold tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] hover:border-red-500 hover:scale-105 transition-all duration-300 text-center whitespace-nowrap">
              CLAIM YOUR SPOT
            </a>
          </div>
        </header>

        <div className="relative z-20 w-full max-w-[90vw] mx-auto px-4 md:px-8 lg:px-16 flex flex-col items-center md:items-start text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full max-w-7xl bg-transparent relative overflow-visible group flex flex-col items-center md:items-start pb-10"
          >
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl uppercase tracking-tighter mb-12 leading-tight drop-shadow-2xl text-center md:text-left">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-100 via-gray-300 to-gray-500 drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]">PURE METAL.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gym-cyan via-white to-gym-red drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] mt-2 sm:mt-4">UNLEASH THE ALPHA.</span>
            </h1>


          </motion.div>
        </div>
      </section>

      {/* 3. THE ARSENAL (Equipment Gallery) */}
      <section className="relative py-24 bg-gym-black z-20 overflow-hidden">
         <div className="w-full px-4 md:px-8 lg:px-16 mb-12 flex flex-col items-center text-center">
           <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl uppercase tracking-widest text-white">
             <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-200 to-gray-500">The</span> Arsenal
           </h2>
           <p className="mt-4 text-gray-400 font-sans tracking-widest uppercase text-sm">Industrial Grade. Zero Compromises.</p>
         </div>

         {/* Interactive Horizontal Hover Accordion */}
         <div className="w-full h-[600px] sm:h-[700px] flex overflow-hidden px-2 sm:px-4 max-w-[100vw]">
           {[
             { title: "Heavy Plates", img: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=1000&auto=format&fit=crop", glow: "hover:border-gym-cyan hover:shadow-[0_0_40px_rgba(0,229,255,0.6)]" },
             { title: "Precision Cables", img: "https://images.unsplash.com/photo-1596357395217-80de13130e92?q=80&w=1000&auto=format&fit=crop", glow: "hover:border-gym-red hover:shadow-[0_0_40px_rgba(255,0,60,0.6)]" },
             { title: "Power Racks", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop", glow: "hover:border-gym-cyan hover:shadow-[0_0_40px_rgba(0,229,255,0.6)]" },
             { title: "Cardio Matrix", img: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=1000&auto=format&fit=crop", glow: "hover:border-gym-red hover:shadow-[0_0_40px_rgba(255,0,60,0.6)]" },
             { title: "Kettlebell Zone", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop", glow: "hover:border-gym-cyan hover:shadow-[0_0_40px_rgba(0,229,255,0.6)]" }
           ].map((item, i) => (
             <div 
               key={i}
               className={`relative group border border-white/5 mx-1 rounded-2xl flex-1 md:hover:flex-[5] lg:hover:flex-[6] active:flex-[5] transition-all duration-[800ms] md:duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer overflow-hidden bg-gym-black md:${item.glow} active:scale-[0.98] md:active:scale-100 touch-pan-x`}
             >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full animate-[pulse_10s_ease-in-out_infinite] md:animate-none scale-110 md:scale-100">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center filter grayscale brightness-[0.4] md:group-hover:grayscale-0 md:group-hover:brightness-[0.85] group-active:grayscale-0 group-active:brightness-[0.85] transition-all duration-[800ms] md:duration-[500ms] ease-out z-0 scale-100 group-hover:scale-105 group-active:scale-105" 
                    style={{ willChange: "transform, filter" }}
                  />
                </div>
                
                {/* Gradient Fill for bottom readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 opacity-100 md:opacity-0 md:group-hover:opacity-60 group-active:opacity-60 transition-opacity duration-[800ms] md:duration-[500ms]" />
                
                {/* Collapsed Vertical Text (Disappears on hover) */}
                <div className="hidden md:flex absolute inset-x-0 bottom-10 flex-col items-center justify-end z-20 h-full pointer-events-none transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-10 group-hover:scale-95">
                  <span 
                    className="font-display font-medium text-xl sm:text-2xl tracking-[0.3em] uppercase text-gray-400 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]" 
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                     {item.title}
                  </span>
                </div>

                {/* Expanded Horizontal Text (Appears on hover) */}
                <div className="absolute bottom-0 left-0 w-full h-full flex flex-col justify-end p-4 md:p-8 sm:p-12 z-30 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-active:opacity-100 transform translate-y-0 md:translate-y-10 md:group-hover:translate-y-0 transition-all duration-[800ms] md:duration-[500ms] ease-out pointer-events-none">
                   <h3 className="font-display font-bold text-2xl sm:text-6xl lg:text-7xl xl:text-8xl w-min md:w-auto uppercase tracking-tighter text-white drop-shadow-[0_5px_20px_rgba(0,0,0,1)] leading-none overflow-visible whitespace-normal md:whitespace-nowrap md:truncate" style={{ wordBreak: 'break-word' }}>
                     {item.title}
                   </h3>
                </div>
             </div>
           ))}
         </div>
      </section>

      {/* 4. THE SRF FRAMEWORK (Features Grid) */}
      <section className="relative py-20 lg:py-24 px-4 md:px-8 lg:px-16 z-20">
        <div className="max-w-7xl mx-auto backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-3xl md:rounded-[40px] p-6 md:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gym-black via-transparent to-gym-black pointer-events-none rounded-3xl md:rounded-[40px] z-0" />
          
          <div className="relative z-10 text-center mb-10 md:mb-16">
             <h2 className="font-display font-bold text-3xl md:text-5xl text-gym-gold tracking-tight uppercase drop-shadow-[0_0_15px_rgba(255,184,0,0.3)]">
               The SRF Framework
             </h2>
             <p className="mt-4 text-gray-400 font-sans max-w-2xl mx-auto">Master every discipline under one roof.</p>
          </div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,0,60,0.5)" }}
                className="relative flex items-center gap-5 p-6 bg-black/40 backdrop-blur-md border border-white/5 rounded-2xl transition-all cursor-default overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="w-5 h-5 bg-gym-red shadow-[0_0_20px_rgba(255,0,60,0.9)] shrink-0 group-hover:scale-110 transition-transform skew-x-[-10deg]" />
                <span className="font-heading font-semibold text-xl sm:text-2xl tracking-wide flex-1 text-gray-200 group-hover:text-white transition-colors">{f.name}</span>
                <div className="relative shrink-0 flex items-center group-hover:text-gym-red transition-colors">
                   {f.icon}
                   {f.zumbaDecal && (
                     <div className="flex gap-1 ml-3 absolute -right-2 -top-2">
                       <div className="w-2.5 h-2.5 bg-gym-cyan rounded-full shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                       <div className="w-2.5 h-2.5 bg-gym-gold rounded-sm rotate-12 -mt-1 shadow-[0_0_8px_rgba(255,184,0,0.8)]" />
                     </div>
                   )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. THE ELITE OFFERS (Pricing) */}
      <section className="relative py-20 lg:py-24 px-4 md:px-8 lg:px-16 z-20">
         <div className="max-w-7xl mx-auto text-center mb-10 md:mb-16">
             <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
               The Elite <span className="text-gym-orange">Offers</span>
             </h2>
         </div>

         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 xl:gap-14 items-center justify-center">
            
            {/* 6 Months Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.02, y: -10 }}
              className="relative w-full lg:w-5/12 backdrop-blur-xl bg-gym-black border border-gym-orange/40 rounded-[30px] p-8 sm:p-10 overflow-hidden shadow-[0_20px_50px_rgba(255,92,0,0.08)] hover:shadow-[0_30px_70px_rgba(255,92,0,0.2)] transition-all group lg:scale-95 z-10"
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-gym-orange/10 via-transparent to-transparent group-hover:opacity-100 opacity-50 blur-xl transition-opacity z-0" />
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                  <h3 className="font-display font-bold text-2xl text-gym-orange tracking-widest mb-6">6 MONTHS PLAN</h3>
                  
                  <div className="relative inline-block mb-4 px-3">
                     <span className="text-2xl text-gray-500 font-sans font-medium tracking-tight">MRP ₹ 8999</span>
                     <div className="absolute left-0 right-0 top-1/2 h-1 bg-gym-red transform -translate-y-1/2 rotate-[12deg] shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
                     <div className="absolute left-0 right-0 top-1/2 h-1 bg-gym-red transform -translate-y-1/2 -rotate-[12deg] shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
                  </div>
                  
                  <div className="font-heading font-bold text-5xl text-white mb-8 mt-2">
                    <div className="text-xl text-gray-300 font-medium mb-1 tracking-wide">OFFER PRICE</div>
                    ₹ 6,599
                  </div>
                  
                  <div className="bg-gradient-to-r from-gym-orange to-orange-500 px-6 py-2 rounded-lg mb-10 shadow-[0_10px_20px_rgba(255,92,0,0.3)] group-hover:scale-105 transition-transform">
                    <span className="font-heading font-bold text-xl text-black tracking-wide">₹ 1 MONTH FREE</span>
                  </div>
                  
                  <a href={waLink("I want the 6 Months Plan!")} target="_blank" rel="noopener noreferrer" className="block w-full mt-auto">
                     <button className="w-full py-4 backdrop-blur-md bg-white/5 hover:bg-white/10 border border-gym-orange/50 hover:border-gym-orange rounded-xl font-heading font-bold tracking-widest text-lg transition-all">
                       LOCK 6 MONTHS VIA WHATSAPP
                     </button>
                  </a>
              </div>
            </motion.div>

            {/* 12 Months Card - Highlighted/Larger */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ scale: 1.05 }}
              className="relative w-full lg:w-6/12 backdrop-blur-xl bg-gym-black border-2 border-gym-gold/60 rounded-[40px] p-10 sm:p-14 overflow-hidden shadow-[0_20px_50px_rgba(255,184,0,0.15)] hover:shadow-[0_40px_80px_rgba(255,184,0,0.3)] transition-all group z-20"
            >
              <div className="absolute top-0 right-0 bg-gym-red text-white font-bold font-sans text-xs uppercase px-4 py-1 rounded-bl-xl z-20 shadow-[0_0_15px_rgba(255,0,60,0.6)]">Most Popular</div>
              <div className="absolute -inset-1 bg-gradient-to-br from-gym-gold/20 via-transparent to-gym-red/20 opacity-80 blur-xl z-0 pointer-events-none" />
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                  <h3 className="font-display font-bold text-3xl sm:text-4xl text-gym-gold tracking-widest mb-8 drop-shadow-[0_0_10px_rgba(255,184,0,0.5)]">12 MONTHS PLAN</h3>
                  
                  <div className="relative inline-block mb-4 px-3">
                     <span className="text-3xl text-gray-500 font-sans font-medium tracking-tight">MRP ₹ 15600</span>
                     <div className="absolute left-0 right-0 top-1/2 h-1.5 bg-gym-red transform -translate-y-1/2 rotate-[12deg] shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
                     <div className="absolute left-0 right-0 top-1/2 h-1.5 bg-gym-red transform -translate-y-1/2 -rotate-[12deg] shadow-[0_0_10px_rgba(255,0,60,0.8)]" />
                  </div>
                  
                  <div className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-10 mt-2">
                    <div className="text-2xl text-gray-300 font-medium mb-2 tracking-wide">OFFER PRICE</div>
                    ₹ 10,990
                  </div>
                  
                  <div className="bg-gradient-to-r from-gym-gold to-yellow-500 px-8 py-3 rounded-xl mb-12 transform -rotate-2 shadow-[0_10px_20px_rgba(255,184,0,0.4)] group-hover:scale-110 transition-transform duration-300">
                    <span className="font-heading font-bold text-2xl text-black tracking-wide">₹ 2 MONTHS FREE</span>
                  </div>
                  
                  <a href={waLink("I want the 12 Months Plan!")} target="_blank" rel="noopener noreferrer" className="block w-full mt-auto">
                     <button className="w-full py-5 backdrop-blur-md bg-gym-gold/10 hover:bg-gym-gold/20 border-2 border-gym-gold text-gym-gold rounded-2xl font-heading font-bold tracking-widest text-xl transition-all hover:shadow-[0_0_30px_rgba(255,184,0,0.4)] hover:text-white">
                       LOCK 12 MONTHS VIA WHATSAPP
                     </button>
                  </a>
              </div>
            </motion.div>

         </div>
      </section>

      {/* 6. THE TRANSFORMATION ROADMAP */}
      <section className="relative py-20 lg:py-24 px-4 md:px-8 lg:px-16 z-20 bg-gym-black min-h-screen flex flex-col items-center justify-center">
         <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-tight uppercase text-center mb-12 md:mb-20">
           The Transformation <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-cyan to-blue-500">Roadmap</span>
         </h2>

         <div className="relative w-full max-w-3xl flex flex-col items-center">
            {/* Vertical glowing line */}
            <div className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-gym-gold via-gym-cyan to-gym-red shadow-[0_0_15px_rgba(0,229,255,0.5)] z-0 rounded-full" />
            
            {[
              { title: "Secure Your Spot", desc: "Lock the deal and claim your exclusive offer.", color: "border-gym-gold", shadow: "shadow-[0_0_20px_rgba(255,184,0,0.3)]", dot: "bg-gym-gold" },
              { title: "The Blueprint", desc: "Get your custom diet & training chart dialed in.", color: "border-gym-cyan", shadow: "shadow-[0_0_20px_rgba(0,229,255,0.3)]", dot: "bg-gym-cyan" },
              { title: "Dominate", desc: "Hit the floor. Destroy limits. Forge iron.", color: "border-gym-red", shadow: "shadow-[0_0_20px_rgba(255,0,60,0.3)]", dot: "bg-gym-red" }
            ].map((step, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.6, delay: i * 0.2 }}
                 className="relative z-10 w-full flex items-center mb-16 last:mb-0 group"
               >
                 <div className="flex-1 flex justify-end pr-6 md:pr-12 text-right">
                    {i % 2 === 0 && (
                      <div className={`backdrop-blur-md bg-black/60 border ${step.color} ${step.shadow} rounded-2xl p-4 md:p-6 w-full max-w-sm ml-auto transition-transform group-hover:scale-105`}>
                         <h4 className="font-display font-bold text-lg md:text-xl uppercase mb-1 md:mb-2 text-white">{step.title}</h4>
                         <p className="text-gray-400 font-sans text-xs md:text-sm">{step.desc}</p>
                      </div>
                    )}
                 </div>
                 
                 {/* Glowing Node */}
                 <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 md:w-6 md:h-6 rounded-full border-[3px] md:border-4 border-black ${step.dot} shadow-[0_0_15px_${step.dot}] group-hover:scale-150 transition-all z-20`} />
                 
                 <div className="flex-1 flex justify-start pl-6 md:pl-12 text-left">
                    {i % 2 !== 0 && (
                      <div className={`backdrop-blur-md bg-black/60 border ${step.color} ${step.shadow} rounded-2xl p-4 md:p-6 w-full max-w-sm mr-auto transition-transform group-hover:scale-105`}>
                         <h4 className="font-display font-bold text-lg md:text-xl uppercase mb-1 md:mb-2 text-white">{step.title}</h4>
                         <p className="text-gray-400 font-sans text-xs md:text-sm">{step.desc}</p>
                      </div>
                    )}
                 </div>
               </motion.div>
            ))}
         </div>
      </section>

      {/* 7. THE BASE (Map & Location) */}
      <section className="relative py-20 lg:py-24 px-4 md:px-8 lg:px-16 z-20 flex flex-col items-center">
         <div className="text-center mb-8 md:mb-12">
            <h2 className="font-display font-bold text-3xl md:text-5xl uppercase tracking-tighter text-gym-cyan drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]">
               LOCATE FITNESS
            </h2>
            <p className="font-sans text-white text-lg mt-3">
               Find your hunting ground.
            </p>
         </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-6xl mx-auto h-[500px] sm:h-[600px] rounded-3xl overflow-hidden border border-gym-cyan/50 shadow-[0_0_30px_rgba(0,229,255,0.2)] bg-gym-black z-10 group"
        >
           {/* Dark Map iframe */}
           <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.993094812492!2d83.5652525!3d25.571896499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991ffdfb8a1e98b%3A0x741b89c4f6659d8f!2sSRF%20GYM!5e0!3m2!1sen!2sin!4v1778473765001!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               className="w-full h-full border-0 absolute inset-0 z-0 filter invert-[90%] hue-rotate-180 contrast-125 grayscale"
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
           ></iframe>

           {/* Concentric glowing red Target Rings */}
           <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden mix-blend-screen opacity-70 group-hover:opacity-100 transition-opacity duration-1000">
               <div className="absolute w-[50px] h-[50px] rounded-full border-2 border-gym-red shadow-[0_0_15px_rgba(255,0,60,0.8)] animate-[ping_3s_linear_infinite]" />
               <div className="absolute w-[150px] h-[150px] rounded-full border border-gym-red/50 shadow-[inset_0_0_20px_rgba(255,0,60,0.2)]" />
               <div className="absolute w-[300px] h-[300px] rounded-full border border-gym-red/40" />
               <div className="absolute w-[450px] h-[450px] rounded-full border-2 border-dashed border-gym-red/30 animate-[spin_20s_linear_infinite]" />
               <div className="absolute w-[600px] h-[600px] rounded-full border border-gym-red/20 border-t-gym-red/50 animate-[spin_10s_linear_infinite]" />
               
               {/* Crosshairs */}
               <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-gym-red/40 to-transparent" />
               <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-gym-red/40 to-transparent" />
           </div>

           {/* Glassmorphism Overlay Card */}
           <div className="absolute bottom-6 left-6 right-6 sm:right-auto z-20 backdrop-blur-xl bg-[#121212]/80 border border-gym-red/50 shadow-[0_0_20px_rgba(255,0,60,0.2)] rounded-2xl p-6 sm:p-8 max-w-sm">
               <h3 className="font-display font-bold text-3xl text-white uppercase tracking-wider mb-2">SRF GYM</h3>
               <p className="font-sans text-gray-400 text-sm mb-6 uppercase tracking-widest border-l-2 border-gym-cyan pl-3">
                  Shastri Nagar, Kacheri, Ghazipur, UP
               </p>

               <div className="flex items-center gap-3 text-gym-red font-sans font-medium mb-8 bg-gym-red/10 px-4 py-2 rounded-lg w-fit border border-gym-red/20">
                  <Clock size={18} className="animate-pulse" />
                  <span className="tracking-wide">Open 4:30 AM - 10:30 PM</span>
               </div>

               <a href="https://maps.google.com/?q=SRF+GYM+Shastri+Nagar+Kacheri+Ghazipur" target="_blank" rel="noopener noreferrer" className="block w-full">
                  <button className="w-full py-4 border-2 border-gym-red text-gym-red hover:bg-gym-red hover:text-white transition-all font-heading font-bold uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(255,0,60,0.2)] hover:shadow-[0_0_30px_rgba(255,0,60,0.6)]">
                     Open in Google Maps
                  </button>
               </a>
           </div>
        </motion.div>
      </section>

      {/* 8. MEGA-FOOTER */}
      <footer className="relative bg-[#121212] pt-20 px-4 md:px-8 lg:px-16 pb-12 z-20 overflow-hidden text-center md:text-left">
         {/* Top Gradient Border */}
         <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gym-cyan via-purple-500 to-gym-red shadow-[0_0_15px_rgba(0,229,255,0.5)]" />
         
         {/* Massive Watermark */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
           <span className="font-display font-bold text-[35vw] text-transparent stroke-gray-500 leading-none select-none" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.8)" }}>SRF</span>
         </div>

         <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-start">
               
               {/* Column 1: The Brand */}
               <div className="flex flex-col items-center md:items-start text-center md:text-left">
                 <div className="transform scale-75 origin-top-left -ml-4 mb-2">
                    <Logo />
                 </div>
                 <p className="text-gray-400 font-sans text-lg max-w-xs mt-4 leading-relaxed md:border-l-[3px] border-gym-red md:pl-4">
                   Forging iron wills and elite aesthetics. No excuses, just results.
                 </p>
               </div>

               {/* Column 3: Direct Action */}
               <div className="flex flex-col items-center md:items-start pt-6">
                 <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-8 shadow-2xl w-full max-w-sm">
                    <h4 className="font-display font-bold text-xl text-gym-gold tracking-widest uppercase mb-6 text-center md:text-left">Join The Alpha Club</h4>
                    <a href="https://wa.me/918299234940" target="_blank" rel="noopener noreferrer" className="block w-full mb-6">
                       <button className="w-full py-4 bg-gym-red hover:bg-[#ff003c]/80 text-white font-heading font-bold uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(255,0,60,0.4)] hover:shadow-[0_0_30px_rgba(255,0,60,0.6)]">
                         WhatsApp Us
                       </button>
                    </a>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                       <a href="https://www.instagram.com/srfgym00" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md hover:border-[#E1306C] hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-none hover:shadow-[0_0_15px_rgba(225,48,108,0.4)]" title="Instagram">
                          <Instagram className="w-5 h-5 text-gray-400 group-hover:text-[#E1306C] transition-colors" />
                       </a>
                       <a href="https://www.facebook.com/profile.php?id=102072675266142" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md hover:border-blue-500 hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-none hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]" title="Facebook">
                          <Facebook className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                       </a>
                       <a href="https://www.youtube.com/@ShivamRaiSRF" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md hover:border-red-500 hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-none hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]" title="YouTube">
                          <Youtube className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                       </a>
                       <a href="https://www.threads.com/@shivamrai_00_?xmt=AQG0681fmIgUd4dJ43kIumIvdXPCOsPtHiIJ_nRH5MDphsA" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg backdrop-blur-md hover:border-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-none hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]" title="Threads">
                          <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" viewBox="0 0 192 192" fill="currentColor">
                            <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.508 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.253 139.988 29.8085 120.801 29.8085 96C29.8085 71.1989 35.253 52.0117 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 148.902 38.8354C152.001 42.7533 154.512 47.0184 156.402 51.5833L171.777 45.2078C169.176 39.1171 165.732 33.3986 161.427 27.9734C147.288 10.1347 125.109 1.0965 97.108 0.900451L96.9189 0.900024L96.7298 0.900451C68.7288 1.0965 46.5499 10.1347 32.4111 27.9734C19.7891 43.897 12.8086 66.866 12.8086 96C12.8086 125.134 19.7891 148.103 32.4111 164.027C46.5499 181.865 68.7288 190.903 96.7298 191.1L96.9189 191.1L97.108 191.1C125.568 190.901 144.17 182.261 154.555 171.888C172.936 153.53 174.1 129.479 166.75 112.339C161.859 100.932 153.308 93.626 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.343C76.2232 107.83 85.8344 100.22 101.442 98.4124C102.721 98.2642 104.092 98.1504 105.518 98.0772C104.664 117.846 103.719 128.951 98.4405 129.507Z" />
                          </svg>
                       </a>
                    </div>
                 </div>
               </div>

            </div>

            {/* Bottom Bar */}
            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-gray-600 uppercase tracking-widest">
               <div>© 2026 SRF GYM. Engineered for Excellence.</div>
               <div className="flex gap-6">
                 <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                 <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               </div>
            </div>
         </div>
      </footer>

      {/* AI CONCIERGE */}
      <AIConcierge />
      
      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}
