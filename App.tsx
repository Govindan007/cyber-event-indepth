
import React from 'react';
import { Calendar, Clock, MapPin, Phone, ArrowLeft, ArrowRight, ShieldCheck, User, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import EventCard from './components/EventCard';
import { EVENT_DETAILS } from './services/mockData';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative font-display text-white selection:bg-neon-cyan selection:text-cyber-black overflow-hidden">
      <ThreeBackground />

      {/* Decorative Blur Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none opacity-50" />

      <main className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header/Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-sm text-gray-400 mb-8 hover:text-white cursor-pointer w-fit group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Events</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Poster & Pricing */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            {/* Poster Card */}
            <div className="relative group w-full aspect-[4/5] rounded-3xl overflow-hidden glass-panel border border-primary/20 neon-glow">
              <img 
                src={EVENT_DETAILS.poster} 
                alt={EVENT_DETAILS.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/90 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 flex gap-2">
                <span className="px-3 py-1.5 rounded-md text-[10px] font-black bg-neon-cyan text-cyber-black uppercase tracking-tighter">Live Access</span>
                <span className="px-3 py-1.5 rounded-md text-[10px] font-black border border-white/20 bg-cyber-black/60 backdrop-blur-md text-white uppercase tracking-tighter">VR Ready</span>
              </div>
            </div>

            {/* Price & Checkout */}
            <div className="glass-panel p-6 rounded-2xl border border-primary/30 flex flex-col items-center gap-6 bg-cyber-black/40 backdrop-blur-2xl">
              <div className="w-full flex justify-between items-center px-2">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block mb-1">Pass Access Tier</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">INR {EVENT_DETAILS.amount}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-primary/40">
                  <ShieldCheck size={28} />
                </div>
              </div>

              <button className="w-full group relative overflow-hidden rounded-xl bg-neon-cyan px-8 py-5 transition-all hover:scale-[1.02] active:scale-95 focus:outline-none">
                <div className="absolute inset-0 w-full h-full bg-white/30 translate-x-[-100%] skew-x-[-20deg] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                <div className="relative flex items-center justify-center gap-3 text-cyber-black font-black text-xl uppercase tracking-wider">
                  <span>Authorize Secure Entry</span>
                  <ArrowRight size={22} className="stroke-[3]" />
                </div>
              </button>
              
              <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest leading-relaxed">
                *Network-verified transaction. Valid for singular identity tether.
              </p>
            </div>

            {/* Coordinator Card */}
            <div className="glass-panel rounded-2xl p-6 border border-white/5 flex items-center gap-5 hover:border-primary/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <User size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight">{EVENT_DETAILS.coordinator.name}</span>
                <span className="text-primary text-[10px] font-black uppercase tracking-widest opacity-80">Coordinator</span>
                <span className="text-gray-400 text-xs font-mono mt-0.5 tracking-wider">{EVENT_DETAILS.coordinator.phone}</span>
              </div>
              <a 
                href={`tel:${EVENT_DETAILS.coordinator.phone}`}
                className="ml-auto w-12 h-12 rounded-xl bg-primary/5 hover:bg-primary text-primary hover:text-cyber-black flex items-center justify-center transition-all border border-primary/20"
              >
                <Phone size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-block px-3 py-1 rounded-full border border-primary/50 text-primary text-[10px] font-black uppercase tracking-widest bg-primary/10"
                >
                  {EVENT_DETAILS.category}
                </motion.span>
                <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-600">
                  {EVENT_DETAILS.title.split(' ').slice(0, -1).join(' ')} <span className="text-primary text-glow">{EVENT_DETAILS.title.split(' ').pop()}</span>
                </h1>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <EventCard 
                icon={<Calendar size={20} />} 
                label="Simulation Date" 
                value={EVENT_DETAILS.date} 
              />
              <EventCard 
                icon={<Clock size={20} />} 
                label="Timeline Cycle" 
                value={EVENT_DETAILS.time} 
              />
              <EventCard 
                icon={<MapPin size={20} />} 
                label="Coordinate Venue" 
                value={EVENT_DETAILS.venue} 
                fullWidth
              />
            </div>

            {/* Event Description */}
            <div className="glass-panel rounded-2xl p-8 md:p-10 relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 p-8 opacity-5 text-primary rotate-12 transition-transform group-hover:scale-125 duration-700">
                <Info size={120} />
              </div>

              <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#0dccf2]" />
                Event Directive
              </h3>

              <div className="space-y-6 text-gray-300 leading-relaxed font-body text-lg">
                {EVENT_DETAILS.description.map((para, idx) => (
                  <motion.p 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + (idx * 0.1) }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Decorative Tech Accents */}
              <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap gap-6 opacity-30">
                <div className="flex flex-col">
                  <span className="text-[8px] uppercase tracking-widest font-bold mb-1">Security Hash</span>
                  <span className="text-[10px] font-mono">X72-QW-9901-DELTA</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] uppercase tracking-widest font-bold mb-1">Latency</span>
                  <span className="text-[10px] font-mono">0.02ms (Direct Link)</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] uppercase tracking-widest font-bold mb-1">Protocol</span>
                  <span className="text-[10px] font-mono">TCP/CYBER-SYNC</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="relative z-10 border-t border-white/5 mt-12 py-12 px-8 text-center">
         <div className="flex items-center justify-center gap-8 opacity-20 grayscale">
            <span className="text-xs font-black tracking-widest">AETHER-CORP</span>
            <span className="text-xs font-black tracking-widest">NEO-GENESIS</span>
            <span className="text-xs font-black tracking-widest">CYBER-FLOW</span>
         </div>
      </footer>
    </div>
  );
};

export default App;
