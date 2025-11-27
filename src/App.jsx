import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  Menu, X, Calendar, User, Zap, ArrowRight, 
  Instagram, Twitter, MapPin, Clock, Check, 
  Dumbbell, Activity, ShoppingBag, Lock, Flame, Plus, Minus
} from 'lucide-react';

/**
 * HYPELAB - High-Fidelity Gym Experience
 * Tech: React, Tailwind, Framer Motion
 * Theme: Dark Mode, Neon, Gen-Z, High Energy
 */

// --- MOCK DATA (Indian Context) ---

const CLASSES = [
  { id: 1, title: "Neon HIIT", time: "06:00 AM", trainer: "Kabir", level: "Hard", type: "Cardio", spots: 4 },
  { id: 2, title: "Power Yoga", time: "08:00 AM", trainer: "Ananya", level: "All", type: "Flexibility", spots: 12 },
  { id: 3, title: "Iron Pump", time: "05:00 PM", trainer: "Arjun", level: "Intense", type: "Strength", spots: 0 },
  { id: 4, title: "Box & Burn", time: "06:30 PM", trainer: "Kabir", level: "Medium", type: "Cardio", spots: 8 },
];

const TRAINERS = [
  { id: 1, name: "Kabir", role: "HIIT Specialist", slogan: "Rukna mana hai.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&q=80" },
  { id: 2, name: "Ananya", role: "Flow Master", slogan: "Shanti aur Shakti.", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80" },
  { id: 3, name: "Arjun", role: "Strength Coach", slogan: "Lohe jaisa dum.", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=500&q=80" },
];

const PRICING = [
  { title: "Day Pass", price: "499", period: "/day", features: ["Gym Access", "Locker Room", "No Commitment"], accent: "border-gray-700" },
  { title: "The Grind", price: "2,999", period: "/mo", features: ["24/7 Access", "All Classes", "Sauna Access", "1 Guest Pass/mo"], accent: "border-[#00FFA3] shadow-[0_0_30px_rgba(0,255,163,0.2)]", popular: true },
  { title: "VIP/God Mode", price: "5,999", period: "/mo", features: ["Everything in Grind", "Personal Training x2", "Free Smoothies", "Private Locker", "Merch Drop"], accent: "border-[#FF4D8B]" },
];

const TESTIMONIALS = [
  { id: 1, name: "Rohan Mehta", role: "Member since 2023", quote: "The energy here is unmatched. I've dropped 10kgs and gained a family.", rating: 5 },
  { id: 2, name: "Priya Singh", role: "Yoga Enthusiast", quote: "Finally a gym in Bangalore that gets the vibe right. No creeping, just sweating.", rating: 5 },
  { id: 3, name: "Vikram Reddy", role: "Athlete", quote: "Equipment is top notch. The recovery zone is a game changer after leg day.", rating: 5 },
];

const FAQS = [
  { q: "Can I freeze my membership?", a: "Absolutely. You can freeze your membership for up to 3 months if you're traveling or injured. Just ping us on the app." },
  { q: "Do you offer trial classes?", a: "Yes! The first class is on us. Come vibe with the tribe before you commit." },
  { q: "Is personal training included?", a: "The VIP/God Mode plan includes 2 sessions/month. Otherwise, you can book PT sessions separately with your favorite coach." },
  { q: "What are your operating hours?", a: "We are open 24/7. Yes, even at 3 AM on a Tuesday. Access relies on biometric entry." },
];

// --- ANIMATION COMPONENTS ---

const Marquee = ({ text, direction = 1, speed = 15 }) => {
  return (
    <div className="relative flex overflow-hidden bg-[#00FFA3] text-black py-3 z-20">
      <motion.div 
        className="flex whitespace-nowrap font-black italic text-xl uppercase tracking-widest"
        animate={{ x: direction === 1 ? [0, -1000] : [-1000, 0] }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4 flex items-center gap-4">
            {text} <Flame size={20} fill="black" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const HoverCard = ({ children, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileHover={{ scale: 1.02 }}
      className={`relative transition-all duration-200 ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- SECTIONS ---

const Navbar = ({ activePage, setPage, openModal }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 bg-[#00FFA3] origin-left z-[60]" />
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0B0F14]/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div 
            className="font-display text-2xl md:text-3xl font-black tracking-tighter cursor-pointer italic flex items-center gap-1"
            onClick={() => setPage('home')}
          >
            <span className="text-white">HYPE</span>
            <span className="text-[#00FFA3]">LAB</span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {['Home', 'Classes', 'Trainers', 'Pricing'].map(item => (
              <button 
                key={item}
                onClick={() => setPage(item.toLowerCase())}
                className={`font-medium text-sm tracking-wide uppercase hover:text-[#00FFA3] transition-colors relative group ${activePage === item.toLowerCase() ? 'text-[#00FFA3]' : 'text-gray-400'}`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00FFA3] transition-all group-hover:w-full" />
              </button>
            ))}
            <motion.button 
              whileHover={{ scale: 1.05, skewX: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={openModal}
              className="bg-white text-black px-6 py-2 font-bold uppercase tracking-wider hover:bg-[#00FFA3] transition-colors skew-x-[-10deg]"
            >
              <span className="skew-x-[10deg] block">Join Now</span>
            </motion.button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#121416] border-b border-white/10 md:hidden overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {['Home', 'Classes', 'Trainers', 'Pricing'].map(item => (
                  <button 
                    key={item}
                    onClick={() => { setPage(item.toLowerCase()); setMobileOpen(false); }}
                    className="text-left text-xl font-bold text-white uppercase"
                  >
                    {item}
                  </button>
                ))}
                <button onClick={() => { openModal(); setMobileOpen(false); }} className="bg-[#00FFA3] text-black w-full py-4 font-black uppercase mt-4">
                  Start Free Trial
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Hero = ({ openModal }) => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const yBg = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/30 via-[#0B0F14]/60 to-[#0B0F14] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80" 
          alt="Gym Atmosphere" 
          className="w-full h-full object-cover opacity-60"
        />
      </motion.div>

      <motion.div 
        style={{ y: yText, opacity }}
        className="relative z-20 text-center px-4 max-w-6xl mx-auto"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
        >
          <motion.h2 variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }} className="text-[#00FFA3] font-bold tracking-[0.2em] uppercase mb-6 text-sm md:text-lg flex items-center justify-center gap-2">
            <Zap size={16} /> Welcome to the future of fitness <Zap size={16} />
          </motion.h2>
          
          <div className="overflow-hidden">
            <motion.h1 
              variants={{ hidden: { y: 100 }, visible: { y: 0 } }} 
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-7xl md:text-9xl font-black text-white italic leading-[0.9] mb-2"
            >
              REDEFINE
            </motion.h1>
          </div>
          
          <div className="overflow-hidden">
            <motion.h1 
              variants={{ hidden: { y: 100 }, visible: { y: 0 } }} 
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00FFA3] to-[#00D4FF] italic leading-[0.9] mb-8"
            >
              YOUR LIMITS
            </motion.h1>
          </div>

          <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
            High-voltage training. Immersive studios. Community that hits different. 
            Join the movement taking over the city.
          </motion.p>
          
          <motion.div variants={{ hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1 } }} className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <motion.button 
              onClick={openModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-wider overflow-hidden skew-x-[-10deg]"
            >
              <span className="relative z-10 skew-x-[10deg] block">Start Free Trial</span>
              <div className="absolute inset-0 bg-[#00FFA3] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </motion.button>
            
            <motion.button 
              whileHover={{ x: 10 }}
              className="px-8 py-4 text-white font-bold uppercase tracking-wider flex items-center gap-2 group"
            >
              <span className="border-b border-transparent group-hover:border-[#00FFA3] transition-all">View Schedule</span>
              <ArrowRight className="group-hover:text-[#00FFA3] transition-colors" />
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white/50 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div className="border border-white/20 rounded-full p-2">
          <ArrowRight className="rotate-90 w-6 h-6" />
        </div>
      </motion.div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Clock size={32} />, title: "24/7 Access", desc: "Train on your time. Biometric entry means we never close." },
    { icon: <Dumbbell size={32} />, title: "Elite Gear", desc: "Hammer Strength, Eleiko, and rogue racks. No waiting for weights." },
    { icon: <Zap size={32} />, title: "Recovery Zone", desc: "Cryotherapy, sauna, and massage guns available for all members." },
    { icon: <ShoppingBag size={32} />, title: "Fuel Bar", desc: "Pre-workout shots and post-workout protein shakes made fresh." },
  ];

  return (
    <section className="py-24 bg-[#0B0F14] relative z-10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
            <h3 className="text-[#FF4D8B] font-bold uppercase tracking-widest mb-2">Why Hypelab?</h3>
            <h2 className="font-display text-5xl md:text-6xl text-white font-black italic">THE LAB</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#1E2328]/30 backdrop-blur-sm p-8 border border-white/5 hover:border-[#00FFA3] transition-colors group hover:bg-[#1E2328]"
            >
              <div className="text-[#00FFA3] mb-6 group-hover:scale-110 transition-transform origin-left bg-white/5 w-16 h-16 flex items-center justify-center rounded-full">{f.icon}</div>
              <h3 className="text-xl font-bold text-white uppercase italic mb-3 group-hover:text-[#00FFA3] transition-colors">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const [filter, setFilter] = useState('All');
  
  return (
    <section id="classes" className="py-24 bg-[#0B0F14] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00D4FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <h3 className="text-[#FF4D8B] font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><Activity size={16}/> Don't just sweat</h3>
            <h2 className="font-display text-5xl md:text-6xl text-white font-black italic">DAILY GRIND</h2>
          </motion.div>
          
          <div className="flex gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 no-scrollbar">
            {['All', 'Cardio', 'Strength', 'Flexibility'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full border text-sm font-bold uppercase transition-all whitespace-nowrap ${filter === cat ? 'bg-[#00FFA3] text-black border-[#00FFA3]' : 'border-white/20 text-white hover:border-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode='wait'>
            {CLASSES.filter(c => filter === 'All' || c.type === filter).map((cls, idx) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
              >
                <HoverCard className="h-full bg-[#1E2328] border-l-4 border-[#00D4FF] p-6 group cursor-pointer hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]">
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-[#00D4FF]/10 text-[#00D4FF] px-3 py-1 text-xs font-bold uppercase rounded tracking-wider">{cls.type}</span>
                    <span className={`text-xs font-bold uppercase flex items-center gap-1 ${cls.spots === 0 ? 'text-red-500' : 'text-gray-400'}`}>
                      {cls.spots === 0 ? <Lock size={12}/> : <div className="w-2 h-2 bg-[#00FFA3] rounded-full animate-pulse" />}
                      {cls.spots === 0 ? 'Full' : `${cls.spots} Spots`}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white italic mb-2 group-hover:text-[#00FFA3] transition-colors">{cls.title}</h3>
                  <div className="space-y-2 mb-8">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Clock size={14} className="text-[#FF4D8B]" /> {cls.time}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <User size={14} className="text-[#FF4D8B]" /> {cls.trainer}
                    </div>
                  </div>
                  <button className="w-full py-3 border border-white/10 text-white font-bold uppercase group-hover:bg-[#00FFA3] group-hover:text-black group-hover:border-[#00FFA3] transition-all">
                    Book Now
                  </button>
                </HoverCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-[#121416] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl md:text-7xl text-white font-black italic mb-16 text-center"
        >
          THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D8B] to-[#FF8F4D]">SQUAD</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group relative h-[600px] w-full overflow-hidden cursor-pointer border-b-4 border-transparent hover:border-[#00FFA3] transition-all"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={trainer.img} 
                alt={trainer.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 z-20" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 z-30">
                <div className="overflow-hidden">
                  <motion.h3 className="text-5xl font-black text-white italic translate-y-0 transition-transform group-hover:-translate-y-2">{trainer.name}</motion.h3>
                </div>
                <p className="text-[#00FFA3] font-bold uppercase tracking-wider mb-4">{trainer.role}</p>
                <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300">
                  <p className="text-white text-lg font-light italic border-l-2 border-[#FF4D8B] pl-4">"{trainer.slogan}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#121416] relative overflow-hidden border-t border-white/5">
       {/* Abstract background shapes */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-[#FF4D8B] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#00FFA3] rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
       </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-[#00FFA3] font-bold uppercase tracking-widest mb-2">Community</h3>
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-display text-5xl font-black italic text-white"
          >
            REAL TALK. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFA3] to-[#00D4FF]">REAL RESULTS.</span>
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#0B0F14] p-8 border border-white/10 relative group hover:border-[#FF4D8B] transition-colors"
            >
              <div className="flex text-[#FF4D8B] mb-4 gap-1">
                {[...Array(t.rating)].map((_, i) => <Flame key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-xl text-white font-light italic mb-6 leading-normal">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                </div>
                <div>
                    <p className="font-bold text-[#00FFA3] uppercase tracking-wider text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500 uppercase">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingCard = ({ plan, idx }) => {
  return (
    <HoverCard className={`h-full bg-[#1E2328] p-8 border ${plan.accent} relative flex flex-col group overflow-hidden`}>
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#00FFA3] text-black text-xs font-bold px-4 py-1 uppercase skew-x-[-10deg] shadow-[0_0_20px_#00FFA3]">
          Most Popular
        </div>
      )}
      
      {/* Spotlight effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <h3 className="text-xl font-bold uppercase text-gray-300 mb-4">{plan.title}</h3>
      <div className="mb-8 relative">
        <span className="text-5xl font-black text-white italic tracking-tight">₹{plan.price}</span>
        <span className="text-gray-500 font-medium ml-2">{plan.period}</span>
      </div>
      
      <ul className="space-y-4 mb-8 flex-1">
        {plan.features.map((feat, i) => (
          <li key={i} className="flex items-center gap-3 text-sm text-gray-300 group-hover:text-white transition-colors">
            <Check size={18} className={`text-${plan.popular ? '[#00FFA3]' : 'gray-500'} group-hover:scale-110 transition-transform`} /> 
            {feat}
          </li>
        ))}
      </ul>
      
      <button className={`w-full py-4 font-black uppercase tracking-widest transition-all ${plan.popular ? 'bg-[#00FFA3] text-black hover:bg-[#00D4FF]' : 'bg-white/10 text-white hover:bg-white hover:text-black'}`}>
        Select Plan
      </button>
    </HoverCard>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="font-display text-4xl font-black italic text-center mb-12 text-white">FAQ</h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-white/10 bg-[#1E2328] overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-bold text-white uppercase tracking-wide">{faq.q}</span>
                <span className={`text-[#00FFA3] transform transition-transform duration-300 ${openIndex === i ? 'rotate-45' : 'rotate-0'}`}>
                  <Plus size={24} />
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InquiryModal = ({ isOpen, onClose }) => {
  const [formState, setFormState] = useState({ name: '', email: '', goal: 'strength' });
  const [status, setStatus] = useState('idle'); 

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/90 backdrop-blur-md" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, rotateX: 10 }} 
        animate={{ scale: 1, opacity: 1, rotateX: 0 }} 
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-[#1E2328] w-full max-w-md border border-[#00FFA3]/30 p-8 shadow-[0_0_100px_rgba(0,255,163,0.2)]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white hover:rotate-90 transition-transform">
          <X />
        </button>

        {status === 'success' ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-10">
            <div className="w-20 h-20 bg-[#00FFA3] rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_#00FFA3]">
              <Check className="text-black w-10 h-10" />
            </div>
            <h3 className="text-3xl font-black text-white italic mb-2">YOU'RE IN!</h3>
            <p className="text-gray-400">Check your texts. We just sent your pass.</p>
            <button onClick={onClose} className="mt-8 text-[#00FFA3] font-bold hover:underline uppercase tracking-wider">Close</button>
          </motion.div>
        ) : (
          <>
            <h2 className="text-4xl font-black text-white italic mb-2">CLAIM PASS</h2>
            <p className="text-gray-400 mb-8 text-sm border-l-2 border-[#FF4D8B] pl-3">Join the 30-day challenge. No cap, results guaranteed.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="group">
                <label className="block text-[10px] font-bold uppercase text-[#00FFA3] mb-1 tracking-widest">Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-[#0B0F14] border-b-2 border-white/10 p-3 text-white focus:border-[#00FFA3] outline-none transition-colors placeholder-gray-700 font-medium"
                  placeholder="Aditi Sharma"
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#00FFA3] mb-1 tracking-widest">Email</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-[#0B0F14] border-b-2 border-white/10 p-3 text-white focus:border-[#00FFA3] outline-none transition-colors placeholder-gray-700 font-medium"
                  placeholder="aditi@example.com"
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#00FFA3] mb-1 tracking-widest">Goal</label>
                <select 
                  className="w-full bg-[#0B0F14] border-b-2 border-white/10 p-3 text-white focus:border-[#00FFA3] outline-none font-medium"
                  value={formState.goal}
                  onChange={e => setFormState({...formState, goal: e.target.value})}
                >
                  <option value="strength">Get Stronger</option>
                  <option value="cardio">Lose Weight</option>
                  <option value="mental">Mental Clarity</option>
                </select>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full bg-gradient-to-r from-[#00FFA3] to-[#00D4FF] text-black font-black uppercase py-4 shadow-[0_0_20px_rgba(0,255,163,0.4)] hover:shadow-[0_0_40px_rgba(0,255,163,0.6)] transition-shadow mt-4"
              >
                {status === 'submitting' ? 'Processing...' : 'Get Free Pass'}
              </motion.button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

// --- MAIN LAYOUT ---

export default function HypelabApp() {
  const [page, setPage] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0,0);
  }, [page]);

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white font-sans selection:bg-[#FF4D8B] selection:text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Poppins:ital,wght@0,700;0,900;1,900&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <Navbar activePage={page} setPage={setPage} openModal={() => setModalOpen(true)} />
      
      <main>
        {page === 'home' && (
          <>
            <Hero openModal={() => setModalOpen(true)} />
            
            <Marquee text="TRAIN LIKE A BEAST • NO EXCUSES •" direction={-1} />
            
            <Features />

            <Classes />
            
            <Marquee text="CONSISTENCY IS KEY • SWEAT NOW SHINE LATER •" direction={1} />
            
            <Trainers />

            <Testimonials />
            
            <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto relative">
               {/* Decorative Elements */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-[#FF4D8B]/5 to-transparent pointer-events-none blur-3xl" />

               <motion.h2 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="font-display text-5xl md:text-7xl font-black italic text-center mb-16"
                >
                  INVEST IN <span className="text-[#00FFA3]">YOURSELF</span>
               </motion.h2>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                 {PRICING.map((plan, i) => (
                   <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.2 }}
                      viewport={{ once: true }}
                   >
                     <PricingCard plan={plan} idx={i} />
                   </motion.div>
                 ))}
               </div>
            </section>

            <FAQ />
          </>
        )}

        {page !== 'home' && (
           <div className="h-screen flex items-center justify-center">
             <div className="text-center">
               <h1 className="text-4xl font-black italic text-white mb-4">PAGE: {page.toUpperCase()}</h1>
               <button onClick={() => setPage('home')} className="text-[#00FFA3] hover:underline">Back to Home</button>
             </div>
           </div>
        )}
      </main>

      <footer className="bg-[#050709] py-12 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h2 className="font-display font-black italic text-3xl mb-4 tracking-tighter text-white">HYPELAB<span className="text-[#00FFA3]">.</span></h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Bengaluru's premier fitness destination. <br/>
              Designed for the obsessed. <br/>
              Est. 2025.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-6 text-xs tracking-widest text-[#00FFA3]">Studio</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Press</li>
              <li className="hover:text-white cursor-pointer transition-colors">Admin Login</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-6 text-xs tracking-widest text-[#00FFA3]">Contact</h4>
            <p className="text-gray-400 text-sm mb-2 flex items-center gap-2"><MapPin size={14}/> 12th Main, Indiranagar, BLR</p>
            <p className="text-gray-400 text-sm flex items-center gap-2"><Zap size={14}/> namaste@hypelab.in</p>
          </div>
          <div>
             <h4 className="font-bold uppercase mb-6 text-xs tracking-widest text-[#00FFA3]">Social</h4>
             <div className="flex gap-4 text-gray-400">
               <div className="p-2 bg-white/5 rounded-full hover:bg-[#FF4D8B] hover:text-white transition-all cursor-pointer">
                 <Instagram size={20} />
               </div>
               <div className="p-2 bg-white/5 rounded-full hover:bg-[#00D4FF] hover:text-white transition-all cursor-pointer">
                 <Twitter size={20} />
               </div>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-xs text-gray-600 flex justify-between">
          <span>© 2025 Hypelab Fitness Inc.</span>
          <span>Made with ⚡ in India</span>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.div 
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-[#FF4D8B] text-white p-5 rounded-full shadow-[0_0_30px_rgba(255,77,139,0.6)] hover:scale-110 hover:rotate-12 transition-transform"
        >
          <Calendar size={24} />
        </button>
      </motion.div>

      <AnimatePresence>
        {modalOpen && <InquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}