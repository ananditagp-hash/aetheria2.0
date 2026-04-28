import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context';
import { ARIACharacter } from './ARIA';
import { LifeWheel } from './LifeWheel';
import { LIFE_AREAS, LifeAreaId, THEMES } from '../constants';
import { getARIAFeedbackStream } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Bell, Calendar, User, LayoutGrid, ChevronRight, Share2, Info, Zap, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const Dashboard = () => {
  const { scores, theme, setTheme } = useAppContext();
  const [ariaLog, setAriaLog] = useState("");
  const [selectedArea, setSelectedArea] = useState<LifeAreaId | null>(null);
  const [isAriaReflecting, setIsAriaReflecting] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'admin' | 'profile'>('home');

  useEffect(() => {
    let active = true;
    const fetchFeedback = async () => {
      setIsAriaReflecting(true);
      setAriaLog("");
      const stream = getARIAFeedbackStream({ scores });
      for await (const chunk of stream) {
        if (!active) break;
        setAriaLog(prev => prev + chunk);
      }
      setIsAriaReflecting(false);
    };
    fetchFeedback();
    return () => { active = false; };
  }, [scores]);

  const lifeScore = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 1.2);
  const activeArea = selectedArea ? LIFE_AREAS.find(a => a.id === selectedArea) : null;

  const { setScore } = useAppContext();

  // Determine ARIA mood based on scores
  const minScore = Math.min(...Object.values(scores));
  const avgScore = lifeScore / 10;
  let ariaMood: 'calm' | 'alert' | 'heavy' | 'celebratory' | 'growth' = 'calm';
  if (minScore < 3) ariaMood = 'alert';
  if (avgScore < 4) ariaMood = 'heavy';
  if (avgScore > 7) ariaMood = 'celebratory';
  if (isAriaReflecting) ariaMood = 'growth';

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const renderHome = () => (
    <>
      {/* Left Column: ARIA & Brief */}
      <div className="lg:col-span-4 flex flex-col gap-8">
          <motion.section variants={itemVariants} className="p-8 rounded-[32px] bg-white/5 border border-white/10 flex flex-col items-center text-center relative overflow-hidden backdrop-blur-sm group hover:border-white/20 transition-colors" id="aria-brief">
              <ARIACharacter mood={ariaMood} size="md" className="mb-6" />
              <h2 className="text-2xl font-light mb-4">Hello again.</h2>
              <div className="text-white/80 leading-relaxed font-light text-lg min-h-[4rem]">
                  {ariaLog ? `"${ariaLog}"` : "..."}
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/5 w-full space-y-4">
                  <div className="flex items-center justify-between text-sm">
                      <span className="text-white/40">Daily Momentum</span>
                      <span className={cn("text-blue-400", isAriaReflecting && "animate-pulse")}>
                          {isAriaReflecting ? "Updating..." : "Sustained"}
                      </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500" 
                          initial={{ width: 0 }} 
                          animate={{ width: isAriaReflecting ? '85%' : '65%' }} 
                          transition={{ duration: 2 }}
                      />
                  </div>
              </div>
          </motion.section>

          {/* Pillars Overview */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4" id="pillars-grid">
              {['Body', 'Money', 'Time', 'World'].map((pillar, i) => (
                  <div key={pillar} className="p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/[0.07] transition-all cursor-pointer group active:scale-95">
                      <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] uppercase tracking-widest text-white/30">{pillar} Pillar</span>
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      </div>
                      <div className="text-xl font-mono mb-1 group-hover:text-blue-400 transition-colors">
                          {pillar === 'Body' ? '92%' : pillar === 'Money' ? '+4.2%' : pillar === 'Time' ? '6.5h' : 'Stable'}
                      </div>
                      <div className="text-[10px] text-white/20">Optimal State</div>
                  </div>
              ))}
          </motion.div>
      </div>

      {/* Center: Life Wheel */}
      <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col items-center justify-center min-h-[500px]">
            <div className="relative group perspective-1000">
              <motion.div
                animate={{ rotateZ: [0, 1, 0, -1, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              >
                <LifeWheel scores={scores} onAreaClick={(id) => setSelectedArea(id)} size={450} />
              </motion.div>
              
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-white/60 border border-white/10">
                    Live Wheel
                </div>
              </div>

              <AnimatePresence>
              {activeArea && (
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 20 }}
                      className="absolute inset-0 z-20 flex items-center justify-center p-8 pointer-events-none"
                  >
                        <div className="w-full max-w-[280px] p-8 rounded-[40px] bg-slate-900/80 backdrop-blur-2xl border border-white/20 shadow-[0_32px_64px_rgba(0,0,0,0.5)] space-y-6 pointer-events-auto">
                          <div className="flex items-center gap-4">
                              <div className="p-3 rounded-2xl" style={{ backgroundColor: `${activeArea.color}33` }}>
                                  <activeArea.icon size={22} style={{ color: activeArea.color }} />
                              </div>
                              <div>
                                <h3 className="text-lg font-medium">{activeArea.label}</h3>
                                <span className="text-[10px] uppercase tracking-widest text-white/40">{activeArea.category} Layer</span>
                              </div>
                          </div>
                          <div className="text-sm text-white/70 leading-relaxed font-light">
                              {activeArea.description}
                          </div>
                          <div className="flex items-center justify-between pt-2">
                              <div className="space-y-3 w-full">
                                  <div className="flex items-center justify-between">
                                      <span className="text-3xl font-mono">{scores[activeArea.id]}<span className="text-sm text-white/20 ml-1">/10</span></span>
                                      <button 
                                          className="text-xs bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-all font-medium" 
                                          onClick={() => setSelectedArea(null)}
                                      >
                                          Done
                                      </button>
                                  </div>
                                  <input 
                                      type="range" 
                                      min="0" 
                                      max="10" 
                                      value={scores[activeArea.id]} 
                                      onChange={(e) => setScore(activeArea.id, parseInt(e.target.value))}
                                      className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
                                  />
                                  <div className="flex justify-between text-[10px] text-white/20 uppercase tracking-tighter">
                                      <span>Needs focus</span>
                                      <span>Optimal</span>
                                  </div>
                              </div>
                          </div>
                        </div>
                  </motion.div>
              )}
              </AnimatePresence>
            </div>
      </motion.div>

      {/* Right Column: Insights & Actions */}
      <div className="lg:col-span-3 flex flex-col gap-6">
          <motion.h3 variants={itemVariants} className="text-[10px] uppercase tracking-widest text-white/40 px-2 flex items-center justify-between mb-2">
              Priority Micro-Actions
              <LayoutGrid size={14} />
          </motion.h3>
          
          <div className="space-y-4">
              {[
                  { title: "20m Morning Walk", sub: "Boost Health Pillar", icon: Zap, color: "text-amber-400" },
                  { title: "Read 15m of 'Deep Work'", sub: "Feed Mind Area", icon: BookOpen, color: "text-blue-400" },
                  { title: "Call a Close Friend", sub: "Relationships Need Energy", icon: User, color: "text-pink-400" }
              ].map((action, i) => (
                  <motion.div 
                      key={i}
                      variants={itemVariants}
                      className="group p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-pointer flex items-center gap-5 active:scale-[0.98]"
                      whileHover={{ x: 5 }}
                  >
                      <div className="p-2.5 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                          <action.icon size={20} className={cn("text-white/40 transition-colors", action.color)} />
                      </div>
                      <div className="flex-1">
                          <div className="text-sm font-medium">{action.title}</div>
                          <div className="text-[10px] text-white/30 uppercase tracking-tighter mt-0.5">{action.sub}</div>
                      </div>
                      <ChevronRight size={14} className="text-white/10 group-hover:text-white/40 transition-all group-hover:translate-x-1" />
                  </motion.div>
              ))}
          </div>

          <motion.div 
            variants={itemVariants}
            className="mt-8 p-7 rounded-[32px] bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border border-white/10 overflow-hidden relative group cursor-pointer active:scale-95 transition-transform"
          >
              <div className="relative z-10">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 mb-3 block">Perspective</span>
                  <h4 className="text-xl font-light mb-5 leading-snug">Your life shape has shifted significantly.</h4>
                  <button className="flex items-center gap-2 text-xs font-semibold text-white/90 group-hover:gap-4 transition-all">
                      Open Report <ArrowRight size={14} />
                  </button>
              </div>
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 blur-[60px] -mr-24 -mt-24 group-hover:scale-150 transition-transform duration-1000" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 blur-[40px] -ml-12 -mb-12" />
          </motion.div>
      </div>
    </>
  );

  const renderAdmin = () => (
    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="md:col-span-1 space-y-6">
            <h2 className="text-3xl font-light">Admin Vault</h2>
            <p className="text-white/50 text-lg">The invisible burdens of adult life, handled by ARIA.</p>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                <ARIACharacter mood="calm" size="sm" className="mb-4" />
                <p className="text-sm italic text-white/70">"I've identified 3 documents nearing expiry and 2 unused subscriptions. Want me to handle the cancellations?"</p>
            </div>
        </motion.div>

        <motion.div variants={itemVariants} className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-8 rounded-[32px] bg-white/5 border border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest text-white/40">Document Vault</span>
                    <Info size={14} className="text-white/20" />
                </div>
                <div className="space-y-4">
                    {[
                        { title: "Passport", status: "Expires in 47 days", alert: true },
                        { title: "Driver License", status: "Valid", alert: false },
                        { title: "Home Insurance", status: "Renews Oct 12", alert: false }
                    ].map(doc => (
                        <div key={doc.title} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                            <div>
                                <div className="text-sm font-medium">{doc.title}</div>
                                <div className={cn("text-[10px]", doc.alert ? "text-amber-400" : "text-white/30")}>{doc.status}</div>
                            </div>
                            <ChevronRight size={14} className="text-white/20" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-8 rounded-[32px] bg-white/5 border border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest text-white/40">Subscription Graveyard</span>
                    <Zap size={14} className="text-amber-400" />
                </div>
                <div className="space-y-4">
                    {[
                        { title: "Streaming Plus", cost: "$14.99", usage: "Low Usage", action: "Cancel" },
                        { title: "Design Tool Pro", cost: "$19.00", usage: "High Usage", action: "Keep" }
                    ].map(sub => (
                        <div key={sub.title} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                            <div>
                                <div className="text-sm font-medium">{sub.title}</div>
                                <div className="text-[10px] text-white/30">{sub.cost} • {sub.usage}</div>
                            </div>
                            <button className="text-[10px] bg-white/10 px-2 py-1 rounded-md">{sub.action}</button>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    </div>
  );

  const renderProfile = () => (
    <div className="lg:col-span-12 flex flex-col items-center">
        <motion.div variants={itemVariants} className="w-full max-w-2xl space-y-12">
            <div className="text-center space-y-4">
                <ARIACharacter mood="growth" size="lg" className="mx-auto" />
                <h2 className="text-4xl font-light">The Sprint & Crash</h2>
                <p className="text-white/50 text-xl font-light">Your life personality has emerged after 30 days of observation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 space-y-4">
                    <h4 className="text-xs uppercase tracking-widest text-white/40">Dominant Trait</h4>
                    <p className="text-lg font-light leading-relaxed">You handle variety exceptionally well but often lose long-term focus in the "External World" when your "Inner World" is quiet.</p>
                </div>
                <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 space-y-4">
                    <h4 className="text-xs uppercase tracking-widest text-white/40">ARIA's Hunch</h4>
                    <p className="text-lg font-light leading-relaxed italic text-white/70">"You think best late at night, but you're forcing yourself into a 6 AM routine that isn't sticking. Want to try an Adaptive Flow schedule next week?"</p>
                </div>
            </div>
            
            <div className="p-8 rounded-[40px] bg-white/5 border border-white/10">
                <h4 className="text-xs uppercase tracking-widest text-white/40 mb-6">Historical Momentum</h4>
                <div className="h-48 flex items-end gap-2 px-4">
                    {[40, 55, 45, 60, 58, 65, 62, 70, 75, 72, 78, 82].map((v, i) => (
                        <motion.div 
                            key={i}
                            className="flex-1 bg-blue-500/40 rounded-t-lg hover:bg-blue-400/60 transition-colors"
                            initial={{ height: 0 }}
                            animate={{ height: `${v}%` }}
                            transition={{ delay: i * 0.05 }}
                        />
                    ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] text-white/20 uppercase tracking-widest px-4">
                    <span>Jan</span>
                    <span>Apr (Now)</span>
                </div>
            </div>
        </motion.div>
    </div>
  );

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="min-h-screen flex flex-col font-sans transition-colors duration-700 overflow-x-hidden" 
      style={{ backgroundColor: theme.colors.bg, color: theme.colors.text }}
    >
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <motion.div 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-blue-500/20 blur-[120px]" 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px]" 
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-40 px-6 py-4 flex justify-between items-center backdrop-blur-xl bg-slate-950/20 border-b border-white/5">
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          </div>
          <span className="text-xl font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Aetheria</span>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Life Score</span>
            <span className="text-lg font-mono">{lifeScore}<span className="text-sm text-green-400 ml-1">↑</span></span>
          </div>
          <div className="h-8 w-[1px] bg-white/10" />
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90"><Bell size={20} /></button>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors active:scale-90" onClick={() => setTheme(theme.id === 'midnight' ? 'dawn' : theme.id === 'dawn' ? 'forest' : 'midnight')}>
            <Settings size={20} />
          </button>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-48 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'admin' && renderAdmin()}
        {activeTab === 'profile' && renderProfile()}
      </main>

      {/* Navigation Footer */}
      <nav className="fixed bottom-0 w-full px-6 py-10 z-40 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none">
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, type: 'spring', damping: 20 }}
            className="max-w-md mx-auto w-full flex items-center justify-around p-2.5 rounded-full bg-slate-900/40 backdrop-blur-2xl border border-white/10 pointer-events-auto shadow-2xl"
          >
             <button onClick={() => setActiveTab('home')} className={cn("p-3.5 rounded-full transition-all active:scale-90", activeTab === 'home' ? 'text-blue-400 bg-white/5' : 'text-white/40')}><LayoutGrid size={22} /></button>
             <button onClick={() => setActiveTab('admin')} className={cn("p-3.5 rounded-full transition-all active:scale-90", activeTab === 'admin' ? 'text-blue-400 bg-white/5' : 'text-white/40')}><Calendar size={22} /></button>
             <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center -mt-12 shadow-[0_20px_40px_rgba(59,130,246,0.3)] hover:scale-110 transition-all cursor-pointer group active:scale-95">
                <Sparkles size={26} className="text-black group-hover:rotate-12 transition-transform" />
             </div>
             <button className="p-3.5 rounded-full text-white/40 hover:bg-white/5 transition-all"><Share2 size={22} /></button>
             <button onClick={() => setActiveTab('profile')} className={cn("p-3.5 rounded-full transition-all active:scale-90", activeTab === 'profile' ? 'text-blue-400 bg-white/5' : 'text-white/40')}><User size={22} /></button>
          </motion.div>
      </nav>
    </motion.div>
  );
};
