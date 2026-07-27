import React from 'react';
import { PageTab } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  GraduationCap, 
  FileCheck, 
  ExternalLink, 
  ArrowUp, 
  ShieldAlert,
  Award
} from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenDisclosureModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenDisclosureModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (tab: PageTab) => {
    setActiveTab(tab);
    scrollToTop();
  };

  return (
    <footer className="relative z-10 backdrop-blur-2xl bg-indigo-950/95 text-slate-200 font-sans pt-12 pb-8 border-t border-white/20 shadow-2xl mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: School Identity & Patron */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white text-indigo-950 flex items-center justify-center p-1 shadow-md shrink-0 border border-amber-300 overflow-hidden">
                <img 
                  src={SCHOOL_INFO.logoUrl} 
                  alt="JSS SMCS Official Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-white font-serif font-bold text-base">JSS SMCS Dharwad</h3>
                <p className="text-xs text-amber-300 font-medium">CBSE Affiliation No. {SCHOOL_INFO.cbseAffiliationNo}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              JSS Shri Manjunatheshwara Central School, Vidyagiri, Dharwad was established in 2004 under Janata Shikshana Samiti and JSS Mahavidyapeetha to impart value-based, quality CBSE education.
            </p>

            <div className="p-3.5 rounded-2xl backdrop-blur-md bg-white/10 border border-white/15 space-y-1">
              <p className="text-[11px] font-bold text-amber-300 uppercase tracking-widest">Patron Blessings</p>
              <p className="text-xs text-slate-200 font-serif italic">{SCHOOL_INFO.patronBlessings}</p>
              <p className="text-[11px] text-slate-300">President: {SCHOOL_INFO.presidentName}</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-bold text-sm uppercase tracking-wider border-b border-white/15 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => navigateTo('home')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> Home & Overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('about')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> About History & Vision
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('principal')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> Principal & Coordinators
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('news')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> Circulars & Upcoming Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('admissions')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> Online Registration Enquiry
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('contact')} 
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-amber-400">›</span> Campus Address & Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: CBSE Compliance & Disclosures */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-bold text-sm uppercase tracking-wider border-b border-white/15 pb-2 flex items-center justify-between">
              <span>CBSE Governance</span>
              <FileCheck className="w-4 h-4 text-amber-400" />
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              JSS SMCS strictly complies with all CBSE affiliation bye-laws, safety norms, and public disclosure requirements.
            </p>

            <div className="space-y-2">
              <button
                id="btn-footer-mandatory-disclosure"
                onClick={onOpenDisclosureModal}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-indigo-950 text-xs font-bold transition-all shadow-md"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-indigo-950" />
                  <span>CBSE Mandatory Disclosure</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-indigo-950" />
              </button>

              <div className="p-3 rounded-2xl backdrop-blur-md bg-white/10 text-[11px] text-slate-200 space-y-1 border border-white/15">
                <p className="font-bold text-amber-300">CBSE Affiliation No: 830130</p>
                <p>School Code: 45110 / 41094</p>
                <p>Principal: {SCHOOL_INFO.principalName}</p>
              </div>
            </div>
          </div>

          {/* Col 4: Campus Contact & Working Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-bold text-sm uppercase tracking-wider border-b border-white/15 pb-2">
              Campus Contact
            </h4>
            
            <ul className="space-y-2 text-xs text-slate-200">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{SCHOOL_INFO.phoneNumbers.join(" / ")}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="break-all">{SCHOOL_INFO.emailPrimary}</span>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-[11px] text-slate-300">
                  <p>Mon - Fri: {SCHOOL_INFO.officeHours.weekdays}</p>
                  <p>Saturday: {SCHOOL_INFO.officeHours.saturday}</p>
                  <p className="text-amber-300 font-bold">Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>
            <p>© {new Date().getFullYear()} JSS Shri Manjunatheshwara Central School (JSS SMCS), Vidyagiri, Dharwad. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Affiliated to CBSE, New Delhi (Affiliation No. 830130)</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenDisclosureModal}
              className="hover:text-amber-300 transition-colors flex items-center gap-1 font-semibold"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Public Disclosures</span>
            </button>
            <button
              id="btn-scroll-to-top"
              onClick={scrollToTop}
              className="flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition-all border border-white/20 shadow-sm"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-300" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
