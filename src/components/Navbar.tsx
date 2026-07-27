import React, { useState } from 'react';
import { PageTab } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  GraduationCap, 
  FileText, 
  Sparkles,
  BookOpen
} from 'lucide-react';

interface NavbarProps {
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
  onOpenDisclosureModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab,
  onOpenDisclosureModal 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { tab: PageTab; label: string }[] = [
    { tab: 'home', label: 'Home' },
    { tab: 'about', label: 'About Us' },
    { tab: 'principal', label: 'Principal & Leadership' },
    { tab: 'news', label: 'News & Events' },
    { tab: 'admissions', label: 'Online Registration' },
    { tab: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tab: PageTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/40 border-b border-white/40 shadow-sm font-sans transition-all">
      {/* Top Utility Announcement Bar */}
      <div className="backdrop-blur-md bg-indigo-950/90 text-white text-xs py-2 px-4 border-b border-indigo-900/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Left: Contact info */}
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1 hover:text-amber-300 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{SCHOOL_INFO.phoneNumbers[0]}</span>
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="flex items-center gap-1 hover:text-amber-300 transition-colors">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{SCHOOL_INFO.emailPrimary}</span>
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{SCHOOL_INFO.location}</span>
            </span>
          </div>

          {/* Right: CBSE Badge & Mandatory Disclosures CTA */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 backdrop-blur-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>CBSE Affiliated No. {SCHOOL_INFO.cbseAffiliationNo}</span>
            </div>
            <button
              id="btn-top-mandatory-disclosure"
              onClick={onOpenDisclosureModal}
              className="flex items-center gap-1 text-amber-300 hover:text-white transition-colors underline underline-offset-2 font-medium"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Mandatory Disclosure</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Institutional Crest / Logo & Name */}
          <div 
            className="flex items-center gap-4 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            {/* School Crest / Official Emblem Logo */}
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-1 ring-4 ring-indigo-900/10 shadow-md group-hover:scale-105 transition-transform shrink-0 overflow-hidden border border-amber-200">
              <img 
                src={SCHOOL_INFO.logoUrl} 
                alt="JSS SMCS Official Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold tracking-widest text-amber-700 uppercase">
                  Janata Shikshana Samiti
                </span>
                <span className="text-[10px] bg-white/60 text-indigo-950 px-2 py-0.5 rounded-full font-mono border border-white/80 font-bold shadow-xs">
                  Estd. {SCHOOL_INFO.estdYear}
                </span>
              </div>
              <h1 className="text-base sm:text-lg lg:text-xl font-serif font-bold text-indigo-950 leading-snug group-hover:text-indigo-700 transition-colors">
                JSS Shri Manjunatheshwara <span className="text-indigo-700">Central School</span>
              </h1>
              <p className="text-xs text-slate-600 flex items-center gap-1.5">
                <span>Vidyagiri, Dharwad</span>
                <span className="inline-block w-1 h-1 rounded-full bg-slate-400"></span>
                <span className="text-indigo-900 font-semibold">CBSE Code: {SCHOOL_INFO.schoolCode}</span>
              </p>
            </div>
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="btn-header-admissions"
              onClick={() => handleNavClick('admissions')}
              className="flex items-center gap-2 bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all border border-indigo-700/50"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Enquire Now 2026-27</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/60 text-slate-800 hover:bg-white border border-white/80 shadow-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Desktop) */}
      <nav className="hidden lg:block backdrop-blur-md bg-indigo-950/90 border-t border-indigo-900/60 text-slate-100 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 py-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    id={`nav-item-${item.tab}`}
                    onClick={() => handleNavClick(item.tab)}
                    className={`px-4 py-2.5 my-1 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 ${
                      isActive 
                        ? 'bg-white/20 text-amber-300 font-bold backdrop-blur-sm border border-white/30 shadow-xs' 
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Motto Tag */}
            <div className="text-xs font-serif text-amber-300/90 italic flex items-center gap-1.5 pr-2">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>"{SCHOOL_INFO.motto}"</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden backdrop-blur-xl bg-indigo-950/95 text-white border-t border-white/20 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          <div className="p-2 mb-2 bg-white/10 rounded-xl text-xs text-amber-300 font-medium flex items-center justify-between border border-white/10">
            <span>CBSE Affiliation No: {SCHOOL_INFO.cbseAffiliationNo}</span>
            <span className="text-slate-300">Estd: 2004</span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  id={`mobile-nav-item-${item.tab}`}
                  onClick={() => handleNavClick(item.tab)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-full text-left text-xs font-medium transition-colors ${
                    isActive 
                      ? 'bg-amber-600 text-white font-semibold shadow-md' 
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2">
            <button
              id="mobile-btn-admissions"
              onClick={() => handleNavClick('admissions')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold py-3 rounded-full shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span>Online Admission Enquiry 2026-27</span>
            </button>
            <button
              id="mobile-btn-mandatory-disclosure"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDisclosureModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-500/30 text-xs font-medium py-2.5 rounded-full"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View CBSE Mandatory Disclosures</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
