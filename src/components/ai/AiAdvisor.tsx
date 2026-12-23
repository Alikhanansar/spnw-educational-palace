'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Bot, Send, Sparkles, X, MessageSquare, ArrowRight } from 'lucide-react';
import { aiKnowledgeBase } from '@/data/instituteData';
import { useMobileMenuOpen } from '@/hooks/useMobileMenuOpen';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export default function AiAdvisor({ initialOpen = false }: { initialOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [query, setQuery] = useState('');
  const isMobileMenuOpen = useMobileMenuOpen();
  const shouldReduceMotion = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hello! I am your SPNW Study Assistant. Ask me anything about our English language programmes, computer courses, class timings, fees, or enrollment procedures.',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    'Which courses do you offer?',
    'What are your timings?',
    'How can I enroll?',
    'Tell me about computer courses',
    'Do you prepare for IELTS?',
    'Where is the campus located?',
  ];

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [messages, isOpen, shouldReduceMotion]);

  const handleQuerySubmit = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setQuery('');

    // Process response using verified knowledge base keyword matching
    const normalizedQuery = textToSend.trim().toLowerCase();
    const matched = aiKnowledgeBase.find((item) =>
      item.keywords.some((keyword) => normalizedQuery.includes(keyword))
    );

    setTimeout(() => {
      const botResponse: Message = {
        sender: 'bot',
        text:
          matched?.response ||
          'I can help you with course details, levels, class schedules, fees, and admission procedures. Please try asking: "What courses do you offer?" or "How can I enroll?"',
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleQuerySubmit(query);
  };

  return (
    <>
      {/* Floating Chat Toggle Button (Right Side, Fixed, High Z-Index) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title="SPNW AI Study Assistant"
        aria-label={isOpen ? 'Close AI Study Assistant' : 'Open SPNW AI Study Assistant'}
        aria-expanded={isOpen}
        aria-hidden={isMobileMenuOpen || undefined}
        tabIndex={isMobileMenuOpen ? -1 : undefined}
        className={`fixed bottom-[76px] right-4 sm:bottom-[92px] sm:right-6 z-[70] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#061D35] to-[#0A3055] text-[#F5B83D] border-2 border-[#F5B83D]/60 shadow-[0_10px_30px_rgba(6,29,53,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 hover:border-[#F5B83D] transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 cursor-pointer group ${
          isMobileMenuOpen
            ? 'opacity-0 pointer-events-none invisible lg:opacity-100 lg:pointer-events-auto lg:visible'
            : ''
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-transform group-hover:rotate-90 duration-200 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
        ) : (
          <div className="relative flex items-center justify-center">
            <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-[#F5B83D] transition-transform group-hover:scale-105 duration-200 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#F5B83D] animate-ping motion-reduce:animate-none motion-reduce:hidden" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#F5B83D]" />
          </div>
        )}
      </button>

      {/* Expanded Chat Window (Premium SPNW Navy & Gold Styling) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 25 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: 'easeOut' }}
            aria-hidden={isMobileMenuOpen || undefined}
            className={`fixed bottom-[136px] right-4 sm:bottom-[160px] sm:right-6 z-[85] w-[calc(100vw-32px)] sm:w-[390px] h-[480px] max-h-[calc(100vh-160px)] rounded-3xl border border-[#0A3055]/30 bg-white shadow-2xl flex flex-col overflow-hidden text-[#061D35] ${
              isMobileMenuOpen
                ? 'opacity-0 pointer-events-none invisible lg:opacity-100 lg:pointer-events-auto lg:visible'
                : ''
            }`}
          >
            {/* Header: Deep Navy with Gold Branding */}
            <div className="bg-gradient-to-r from-[#061D35] via-[#082746] to-[#0d3864] p-4 text-white flex items-center justify-between border-b border-[#0d3864] shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 border border-[#F5B83D]/50 flex items-center justify-center text-[#F5B83D] shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm tracking-tight text-white flex items-center gap-2">
                    <span>SPNW AI Assistant</span>
                    <span className="w-2 h-2 rounded-full bg-[#F5B83D] inline-block animate-pulse motion-reduce:animate-none" />
                  </h4>
                  <p className="text-[10px] text-slate-300 font-semibold tracking-wider uppercase mt-0.5">
                    Official Student Study Guide
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close chat window"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body (Scrollable messages) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/70 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#061D35] text-white rounded-tr-none font-medium'
                        : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/90'
                    }`}
                  >
                    {msg.text.split('\n').map((line, i) => (
                      <span key={i} className="block leading-relaxed">
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Quick Chips */}
            <div className="px-4 py-2.5 border-t border-slate-200/80 bg-white">
              <p className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#F5B83D]" />
                <span>Suggested Questions</span>
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleQuerySubmit(item)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-[#F5B83D] hover:bg-[#F5B83D]/10 hover:text-[#061D35] transition-all cursor-pointer text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Input Footer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about courses, fees, timings..."
                className="flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-xs sm:text-sm text-slate-900 outline-none focus:border-[#061D35] focus:ring-1 focus:ring-[#061D35]/30 transition-all"
              />
              <button
                type="submit"
                aria-label="Send inquiry"
                className="w-9 h-9 rounded-full bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4 text-[#061D35]" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
