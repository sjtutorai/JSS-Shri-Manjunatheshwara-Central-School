import React from 'react';
import { AdmissionFormState } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import { CheckCircle2, X, Download, Calendar, Phone, Sparkles, Building2 } from 'lucide-react';

interface SuccessModalProps {
  data: AdmissionFormState | null;
  referenceId: string;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ data, referenceId, onClose }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 bg-indigo-950/70 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="backdrop-blur-2xl bg-white/90 max-w-xl w-full rounded-[32px] shadow-2xl border border-white/80 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-indigo-950 text-white p-6 text-center relative border-b border-indigo-900">
          <button
            id="btn-success-modal-close"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 bg-amber-400 text-indigo-950 rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-[10px] font-bold tracking-widest uppercase bg-amber-400 text-indigo-950 px-3.5 py-1 rounded-full border border-amber-300">
            Registration Enquiry Received
          </span>

          <h3 className="text-xl font-serif font-bold text-white mt-2">
            Application Submitted Successfully!
          </h3>
          <p className="text-xs text-slate-200 mt-1">
            JSS Shri Manjunatheshwara Central School, Dharwad
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 bg-white/60">
          
          {/* Ref ID Badge */}
          <div className="bg-amber-100/90 border border-amber-200 rounded-[20px] p-4 text-center space-y-1 shadow-xs">
            <p className="text-xs font-bold text-amber-950 uppercase tracking-wider">
              Enquiry Reference Number
            </p>
            <p className="text-2xl font-mono font-bold text-indigo-950 tracking-wider">
              {referenceId}
            </p>
            <p className="text-[11px] text-amber-900">
              Please save this reference number for all future communications with our admissions office.
            </p>
          </div>

          {/* Form Summary Table */}
          <div className="bg-white/80 rounded-[20px] border border-white/80 p-4 space-y-2 text-xs shadow-2xs">
            <h4 className="font-bold font-serif text-indigo-950 border-b border-white/80 pb-2 flex items-center justify-between">
              <span>Application Summary</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            </h4>

            <div className="grid grid-cols-2 gap-2 text-slate-600 pt-1">
              <div>
                <span className="text-slate-500 block text-[10px]">Student Name:</span>
                <span className="font-bold text-indigo-950">{data.studentName}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Class Applying For:</span>
                <span className="font-bold text-amber-800">{data.classApplying}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Parent / Guardian:</span>
                <span className="font-bold text-indigo-950">{data.parentName}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Contact Mobile:</span>
                <span className="font-bold text-indigo-950">{data.mobile}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Email Address:</span>
                <span className="font-bold text-indigo-950 break-all">{data.email}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Previous School:</span>
                <span className="font-bold text-indigo-950">{data.previousSchool || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Next Steps Guidance */}
          <div className="p-4 rounded-[20px] bg-indigo-950 text-white space-y-1 text-xs border border-indigo-900 shadow-xs">
            <p className="font-bold flex items-center gap-1.5 text-amber-300">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Next Steps:</span>
            </p>
            <p className="text-slate-200 leading-relaxed text-[11px]">
              Our Admissions Coordinator will contact you on <strong>{data.mobile}</strong> within 1 working day to schedule an interactive campus visit and document verification.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-100/80 p-4 border-t border-white/80 flex flex-col sm:flex-row items-center justify-between gap-3 backdrop-blur-md">
          <div className="flex items-center gap-1.5 text-xs text-indigo-950 font-bold">
            <Phone className="w-3.5 h-3.5 text-emerald-700" />
            <span>Admissions Helpline: {SCHOOL_INFO.phoneNumbers[0]}</span>
          </div>

          <button
            id="btn-success-modal-done"
            onClick={onClose}
            className="w-full sm:w-auto bg-indigo-950 hover:bg-indigo-900 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-md transition-colors"
          >
            Done & Close
          </button>
        </div>
      </div>
    </div>
  );
};
