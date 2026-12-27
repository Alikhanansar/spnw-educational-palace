'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Bot, Send, Sparkles, X, ExternalLink } from 'lucide-react';
import { findAiResponse, instituteInfo } from '@/data/instituteData';
import { useMobileMenuOpen } from '@/hooks/useMobileMenuOpen';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

const TOKEN_REGEX =
  /(https?:\/\/[^\s]+|spnwedu@gmail\.com|\/courses(?:\/[a-z-]+)?|\/teachers)/gi;

function renderInlineText(line: string, lineKey: number): React.ReactNode {
  const parts = line.split(TOKEN_REGEX);
  return (
    <span key={lineKey} className="block min-h-[0.55rem] leading-relaxed break-words">
      {parts.map((part, idx) => {
        if (!part) return null;

        if (/^https?:\/\/maps\.app\.goo\.gl/i.test(part)) {
          return (
            <a
              key={idx}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#8F5E06] underline underline-offset-2 hover:text-[#061D35] break-all"
            >
              <span>Open Google Maps</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          );
        }

        if (/^https?:\/\/wa\.me\//i.test(part)) {
          return (
            <a
              key={idx}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
            >
              <span>Chat on WhatsApp ({instituteInfo.whatsapp})</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          );
        }

        if (/^https?:\/\//i.test(part)) {
          return (
            <a
              key={idx}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#061D35] underline underline-offset-2 hover:text-[#8F5E06] break-all"
            >
              {part}
            </a>
          );
        }

        if (part.toLowerCase() === instituteInfo.email.toLowerCase()) {
          return (
            <a
              key={idx}
              href={`mailto:${part}`}
              className="font-semibold text-[#061D35] underline underline-offset-2 hover:text-[#8F5E06] break-all"
            >
              {part}
            </a>
          );
        }

        if (/^\/(?:courses(?:\/[a-z-]+)?|teachers)$/.test(part)) {
          return (
            <Link
              key={idx}
              href={part}
              className="font-semibold text-[#061D35] underline underline-offset-2 hover:text-[#8F5E06]"
            >
              {part}
            </Link>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

export default function AiAdvisor({ initialOpen = false }: { initialOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [query, setQuery] = useState('');
  const isMobileMenuOpen = useMobileMenuOpen();
  const shouldReduceMotion = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: `Hello! I am the ${instituteInfo.name} Study Assistant. Ask me in English or Roman Urdu about our location, timings, courses, exam prep, admissions, teachers, or contact details.`,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimeoutRef = useRef<number | null>(null);

  const suggestions = [
    'Where are you?',
    'Address kya hai?',
    'Which courses do you offer?',
    'What are your timings?',
    'How can I enroll?',
    'Do you prepare for IELTS?',
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [messages, isOpen, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current !== null) {
        window.clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  const handleQuerySubmit = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMessage: Message = { sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setQuery('');

    const replyText = findAiResponse(trimmed);
    if (replyTimeoutRef.current !== null) {
      window.clearTimeout(replyTimeoutRef.current);
    }
    replyTimeoutRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { sender: 'bot', text: replyText }]);
      replyTimeoutRef.current = null;
    }, 220);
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

      {/* Expanded Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="SPNW AI Assistant"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: 'easeOut' }}
            aria-hidden={isMobileMenuOpen || undefined}
            className={`fixed bottom-[136px] left-3 right-3 sm:left-auto sm:bottom-[160px] sm:right-6 z-[85] sm:w-[390px] h-[500px] max-h-[calc(100dvh-156px)] rounded-3xl border border-[#0A3055]/30 bg-white shadow-2xl flex flex-col overflow-hidden text-[#061D35] ${
              isMobileMenuOpen
                ? 'opacity-0 pointer-events-none invisible lg:opacity-100 lg:pointer-events-auto lg:visible'
                : ''
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#061D35] via-[#082746] to-[#0d3864] px-4 py-3.5 text-white flex items-center justify-between border-b border-[#0d3864] shadow-sm shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-white/10 border border-[#F5B83D]/50 flex items-center justify-center text-[#F5B83D] shadow-xs shrink-0">
                  <Bot className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-sans font-bold text-sm tracking-tight text-white flex items-center gap-2 truncate">
                    <span>SPNW AI Assistant</span>
                    <span className="w-2 h-2 rounded-full bg-[#F5B83D] inline-block shrink-0" />
                  </h4>
                  <p className="text-[10px] text-slate-300 font-semibold tracking-wider uppercase mt-0.5 truncate">
                    English &amp; Roman Urdu Guide
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
                aria-label="Close chat window"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Chat Body */}
            <div
              aria-live="polite"
              aria-atomic="false"
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] sm:text-sm leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#061D35] text-white rounded-tr-none font-medium break-words'
                        : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/90'
                    }`}
                  >
                    {msg.sender === 'user'
                      ? msg.text
                      : msg.text.split('\n').map((line, i) => renderInlineText(line, i))}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Quick Chips */}
            <div className="px-4 py-2.5 border-t border-slate-200/80 bg-white shrink-0">
              <p className="text-[10px] uppercase font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#D49B28]" aria-hidden="true" />
                <span>Suggested Questions</span>
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleQuerySubmit(item)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-[#F5B83D] hover:bg-[#F5B83D]/10 hover:text-[#061D35] transition-colors cursor-pointer text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Input Footer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Ask SPNW AI Assistant a question"
                placeholder="Ask in English or Roman Urdu..."
                className="flex-1 min-w-0 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-[13px] sm:text-sm text-slate-900 outline-none focus:border-[#061D35] focus:ring-1 focus:ring-[#061D35]/30 transition-colors"
              />
              <button
                type="submit"
                aria-label="Send inquiry"
                className="w-10 h-10 rounded-full bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#061D35]"
              >
                <Send className="w-4 h-4 text-[#061D35]" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
