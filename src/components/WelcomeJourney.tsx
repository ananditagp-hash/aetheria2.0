import React, { useState } from 'react';
import { ARIACharacter } from './ARIA';
import { motion, AnimatePresence } from 'motion/react';
import { getARIAOnboardingResponseStream } from '../services/geminiService';
import { useAppContext } from '../context';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export const WelcomeJourney = () => {
  const { completeOnboarding, theme } = useAppContext();
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<{ role: 'aria' | 'user', text: string }[]>([
    { role: 'aria', text: "Hello. I'm ARIA. Before we begin, I want to understand you a little. Is that okay?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const questions = [
    "What area of your life feels most out of balance right now?",
    "What do you most want to stop forgetting or losing track of?",
    "How do you like to be communicated with — brief or detailed?",
    "What's one thing you wish someone would just handle for you?",
    "Of the 12 areas of life — which three feel most neglected?"
  ];

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInputValue('');
    setIsTyping(true);

    try {
      if (step < questions.length) {
        // Stream ARIA's conversational response
        let ariaResponse = "";
        const stream = getARIAOnboardingResponseStream(userText, messages);
        
        // Add a placeholder message for ARIA that we'll update
        setMessages(prev => [...prev, { role: 'aria', text: "" }]);
        
        for await (const chunk of stream) {
          ariaResponse += chunk;
          setMessages(prev => {
            const next = [...prev];
            next[next.length - 1] = { role: 'aria', text: ariaResponse };
            return next;
          });
        }

        // After the conversational bit, show the next question
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'aria', text: questions[step] }]);
          setStep(s => s + 1);
        }, 800);

      } else {
        const finalMsg = "Thank you for sharing that with me. I've configured Aetheria to support you. Let's start your journey.";
        setMessages(prev => [...prev, { role: 'aria', text: "" }]);
        let ariaResponse = "";
        // Faster typing for the fixed prompt
        for (let i = 0; i < finalMsg.length; i += 3) {
          ariaResponse += finalMsg.substring(i, i + 3);
          setMessages(prev => {
            const next = [...prev];
            next[next.length - 1] = { role: 'aria', text: ariaResponse };
            return next;
          });
          await new Promise(r => setTimeout(r, 10));
        }
        setTimeout(() => setStep(s => s + 1), 500);
      }
    } catch (error) {
      console.error("ARIA Error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const chatContainerRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950" style={{ backgroundColor: theme.colors.bg }}>
      <div className="min-h-full w-full flex flex-col items-center justify-center py-12 px-4 sm:px-6">
        <div className="w-full max-w-lg flex flex-col items-center gap-8 relative">
        <ARIACharacter size="lg" mood={isTyping ? 'growth' : 'calm'} className="shrink-0" />
        
        <div 
          ref={chatContainerRef}
          className="w-full space-y-4 max-h-[40vh] overflow-y-auto px-2 scrollbar-hide py-4 mask-fade-edges" 
          id="onboarding-chat"
        >
          <AnimatePresence>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "max-w-[85%] p-4 rounded-2xl text-lg font-light leading-relaxed",
                  m.role === 'aria' 
                    ? "bg-white/5 text-white/90 self-start rounded-tl-none border border-white/10" 
                    : "bg-blue-600/20 text-blue-100 self-end ml-auto rounded-tr-none border border-blue-500/20"
                )}
              >
                {m.text}
              </motion.div>
            ))}
            {isTyping && (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-white/30 italic text-sm">ARIA is listening...</motion.div>
            )}
          </AnimatePresence>
        </div>

        {step <= questions.length ? (
          <motion.div 
            className="w-full flex gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Speak with ARIA..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              autoFocus
            />
            <button
              onClick={handleSend}
              className="bg-blue-500 text-white p-4 rounded-full hover:bg-blue-400 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </motion.div>
        ) : (
          <motion.button
            onClick={completeOnboarding}
            className="group relative px-8 py-4 bg-white text-black rounded-full font-medium overflow-hidden transition-all hover:scale-105"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter Aetheria <Sparkles size={18} />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        )}
      </div>
    </div>
  </div>
);
};
