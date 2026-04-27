import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  Plane,
  MapPin,
  Calendar,
  Clock,
  Heart,
  ChevronRight,
  ChevronLeft,
  Globe,
  Camera,
  Ticket,
  Info,
  Navigation,
  Compass,
  Wind,
  Cloud,
  Music,
  Volume2,
  VolumeX
} from 'lucide-react';

// --- Components ---

const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          console.log("Autoplay blocked");
        });
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed top-6 right-6 z-[100] flex items-center gap-3">
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2"
        >
          <div className="flex gap-0.5 items-end h-3">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ['40%', '100%', '40%'] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                className="w-0.5 bg-passport-gold"
              />
            ))}
          </div>
          <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Wedding Music</span>
        </motion.div>
      )}
      <button
        onClick={toggleMusic}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl backdrop-blur-xl border ${isPlaying
            ? 'bg-passport-gold text-slate-950 border-white/20'
            : 'bg-white/10 text-white/40 border-white/5'
          }`}
      >
        {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>
      <audio
        ref={audioRef}
        loop
        preload="none"
        src="/BackgroundMusic.mp3"
      />
    </div>
  );
};

// --- Types ---
interface PageProps {
  onNext?: () => void;
  onPrev?: () => void;
}

// --- Background Components ---

const AnimatedFlightPaths = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <svg className="w-full h-full opacity-10" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {/* Curved Paths */}
        <path d="M-100,200 Q500,0 1100,200" fill="none" stroke="currentColor" strokeWidth="1" className="text-passport-gold flight-path" />
        <path d="M-100,500 Q500,800 1100,500" fill="none" stroke="currentColor" strokeWidth="1" className="text-passport-gold flight-path" />
        <path d="M200,-100 Q400,500 200,1100" fill="none" stroke="currentColor" strokeWidth="1" className="text-passport-gold flight-path" />
        <path d="M800,-100 Q600,500 800,1100" fill="none" stroke="currentColor" strokeWidth="1" className="text-passport-gold flight-path" />
        <path d="M-100,800 L1100,200" fill="none" stroke="currentColor" strokeWidth="1" className="text-passport-gold flight-path" />
        <path d="M0,0 L1000,1000" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-passport-gold flight-path opacity-50" />
      </svg>

      {/* Fleet of Animated Planes */}
      <motion.div
        animate={{
          x: ['-10vw', '110vw'],
          y: ['20vh', '15vh'],
          rotate: [15, 10]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute text-passport-gold/20"
      >
        <Plane className="w-12 h-12" />
      </motion.div>

      <motion.div
        animate={{
          x: ['110vw', '-10vw'],
          y: ['70vh', '75vh'],
          rotate: [-165, -170]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear", delay: 5 }}
        className="absolute text-passport-gold/20"
      >
        <Plane className="w-16 h-16" />
      </motion.div>

      <motion.div
        animate={{
          x: ['-10vw', '110vw'],
          y: ['80vh', '20vh'],
          rotate: [-30, -35]
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear", delay: 12 }}
        className="absolute text-passport-gold/15"
      >
        <Plane className="w-10 h-10" />
      </motion.div>

      <motion.div
        animate={{
          y: ['-10vh', '110vh'],
          x: ['30vw', '35vw'],
          rotate: [100, 105]
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: 8 }}
        className="absolute text-passport-gold/10"
      >
        <Plane className="w-8 h-8" />
      </motion.div>

      <motion.div
        animate={{
          y: ['110vh', '-10vh'],
          x: ['80vw', '75vw'],
          rotate: [-80, -85]
        }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear", delay: 15 }}
        className="absolute text-passport-gold/10"
      >
        <Plane className="w-14 h-14" />
      </motion.div>

      {/* Faster, smaller planes */}
      <motion.div
        animate={{
          x: ['-10vw', '110vw'],
          y: ['40vh', '45vh'],
          rotate: [10, 5]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 2 }}
        className="absolute text-passport-gold/30"
      >
        <Plane className="w-6 h-6" />
      </motion.div>

      <motion.div
        animate={{
          x: ['110vw', '-10vw'],
          y: ['10vh', '15vh'],
          rotate: [-170, -175]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 20 }}
        className="absolute text-passport-gold/25"
      >
        <Plane className="w-5 h-5" />
      </motion.div>

      {/* Floating Clouds */}
      <motion.div
        animate={{ x: [-100, 100] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="absolute top-[10%] left-[20%] text-white/5"
      >
        <Cloud className="w-32 h-32 fill-current" />
      </motion.div>
      <motion.div
        animate={{ x: [100, -100] }}
        transition={{ duration: 25, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="absolute bottom-[15%] right-[25%] text-white/5"
      >
        <Cloud className="w-40 h-40 fill-current" />
      </motion.div>
    </div>
  );
};

// --- Components ---

const PassportCover: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  return (
    <div 
      className="w-full h-full flex items-center justify-center bg-[#050505] p-4 md:p-8 relative overflow-hidden stripe-pattern"
      onClick={onOpen}
    >
      {/* Background Live Vertical Planes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: i % 2 === 0 ? '-10%' : '110%', 
              x: `${(i * 10) + 5}%`,
              opacity: 0 
            }}
            animate={{ 
              y: i % 2 === 0 ? '110%' : '-10%',
              opacity: [0, 0.15, 0.15, 0] 
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5,
              times: [0, 0.1, 0.9, 1]
            }}
            className="absolute"
          >
            <Plane 
              className={`w-6 md:w-10 h-6 md:h-10 text-passport-gold/30 ${i % 2 === 0 ? 'rotate-180' : 'rotate-0'}`} 
            />
          </motion.div>
        ))}
      </div>

      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-b from-passport-gold/5 via-transparent to-transparent blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, rotateY: 20 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        whileHover={{ scale: 1.02, rotateY: -5, transition: { duration: 0.5 } }}
        whileTap={{ scale: 0.98 }}
        className="relative w-full max-w-[420px] aspect-[1/1.5] leather-texture rounded-[2.5rem] premium-shadow border border-white/10 overflow-hidden cursor-pointer group flex flex-col items-center justify-between py-12 md:py-20 px-8 text-center"
      >
        {/* Intricate Gold Border */}
        <div className="absolute inset-6 border border-passport-gold/20 rounded-[1.8rem] pointer-events-none" />
        <div className="absolute inset-[1.6rem] border border-passport-gold/10 rounded-[1.7rem] pointer-events-none" />
        
        {/* Top Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="font-serif text-4xl md:text-6xl font-black tracking-[0.25em] gold-foil mb-3 drop-shadow-2xl">PASSPORT</h1>
          <p className="font-serif text-[10px] md:text-xs tracking-[0.5em] text-passport-gold/60 uppercase font-bold">Wedding Invitation</p>
        </motion.div>

        {/* Central Emblem Section */}
        <div className="relative w-full flex items-center justify-center my-8">
          {/* Rotating Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-48 md:w-64 h-48 md:h-64 border-[0.5px] border-dashed border-passport-gold/30 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-40 md:w-56 h-40 md:h-56 border-[0.5px] border-passport-gold/20 rounded-full"
          />
          
          {/* Main Compass */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Heart className="w-6 md:w-8 h-6 md:h-8 text-passport-gold mb-3 fill-passport-gold/20 drop-shadow-[0_0_15px_rgba(197,160,89,0.5)]" />
            </motion.div>
            
            <div className="flex items-center gap-4 md:gap-6">
              <span className="font-serif text-4xl md:text-6xl font-black text-passport-gold/90 drop-shadow-lg">H</span>
              <div className="p-3 md:p-4 bg-passport-gold/5 rounded-full border border-passport-gold/20 backdrop-blur-sm">
                <Compass className="w-10 md:w-16 h-10 md:h-16 text-passport-gold opacity-90 animate-spin-slow" />
              </div>
              <span className="font-serif text-4xl md:text-6xl font-black text-passport-gold/90 drop-shadow-lg">U</span>
            </div>
            
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="animate-float"
            >
              <Plane className="w-6 md:w-8 h-6 md:h-8 text-passport-gold mt-4 rotate-45 drop-shadow-[0_0_10px_rgba(197,160,89,0.3)]" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative z-10 w-full"
        >
          <div className="h-[1px] w-24 md:w-32 bg-gradient-to-r from-transparent via-passport-gold/40 to-transparent mx-auto mb-6" />
          <h2 className="font-serif text-2xl md:text-3xl font-black tracking-[0.2em] text-passport-gold drop-shadow-lg">HIRUNI & UMESH</h2>
          
          <div className="mt-8 flex flex-col items-center">
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-[1px] h-10 bg-gradient-to-b from-passport-gold/60 to-transparent" />
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.6em] text-passport-gold/80 font-black">Tap to Enter</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Glossy Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
        
        {/* Subtle Texture Overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none paper-texture" />
      </motion.div>
    </div>
  );
};

const BioPage: React.FC<PageProps> = ({ onNext }) => {
  return (
    <div className="w-full h-full bg-[#fcfaf7] paper-texture p-8 flex flex-col text-slate-900 relative overflow-y-auto overflow-x-hidden font-sans custom-scrollbar">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-passport-gold/10 via-white/5 to-transparent opacity-50 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 border-[0.5px] border-passport-gold/20 rounded-full animate-spin-slow opacity-20" />

      {/* Security Pattern */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none overflow-hidden rotate-[-5deg] flex flex-col">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="whitespace-nowrap font-mono text-[7px] tracking-[1em] py-2 uppercase">
            {[...Array(8)].map((_, j) => (
              <span key={j} className="mr-12">Adventures of Hiruni & Umesh • 2026 •</span>
            ))}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="space-y-1">
          <motion.h2
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-serif text-3xl md:text-4xl font-black text-passport-navy tracking-tighter gold-gradient"
          >
            JOIN US!
          </motion.h2>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 font-mono text-[7px] md:text-[8px] text-slate-400 font-bold uppercase tracking-widest">
            <span className="flex items-center gap-1 shrink-0"><Ticket className="w-2.5 h-2.5 text-passport-gold" /> Ticket No.</span>
            <span className="text-passport-navy bg-passport-gold/10 px-2 py-0.5 rounded shrink-0">TKT-2026-08-13</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <div className="bg-passport-navy text-passport-gold px-2 md:px-3 py-1 rounded-sm text-[8px] md:text-[10px] font-mono font-black shadow-lg border border-passport-gold/20">
            CLASS: W
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mb-6 relative z-10">
        <div className="relative group perspective-1000 flex justify-center sm:justify-start">
          <motion.div
            whileHover={{ rotateY: -10, rotateX: 5, scale: 1.05 }}
            className="w-[120px] md:w-[155px] aspect-[1/1.3] bg-white p-2 pb-6 md:pb-8 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] rounded-sm rotate-[-2deg] border border-slate-100 relative overflow-hidden shrink-0"
          >
            <div className="w-full h-full bg-slate-200 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700">
              <img
                src="https://picsum.photos/seed/wedding-couple/400/600"
                alt="The Couple"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-passport-navy/10 mix-blend-overlay" />

              {/* Scanning Line Animation */}
              <motion.div
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-1 bg-passport-gold/40 blur-[2px] z-20"
              />
              <motion.div
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-[0.5px] bg-white z-20"
              />
            </div>
            {/* Stamp Overlay */}
            <div className="absolute -bottom-1 -right-4 w-12 h-12 rounded-full border border-red-500/30 flex items-center justify-center rotate-12 bg-white/50 backdrop-blur-sm">
              <p className="text-[6px] font-black text-red-500/40 text-center leading-none uppercase">Verified<br />Access</p>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 flex flex-col justify-center space-y-4 relative">
          {/* Subtle Geometric Seal Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <Globe className="w-32 h-32 rotate-12" />
          </div>

          <div className="space-y-4 relative z-10">
            <div className="relative">
              <p className="font-mono text-[7px] text-slate-400 uppercase font-black tracking-widest mb-1">Passenger 01 / Bride</p>
              <h3 className="font-serif text-2xl md:text-3xl font-black text-passport-navy gold-gradient leading-none mb-1">HIRUNI</h3>
              <p className="font-serif italic text-[9px] md:text-[10px] text-slate-500 font-medium leading-tight">Daughter of Mr. & Mrs. Kumanayakage</p>
              <div className="absolute -right-2 top-0 opacity-10 hidden sm:block">
                <Heart className="w-8 h-8 text-passport-gold" />
              </div>
            </div>

            <div className="w-full h-[0.5px] bg-gradient-to-r from-slate-200 via-passport-gold/30 to-transparent" />

            <div className="relative">
              <p className="font-mono text-[7px] text-slate-400 uppercase font-black tracking-widest mb-1">Passenger 02 / Groom</p>
              <h3 className="font-serif text-2xl md:text-3xl font-black text-passport-navy gold-gradient leading-none mb-1">UMESH</h3>
              <p className="font-serif italic text-[9px] md:text-[10px] text-slate-500 font-medium leading-tight">Son of Mr. & Mrs. Samanthuwa Wasam</p>
              <div className="absolute -right-2 top-0 opacity-10 hidden sm:block">
                <Plane className="w-8 h-8 text-passport-navy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 relative z-10">
        <div className="p-3 md:p-4 rounded-2xl bg-white/40 border border-white shadow-sm space-y-2 md:space-y-3 relative group overflow-hidden transition-all hover:bg-white/80">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-mono text-[7px] text-slate-400 uppercase font-black tracking-widest">Mission Class</p>
              <p className="font-sans text-base md:text-lg font-black text-passport-gold italic tracking-tighter shrink-0">ADVENTURE</p>
            </div>
            <div className="bg-passport-gold/10 p-1.5 rounded-lg shrink-0">
              <Globe className="w-3 md:w-4 h-3 md:h-4 text-passport-gold" />
            </div>
          </div>
          <div className="flex justify-between items-end border-t border-slate-100 pt-2">
            <div>
              <p className="font-mono text-[7px] text-slate-400 uppercase font-black tracking-widest">Event Date</p>
              <p className="font-sans text-[10px] md:text-xs font-black text-slate-700">13 AUG 2026</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[7px] text-slate-400 uppercase font-black tracking-widest">Day</p>
              <p className="font-sans text-[10px] md:text-xs font-black text-slate-700">THURSDAY</p>
            </div>
          </div>
        </div>

        <div className="p-3 md:p-4 rounded-2xl bg-passport-navy text-white shadow-xl space-y-2 md:space-y-3 border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-passport-gold/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-passport-gold/10 transition-colors" />
          <div className="flex justify-between items-start">
            <div>
              <p className="font-mono text-[7px] text-white/30 uppercase font-black tracking-widest">Authority</p>
              <p className="font-serif italic text-[10px] md:text-xs font-black text-passport-gold">THE ADVENTURE BEGINS</p>
            </div>
            <div className="bg-white/10 p-1.5 rounded-lg border border-white/5 shrink-0">
              <Compass className="w-3 md:w-4 h-3 md:h-4 text-passport-gold" />
            </div>
          </div>
          <div className="border-t border-white/5 pt-2">
            <p className="font-mono text-[7px] text-white/30 uppercase font-black tracking-widest">Reservation Status</p>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              <p className="font-sans text-[11px] md:text-sm font-black tracking-[0.2em] text-white">CONFIRMED</p>
            </div>
          </div>
        </div>
      </div>

      {/* Signature & Machine Readable Footer */}
      <div className="mt-auto space-y-3 relative z-10">
        <div className="flex justify-between items-end">
          <div className="w-32 h-10 border-b border-slate-200 flex items-center justify-center opacity-60">
            <p className="font-serif italic text-[12px] text-slate-400">Hiruni & Umesh</p>
          </div>
          <div className="opacity-30 scale-75 origin-right">
            <div className="border-[2px] border-red-600 rounded-lg p-1.5 flex flex-col items-center justify-center border-double rotate-[-12deg]">
              <p className="text-[6px] font-black text-red-600 uppercase">BOARDING</p>
              <p className="text-[10px] font-black text-red-600 uppercase">GRANTED</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-50/80 backdrop-blur-sm p-4 rounded-xl font-mono text-[10px] tracking-tight leading-none text-slate-400 border border-slate-200/50 shadow-inner group-hover:text-slate-600 transition-colors">
          TKT&lt;ADVENTURE&lt;&lt;HIRUNI&lt;&lt;UMESH&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
          TKT20260813&lt;LKA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
        </div>
        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-passport-gold' : 'bg-slate-200'}`} />
            ))}
          </div>
          <button
            onClick={onNext}
            className="w-10 h-10 bg-passport-navy text-white rounded-full flex items-center justify-center hover:bg-passport-gold transition-all duration-300 shadow-lg group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ItineraryPage: React.FC<PageProps> = ({ onNext, onPrev }) => {
  const events = [
    { time: '09:30 AM', title: 'Arrival of Guests', desc: 'From 9.30 A.M. Onwards', icon: <Wind className="w-4 h-4" /> },
    { time: '10:00 AM', title: 'Poruwa Ceremony', desc: 'Poruwa Ceremony at 10.00 A.M.', icon: <Heart className="w-4 h-4" /> },
    { time: '12:00 PM', title: 'Wedding Lunch', desc: 'Riverbank Chateau Hall', icon: <Globe className="w-4 h-4" /> },
    { time: '02:00 PM', title: 'Grand Send Off', desc: 'Wishing the Couple!', icon: <Plane className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full h-full bg-passport-paper paper-texture p-10 flex flex-col text-slate-900 relative">
      <div className="mb-10 relative z-10">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-passport-gold/10 rounded-2xl flex items-center justify-center">
            <Navigation className="w-6 h-6 text-passport-gold" />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-black text-passport-navy tracking-tight gold-gradient">Flight Itinerary</h2>
            <p className="font-mono text-[9px] text-slate-400 uppercase tracking-[0.4em] font-black">Expedition Schedule</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 md:space-y-6 relative z-10 overflow-y-auto pr-2 custom-scrollbar">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-4 md:gap-6 items-start group"
          >
            <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-xl border border-slate-100 flex items-center justify-center text-passport-navy group-hover:bg-passport-navy group-hover:text-white transition-all duration-500 group-hover:scale-110 z-10 shrink-0">
              <div className="scale-75 md:scale-100">{event.icon}</div>
            </div>
            <div className="flex-1 p-3 md:p-4 bg-white/50 backdrop-blur-sm rounded-xl md:rounded-2xl border border-white/50 shadow-sm group-hover:shadow-md transition-all duration-500 group-hover:bg-white/80">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1">
                <h3 className="font-serif text-sm md:text-lg font-black text-slate-800 tracking-tight leading-tight">{event.title}</h3>
                <span className="font-mono text-[8px] md:text-[10px] font-black text-passport-gold bg-passport-gold/10 px-2 md:px-3 py-0.5 md:py-1 rounded-full uppercase self-start sm:self-auto">{event.time}</span>
              </div>
              <p className="text-[10px] md:text-xs text-slate-500 font-medium italic">{event.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto flex justify-between items-center">
        <button onClick={onPrev} className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors">
          <ChevronLeft className="w-5 h-5 text-slate-400" />
        </button>
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-passport-gold' : 'bg-slate-200'}`} />
          ))}
        </div>
        <button onClick={onNext} className="w-10 h-10 bg-passport-navy text-white rounded-full flex items-center justify-center hover:bg-passport-gold transition-all shadow-lg">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Luxury Stamp */}
      <div className="absolute top-10 right-10 rotate-12 opacity-30 pointer-events-none">
        <div className="border-[3px] border-passport-gold rounded-full p-3 flex flex-col items-center justify-center w-28 h-28">
          <div className="border border-passport-gold rounded-full p-1 w-full h-full flex flex-col items-center justify-center">
            <p className="text-[8px] font-black text-passport-gold uppercase">Priority</p>
            <p className="text-sm font-black text-passport-gold">BOARDING</p>
            <p className="text-[8px] font-black text-passport-gold uppercase">13.08.26</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const VenuePage: React.FC<PageProps> = ({ onNext, onPrev }) => {
  return (
    <div className="w-full h-full bg-passport-paper paper-texture p-6 md:p-10 flex flex-col text-slate-900 relative">
      <div className="mb-4 md:mb-8 relative z-10">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-10 md:w-12 h-10 md:h-12 bg-passport-navy/10 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
            <MapPin className="w-5 md:w-6 h-5 md:h-6 text-passport-navy" />
          </div>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-black text-passport-navy tracking-tight gold-gradient">Destination</h2>
            <p className="font-mono text-[8px] md:text-[9px] text-slate-400 uppercase tracking-[0.4em] font-black">Final Coordinates</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 md:space-y-6 relative z-10 overflow-y-auto pr-2 custom-scrollbar">
        <div className="relative group">
          <div className="aspect-[16/10] bg-slate-200 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-[0_20px_40px_-5px_rgba(0,0,0,0.2)] relative border-[4px] md:border-[8px] border-white">
            <img
              src="https://images.squarespace-cdn.com/content/v1/673486fa93a5595a9db59659/47f953cc-a190-433e-b408-b0b287d18544/Screenshot+2024-11-18+at+7.18.34%E2%80%AFpm.png?format=1000w"
              alt="Venue"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-passport-navy/90 via-passport-navy/20 to-transparent flex items-end p-4 md:p-8">
              <div className="space-y-1 md:space-y-2">
                <p className="text-passport-gold text-lg md:text-2xl font-serif font-black tracking-tight drop-shadow-lg italic">Vinrich Lake Resort</p>
                <a
                  href="https://maps.app.goo.gl/krjuJw1PU6qgUEyf7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 text-[9px] md:text-[11px] font-bold flex items-center gap-2 hover:text-white transition-all transform hover:translate-x-1"
                >
                  <Navigation className="w-3 md:w-3.5 h-3 md:h-3.5 text-passport-gold" />
                  PILIYANDALA [RIVERBANK CHATEAU HALL)
                </a>
              </div>
            </div>
          </div>
          <a
            href="https://maps.app.goo.gl/krjuJw1PU6qgUEyf7"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 left-3 md:-top-4 md:-left-4 bg-passport-navy text-passport-gold px-4 md:px-6 py-2 md:py-2.5 rounded-xl md:rounded-2xl text-[10px] md:text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-2 md:gap-3 hover:bg-passport-gold hover:text-passport-navy transition-all z-20 border border-white/10"
          >
            <Compass className="w-3 md:w-4 h-3 md:h-4 animate-spin-slow" />
            Live Coordinates
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div className="p-4 md:p-6 bg-white/60 backdrop-blur-md rounded-2xl md:rounded-3xl border border-white shadow-sm space-y-2 md:space-y-3 group hover:bg-white/90 transition-all duration-500">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-passport-gold/10 rounded-lg md:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Info className="w-4 md:w-5 h-4 md:h-5 text-passport-gold" />
            </div>
            <div>
              <h4 className="font-black text-[9px] md:text-[10px] text-passport-navy uppercase tracking-widest mb-1">Travel Mission</h4>
              <p className="text-[10px] md:text-[11px] text-slate-500 leading-relaxed font-medium italic">
                Come and celebrate with us as we embark on our greatest adventure yet!
              </p>
            </div>
          </div>

          <div className="p-4 md:p-6 bg-white/60 backdrop-blur-md rounded-2xl md:rounded-3xl border border-white shadow-sm space-y-2 md:space-y-3 group hover:bg-white/90 transition-all duration-500">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-passport-navy/10 rounded-lg md:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Heart className="w-4 md:w-5 h-4 md:h-5 text-passport-navy" />
            </div>
            <div>
              <h4 className="font-black text-[9px] md:text-[10px] text-passport-navy uppercase tracking-widest mb-1">Attire Guide</h4>
              <p className="text-[10px] md:text-[11px] text-slate-500 leading-relaxed font-medium italic">
                Casual Chic. Comfortable footwear recommended for lakeside.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto flex justify-between items-center">
        <button onClick={onPrev} className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors">
          <ChevronLeft className="w-5 h-5 text-slate-400" />
        </button>
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 2 ? 'bg-passport-gold' : 'bg-slate-200'}`} />
          ))}
        </div>
        <button onClick={onNext} className="w-10 h-10 bg-passport-navy text-white rounded-full flex items-center justify-center hover:bg-passport-gold transition-all shadow-lg">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const BoardingPass: React.FC<PageProps> = ({ onPrev }) => {
  const [rsvp, setRsvp] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // --- CONFIGURATION ---
  // 1. Deploy the Google Apps Script provided in google_apps_script.js
  // 2. Paste your Web App URL here:
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyi2YxIVKErqKB5wrrPJ8RFZ2K2mJFrWXyFibpg5EgZaj571xMWYzsoqsu-1dkNaHjY/exec'; // REPLACE THIS

  const handleSubmit = async () => {
    if (!name || !rsvp) return;
    setIsSubmitting(true);
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          attendance: rsvp === 'yes' ? 'Attending' : 'Regret',
        }),
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      alert('Connectivity issue. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full h-full bg-white p-0 flex flex-col text-slate-900 relative overflow-hidden">
      {/* Premium Texture Overlay */}
      <div className="absolute inset-0 bg-[url('/pinstriped-suit.png')] opacity-[0.03] pointer-events-none" />

      {/* Perforated Edge Left */}
      <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-around py-4 z-20">
        {[...Array(18)].map((_, i) => (
          <div key={i} className="w-4 h-4 rounded-full bg-[#050505] -ml-2 shadow-inner" />
        ))}
      </div>

      {/* Header */}
      <div className="bg-[#0f172a] p-10 text-white flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-passport-gold/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center shadow-2xl">
            <Plane className="w-7 h-7 text-passport-gold -rotate-45" />
          </div>
          <div>
            <h2 className="font-mono text-3xl font-black tracking-tighter italic gold-gradient">BOARDING PASS</h2>
            <div className="flex gap-3 items-center mt-1">
              <p className="font-mono text-[7px] text-white/40 tracking-[0.5em] uppercase font-bold">Priority Class</p>
              <div className="w-1 h-1 rounded-full bg-passport-gold" />
              <p className="font-mono text-[7px] text-white/40 tracking-[0.5em] uppercase font-bold">First Class</p>
            </div>
          </div>
        </div>
        <div className="text-right relative z-10">
          <p className="font-mono text-[10px] text-white/40 uppercase font-black">Gate</p>
          <p className="font-mono text-3xl font-black text-passport-gold drop-shadow-lg">LOVE</p>
        </div>
      </div>

      <div className="flex-1 p-6 md:p-12 flex flex-col relative overflow-y-auto custom-scrollbar">
        {/* Modern Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none scale-100 md:scale-150">
          <Globe className="w-64 md:w-96 h-64 md:h-96" />
        </div>

        <div className="flex justify-between items-end mb-8 md:mb-12 border-b border-slate-100 pb-4 md:pb-8">
          <div className="flex-1">
            <p className="font-mono text-[7px] md:text-[8px] text-slate-400 uppercase font-black mb-1 md:mb-2 tracking-widest">Passenger Name</p>
            <input
              type="text"
              placeholder="YOUR NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitted || isSubmitting}
              className="w-full font-serif text-xl md:text-3xl font-black text-passport-navy leading-none bg-transparent border-b-2 border-dashed border-slate-100 focus:border-passport-gold outline-none placeholder:text-slate-100 uppercase transition-colors"
            />
          </div>
          <div className="text-right">
            <p className="font-mono text-[7px] md:text-[8px] text-slate-400 uppercase font-black mb-1 md:mb-2 tracking-widest">Ticket ID</p>
            <div className="bg-slate-50 px-2 md:px-4 py-0.5 md:py-1 rounded-full">
              <p className="font-mono text-sm md:text-xl font-black text-passport-gold">H&U-2026</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-8 mb-8 md:mb-12">
          <div className="space-y-1 md:space-y-2">
            <p className="font-mono text-[7px] md:text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none">Origin</p>
            <p className="font-serif text-2xl md:text-4xl font-black text-slate-800 leading-none">SGL</p>
            <p className="text-[7px] md:text-[10px] text-passport-gold font-bold uppercase tracking-tighter leading-none">Single</p>
          </div>
          <div className="flex flex-col items-center justify-center px-2">
            <div className="w-full h-[1px] bg-slate-200 relative mb-1 md:mb-2 text-center">
              <motion.div
                animate={{ 
                  left: ['0%', '100%'],
                  rotate: [90, 450]
                }}
                transition={{ 
                  left: { duration: 4, repeat: Infinity, ease: "linear" },
                  rotate: { duration: 4, repeat: Infinity, ease: "linear" }
                }}
                className="absolute top-1/2 -translate-y-1/2"
              >
                <div className="p-0.5 md:p-1 bg-white rounded-full shadow-sm">
                  <Plane className="w-3 md:w-4 h-3 md:h-4 text-passport-gold fill-current opacity-80" />
                </div>
              </motion.div>
            </div>
            <p className="font-mono text-[5px] md:text-[6px] text-slate-300 uppercase font-black leading-none">Non-Stop</p>
          </div>
          <div className="text-right space-y-1 md:space-y-2">
            <p className="font-mono text-[7px] md:text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none">Dest.</p>
            <p className="font-serif text-2xl md:text-4xl font-black text-slate-800 leading-none">MRD</p>
            <p className="text-[7px] md:text-[10px] text-passport-gold font-bold uppercase tracking-tighter leading-none">Married</p>
          </div>
        </div>

        <div className="space-y-6 md:space-y-10 relative z-10">
          <div className="flex flex-col items-center gap-1 md:gap-2">
            <p className="text-center font-serif italic text-slate-500 text-sm md:text-lg">Presence is the Gift</p>
            <p className="text-center font-mono text-[7px] md:text-[9px] text-slate-400 uppercase font-black tracking-widest">Confirm arrival by 13 AUG 2026</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-8 sm:px-4">
            <button
              onClick={() => !isSubmitted && setRsvp('yes')}
              disabled={isSubmitted || isSubmitting}
              className={`flex-1 py-4 md:py-8 rounded-2xl md:rounded-3xl border transition-all duration-700 flex flex-row sm:flex-col items-center justify-center gap-3 md:gap-4 group relative overflow-hidden ${rsvp === 'yes'
                  ? 'bg-passport-navy text-white border-passport-navy shadow-xl md:shadow-[0_20px_50px_rgba(15,23,42,0.3)]'
                  : 'border-slate-100 bg-slate-50/30'
                } ${isSubmitted ? 'opacity-50 cursor-default' : ''}`}
            >
              <div className={`w-10 md:w-14 h-10 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 shrink-0 ${rsvp === 'yes' ? 'bg-white shadow-2xl rotate-12' : 'bg-white shadow-sm'}`}>
                <Heart className={`w-5 md:w-7 h-5 md:h-7 ${rsvp === 'yes' ? 'fill-passport-gold text-passport-gold' : 'text-slate-300'}`} />
              </div>
              <span className="font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] leading-none">Accept</span>
            </button>
            <button
              onClick={() => !isSubmitted && setRsvp('no')}
              disabled={isSubmitted || isSubmitting}
              className={`flex-1 py-4 md:py-8 rounded-2xl md:rounded-3xl border transition-all duration-700 flex flex-row sm:flex-col items-center justify-center gap-3 md:gap-4 group relative overflow-hidden ${rsvp === 'no'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                  : 'border-slate-100 bg-slate-50/30'
                } ${isSubmitted ? 'opacity-50 cursor-default' : ''}`}
            >
              <div className={`w-10 md:w-14 h-10 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 shrink-0 ${rsvp === 'no' ? 'bg-red-600/10' : 'bg-white shadow-sm'}`}>
                <Plane className={`w-5 md:w-7 h-5 md:h-7 rotate-180 ${rsvp === 'no' ? 'text-red-500' : 'text-slate-300'}`} />
              </div>
              <span className="font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] leading-none">Regret</span>
            </button>
          </div>

          <AnimatePresence>
            {rsvp && !isSubmitted && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="space-y-4"
              >
                <button
                  onClick={handleSubmit}
                  disabled={!name || isSubmitting}
                  className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-500 ${
                    !name || isSubmitting
                      ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                      : 'bg-passport-gold text-slate-950 shadow-xl hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isSubmitting ? 'Verifying Passport...' : 'Confirm Registration'}
                </button>
              </motion.div>
            )}

            {isSubmitted && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-8 bg-passport-navy text-white rounded-3xl text-center shadow-2xl border border-white/10"
              >
                <div className="w-12 h-12 bg-passport-gold rounded-full flex items-center justify-center mx-auto mb-4 scale-animation">
                  <Heart className="w-6 h-6 text-slate-950 fill-current" />
                </div>
                <p className="text-[11px] font-black uppercase tracking-widest text-passport-gold mb-1">Boarding Confirmed</p>
                <p className="text-sm font-medium italic opacity-80">
                  {rsvp === 'yes'
                    ? "We are delighted to have you join this adventure! See you at the gate."
                    : "Confirmed. We will miss you, but we understand. Best wishes!"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-auto pt-16 flex flex-col items-center gap-6">
          <div className="w-full h-24 bg-[url('https://www.transparenttextures.com/patterns/barcode.png')] opacity-20 grayscale transition-all hover:opacity-40" />
          <div className="flex flex-col items-center gap-1">
            <p className="font-mono text-[9px] text-slate-300 tracking-[1.2em] uppercase font-bold">20260813HIRUNIUMESH</p>
            <p className="font-mono text-[6px] text-slate-200 uppercase tracking-widest">Validated by Eternal Travel Authority</p>
          </div>
        </div>
      </div>

      <button onClick={onPrev} className="absolute bottom-6 left-10 w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors z-30">
        <ChevronLeft className="w-5 h-5 text-slate-400" />
      </button>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <BioPage onNext={() => setCurrentPage(1)} />,
    <ItineraryPage onNext={() => setCurrentPage(2)} onPrev={() => setCurrentPage(0)} />,
    <VenuePage onNext={() => setCurrentPage(3)} onPrev={() => setCurrentPage(1)} />,
    <BoardingPass onPrev={() => setCurrentPage(2)} />,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-12 font-sans selection:bg-passport-gold selection:text-passport-navy perspective-2000 overflow-hidden bg-black">
      <div className="grain-overlay" />
      <AnimatedFlightPaths />
      <BackgroundMusic />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              rotateY: -120,
              x: '-100%',
              opacity: 0,
              scale: 1.1,
              transition: { duration: 1.2, ease: [0.4, 0, 0.2, 1] }
            }}
            className="z-50 fixed inset-0 w-full h-full bg-black"
          >
            <PassportCover onOpen={() => setIsOpen(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-[480px] h-[85vh] md:h-auto md:aspect-[3/4.6] relative z-40 px-2"
          >
            <div className="w-full h-full rounded-[2rem] md:rounded-[2.5rem] overflow-hidden passport-shadow border-[4px] md:border-[8px] border-passport-navy/30 bg-passport-paper">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ x: 40, opacity: 0, filter: 'blur(10px)' }}
                  animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ x: -40, opacity: 0, filter: 'blur(10px)' }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="w-full h-full"
                >
                  {pages[currentPage]}
                </motion.div>
              </AnimatePresence>

              {/* Central Rotating Compass (Middle Arrow) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.03]">
                <motion.div
                  animate={{ rotate: currentPage * 90 }}
                  transition={{ type: "spring", damping: 15, stiffness: 50 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <div className="animate-spin-slow">
                    <Compass className="w-64 h-64 md:w-96 md:h-96 text-passport-gold" />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Premium Glow Effect */}
            <div className="absolute -inset-10 bg-passport-gold/5 -z-10 rounded-[4rem] blur-[100px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Ambient Elements */}
      <div className="fixed inset-0 -z-20">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-passport-navy/20 to-transparent" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-passport-gold/5 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-accent-blue/5 rounded-full blur-[120px]"
        />
      </div>
    </div>
  );
}
