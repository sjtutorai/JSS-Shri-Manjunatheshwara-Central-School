import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Phone, HelpCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export const WhatsAppHelpdesk: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('Admissions');

  const topics = [
    { id: 'Admissions', label: 'Admissions 2026-27 Enquiry', defaultText: 'Hello JSS SMCS Dharwad, I would like to enquire about admission guidelines, seat availability, and application procedures for 2026-27.' },
    { id: 'Academics', label: 'CBSE Academics & Curriculum', defaultText: 'Hello JSS SMCS Dharwad, I have an academic enquiry regarding CBSE syllabus, language options, and class timings.' },
    { id: 'Transport', label: 'School Bus & Transport', defaultText: 'Hello JSS SMCS Helpdesk, I would like details about school bus routes and transport coverage in Dharwad / Hubballi.' },
    { id: 'Fees', label: 'Fee Structure & Payments', defaultText: 'Hello JSS SMCS Accounts, please share details regarding the fee structure and payment installment schedules for 2026-27.' },
    { id: 'General', label: 'General Campus Enquiry', defaultText: 'Hello JSS SMCS Dharwad, I would like general information regarding the school campus visiting hours.' }
  ];

  const handleSendMessage = () => {
    const topicObj = topics.find(t => t.id === selectedTopic) || topics[0];
    const encodedText = encodeURIComponent(topicObj.defaultText);
    const whatsappUrl = `https://wa.me/${SCHOOL_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          id="btn-whatsapp-helpdesk-toggle"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-emerald-300/40"
          aria-label="Open WhatsApp Helpdesk"
        >
          <div className="relative">
            <MessageSquare className="w-6 h-6 fill-current text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-emerald-600 animate-ping"></span>
          </div>
          <span className="hidden sm:inline font-semibold text-sm tracking-wide">
            WhatsApp Helpdesk
          </span>
        </button>
      )}

      {/* WhatsApp Popup Card */}
      {isOpen && (
        <div className="w-80 sm:w-96 backdrop-blur-2xl bg-white/90 rounded-[28px] shadow-2xl border border-white/80 overflow-hidden animate-slideUp">
          
          {/* Header */}
          <div className="bg-indigo-950 text-white p-4 flex items-center justify-between border-b border-indigo-900">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl bg-amber-400 text-indigo-950 p-1 flex items-center justify-center font-bold shadow-md">
                <MessageSquare className="w-5 h-5 fill-current" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-indigo-950"></span>
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm leading-tight">JSS SMCS Helpdesk</h4>
                <p className="text-[11px] text-slate-200 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Official Admissions & Campus Assistant</span>
                </p>
              </div>
            </div>

            <button
              id="btn-whatsapp-close"
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-4 bg-white/60">
            <div className="bg-amber-100/90 border border-amber-200 rounded-[18px] p-3 text-xs text-amber-950 flex items-start gap-2.5 shadow-2xs">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Welcome to JSS SMCS Dharwad!</p>
                <p className="text-amber-900 mt-0.5 leading-relaxed">Select a query topic below to start a direct message with our admissions team on WhatsApp.</p>
              </div>
            </div>

            {/* Quick Query Topic Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-indigo-950 uppercase tracking-wider block">
                Select Enquiry Topic:
              </label>
              <div className="space-y-1.5">
                {topics.map((t) => (
                  <button
                    key={t.id}
                    id={`wa-topic-${t.id}`}
                    onClick={() => setSelectedTopic(t.id)}
                    className={`w-full text-left p-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-between border ${
                      selectedTopic === t.id
                        ? 'bg-amber-400 text-indigo-950 border-amber-300 shadow-md'
                        : 'bg-white/80 text-indigo-950 hover:bg-white border-white/80'
                    }`}
                  >
                    <span>{t.label}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      selectedTopic === t.id ? 'bg-indigo-950 text-white' : 'bg-slate-200/80 text-slate-700'
                    }`}>
                      Quick
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Message Preview */}
            <div className="bg-white/80 p-3 rounded-[18px] border border-white/80 shadow-2xs">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Formatted Message Preview:
              </p>
              <p className="text-xs text-indigo-950 italic bg-amber-50/50 p-2 rounded-xl border border-amber-100/60 font-serif leading-relaxed">
                "{topics.find(t => t.id === selectedTopic)?.defaultText}"
              </p>
            </div>

            {/* Action Button */}
            <button
              id="btn-whatsapp-start-chat"
              onClick={handleSendMessage}
              className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-full shadow-md transition-all active:scale-[0.98]"
            >
              <Send className="w-4 h-4" />
              <span>Connect on WhatsApp</span>
            </button>

            <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold pt-1">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-emerald-700" />
                <span>+91 94483 12345</span>
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <HelpCircle className="w-3 h-3" />
                <span>Office: Mon-Sat</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
