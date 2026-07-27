import React, { useState } from 'react';
import { CBSE_DISCLOSURES, SCHOOL_INFO } from '../data/schoolData';
import { 
  X, 
  FileCheck, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Search, 
  Building2, 
  Award,
  CheckCircle2
} from 'lucide-react';

interface CBSEDisclosureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CBSEDisclosureModal: React.FC<CBSEDisclosureModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewingDoc, setViewingDoc] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredDocs = CBSE_DISCLOSURES.filter(doc => {
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || doc.docNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-indigo-950/70 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="backdrop-blur-2xl bg-white/90 max-w-4xl w-full rounded-[32px] shadow-2xl border border-white/80 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-indigo-950 text-white p-6 flex items-center justify-between border-b border-indigo-900">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-indigo-950 flex items-center justify-center font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-amber-400 text-indigo-950 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  CBSE Norms Compliant
                </span>
                <span className="text-xs text-slate-200">Affiliation No. {SCHOOL_INFO.cbseAffiliationNo}</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-white mt-1">
                Mandatory Public Disclosures (CBSE Appendix IX)
              </h3>
            </div>
          </div>

          <button
            id="btn-cbse-modal-close"
            onClick={onClose}
            className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 bg-white/60 backdrop-blur-md border-b border-white/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search document title or reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white/80 text-xs border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['All', 'Affiliation', 'Safety', 'Governance', 'Academics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-amber-400 text-indigo-950 shadow-sm border border-amber-300' 
                    : 'bg-white/80 text-indigo-950 hover:bg-white border border-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Document List Container */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {filteredDocs.length === 0 ? (
            <div className="text-center py-10 text-slate-500 space-y-2">
              <FileCheck className="w-10 h-10 mx-auto text-slate-400 stroke-1" />
              <p className="text-sm font-medium">No matching public disclosure documents found.</p>
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <div 
                key={doc.id}
                className="bg-white/70 rounded-[20px] p-4 border border-white/80 hover:border-amber-400/80 shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-950 text-white">
                      {doc.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">Ref: {doc.docNumber}</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-indigo-950">{doc.title}</h4>
                  <p className="text-xs text-slate-600">Validity / Academic Cycle: {doc.year}</p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                  <button
                    onClick={() => setViewingDoc(doc.title)}
                    className="flex items-center gap-1.5 text-xs font-bold bg-white/80 text-indigo-950 hover:bg-white px-3.5 py-2 rounded-full border border-white/80 transition-colors shadow-2xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                  <button
                    onClick={() => setViewingDoc(doc.title)}
                    className="flex items-center gap-1.5 text-xs font-bold bg-amber-400 hover:bg-amber-300 text-indigo-950 px-3.5 py-2 rounded-full border border-amber-300 shadow-2xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Document Viewing Sub-Modal Alert */}
        {viewingDoc && (
          <div className="p-4 bg-amber-100/90 border-t border-amber-200 text-amber-950 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <p className="font-bold">{viewingDoc}</p>
                <p className="text-[11px] text-amber-900">Certified copy stored in official JSS SMCS Dharwad repository (CBSE Appendix IX format).</p>
              </div>
            </div>
            <button
              onClick={() => setViewingDoc(null)}
              className="text-xs font-bold bg-amber-300 hover:bg-amber-400 px-3.5 py-1.5 rounded-full text-indigo-950 shadow-2xs"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Footer info */}
        <div className="bg-slate-100/80 p-4 border-t border-white/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-2 backdrop-blur-md">
          <div className="flex items-center gap-2 font-semibold">
            <Building2 className="w-4 h-4 text-indigo-950" />
            <span>JSS Shri Manjunatheshwara Central School, Vidyagiri, Dharwad</span>
          </div>
          <p className="text-slate-500 text-[11px]">Last Updated: CBSE Academic Session 2026-27</p>
        </div>
      </div>
    </div>
  );
};
