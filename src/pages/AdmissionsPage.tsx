import React, { useState } from 'react';
import { AdmissionFormState } from '../types';
import { ADMISSION_FAQ, SCHOOL_INFO } from '../data/schoolData';
import { 
  CheckCircle2, 
  Send, 
  Sparkles, 
  FileText, 
  HelpCircle, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  ChevronDown, 
  AlertCircle 
} from 'lucide-react';

interface AdmissionsPageProps {
  onSuccessSubmit: (data: AdmissionFormState, refId: string) => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onSuccessSubmit }) => {
  const [formData, setFormData] = useState<AdmissionFormState>({
    studentName: '',
    dob: '',
    gender: 'Male',
    parentName: '',
    mobile: '',
    email: '',
    classApplying: 'Grade I',
    previousSchool: '',
    address: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const classesList = [
    'Nursery',
    'LKG',
    'UKG',
    'Grade I',
    'Grade II',
    'Grade III',
    'Grade IV',
    'Grade V',
    'Grade VI',
    'Grade VII',
    'Grade VIII',
    'Grade IX'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    if (!formData.parentName.trim()) {
      newErrors.parentName = 'Parent / Guardian name is required';
    }
    if (!formData.mobile.trim() || !/^[0-9+\s-]{10,15}$/.test(formData.mobile)) {
      newErrors.mobile = 'Valid 10-digit mobile number is required';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email address is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Residential address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Generate unique reference ID
      const refId = `JSS-SMCS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      onSuccessSubmit(formData, refId);

      // Reset Form
      setFormData({
        studentName: '',
        dob: '',
        gender: 'Male',
        parentName: '',
        mobile: '',
        email: '',
        classApplying: 'Grade I',
        previousSchool: '',
        address: '',
        message: ''
      });
      setErrors({});
    }
  };

  return (
    <div className="space-y-12 pb-12 font-sans">
      
      {/* Page Header */}
      <section className="relative overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 text-white py-12 px-6 sm:px-8 border border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto space-y-4 text-center md:text-left">
          <span className="text-xs font-bold text-indigo-950 uppercase tracking-widest bg-amber-400 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm inline-block">
            Academic Session 2026-2027
          </span>
          <span className="ml-2 text-xs font-bold text-amber-300 uppercase tracking-widest bg-indigo-900/50 px-3.5 py-1.5 rounded-full border border-amber-500/30 inline-block mt-2 md:mt-0">
            Admissions Open: June 1 - June 30
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Online Admission Registration
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Welcome to JSS Shri Manjunatheshwara Central School, Vidyagiri, Dharwad. Fill out the enquiry form below to initiate your child's registration. Admissions are currently open for the period of June 1 to June 30.
          </p>
        </div>
      </section>

      {/* 1. Admission Procedure Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/70 rounded-[32px] p-6 sm:p-8 border border-white/80 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">Step-By-Step Guide</span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-indigo-950 mt-1">Admission Procedure</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            
            <div className="p-5 rounded-[24px] backdrop-blur-md bg-white/80 border border-white/90 space-y-2 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-bold text-sm flex items-center justify-center mx-auto shadow-xs">
                01
              </div>
              <h3 className="font-bold text-indigo-950 text-sm">Submit Online Enquiry</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Fill out the registration form below with accurate parent and student details.</p>
            </div>

            <div className="p-5 rounded-[24px] backdrop-blur-md bg-white/80 border border-white/90 space-y-2 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-indigo-950 text-white font-bold text-sm flex items-center justify-center mx-auto shadow-xs">
                02
              </div>
              <h3 className="font-bold text-indigo-950 text-sm">Interaction / Evaluation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Our office contacts you to schedule an informal student interaction and campus visit.</p>
            </div>

            <div className="p-5 rounded-[24px] backdrop-blur-md bg-white/80 border border-white/90 space-y-2 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-bold text-sm flex items-center justify-center mx-auto shadow-xs">
                03
              </div>
              <h3 className="font-bold text-indigo-950 text-sm">Document Verification</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Submit original birth certificate, transfer certificate, Aadhaar copy, and photographs.</p>
            </div>

            <div className="p-5 rounded-[24px] backdrop-blur-md bg-white/80 border border-white/90 space-y-2 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-amber-600 text-white font-bold text-sm flex items-center justify-center mx-auto shadow-xs">
                04
              </div>
              <h3 className="font-bold text-indigo-950 text-sm">Fee Payment & Seat Lock</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Upon approval, complete fee payment to finalize admission for session 2026-27.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Main Registration Form Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form Column */}
        <div className="lg:col-span-8 backdrop-blur-xl bg-white/75 p-6 sm:p-8 rounded-[32px] border border-white/80 shadow-xl space-y-6">
          <div className="border-b border-white/80 pb-4">
            <h2 className="text-xl font-serif font-bold text-indigo-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span>Admission Registration Enquiry Form</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">Please fill in all required fields accurately. All information remains strictly confidential.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Student Info Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100/80 p-2.5 rounded-xl border border-amber-200">
                1. Student Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Master Rohan Patil"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className={`w-full px-4 py-2.5 text-xs bg-white/80 border rounded-full focus:outline-none focus:ring-2 ${
                      errors.studentName ? 'border-red-500 focus:ring-red-200' : 'border-white/80 focus:ring-indigo-800'
                    }`}
                  />
                  {errors.studentName && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Class Applying For <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.classApplying}
                    onChange={(e) => setFormData({ ...formData, classApplying: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800 font-bold text-amber-900"
                  >
                    {classesList.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Parent Info Section */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-100/80 p-2.5 rounded-xl border border-indigo-200">
                2. Parent / Guardian Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Parent / Guardian Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Ramesh Patil"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className={`w-full px-4 py-2.5 text-xs bg-white/80 border rounded-full focus:outline-none focus:ring-2 ${
                      errors.parentName ? 'border-red-500 focus:ring-red-200' : 'border-white/80 focus:ring-indigo-800'
                    }`}
                  />
                  {errors.parentName && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 9448312345"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className={`w-full px-4 py-2.5 text-xs bg-white/80 border rounded-full focus:outline-none focus:ring-2 ${
                      errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-white/80 focus:ring-indigo-800'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.mobile}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. parent.name@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-2.5 text-xs bg-white/80 border rounded-full focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-500 focus:ring-red-200' : 'border-white/80 focus:ring-indigo-800'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Previous School & Address */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-100/80 p-2.5 rounded-xl border border-emerald-200">
                3. Previous School & Residential Address
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Previous School Name & Board (If applicable)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. St. Joseph Convent School, Dharwad (State Board / CBSE)"
                    value={formData.previousSchool}
                    onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Residential Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="House No, Street, Area / Colony, Vidyagiri / Dharwad / Hubballi..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={`w-full px-4 py-3 text-xs bg-white/80 border rounded-2xl focus:outline-none focus:ring-2 ${
                      errors.address ? 'border-red-500 focus:ring-red-200' : 'border-white/80 focus:ring-indigo-800'
                    }`}
                  />
                  {errors.address && (
                    <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Additional Message / Transport Enquiries
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any specific query regarding school bus routes, hobbies, or special needs..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 text-xs bg-white/80 border border-white/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                id="btn-submit-registration-form"
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-slate-950 font-bold text-sm py-4 rounded-full shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Admission Enquiry 2026-27</span>
              </button>
            </div>

          </form>
        </div>

        {/* Right Info Column (Required Docs & Helplines) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Document Checklist */}
          <div className="backdrop-blur-xl bg-white/70 p-6 rounded-[32px] border border-white/80 shadow-xl space-y-4">
            <h3 className="font-serif font-bold text-indigo-950 text-base flex items-center gap-2 border-b border-white/80 pb-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <span>Required Documents</span>
            </h3>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Original Birth Certificate issued by Municipal / Govt. Authority.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Transfer Certificate (TC) countersigned (for Grade II and above).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Aadhaar Card copies of Student, Father & Mother.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>4 recent passport size photographs of student in white background.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Previous Academic Progress Report Card / Marksheet copy.</span>
              </li>
            </ul>
          </div>

          {/* Direct Office Helplines */}
          <div className="backdrop-blur-xl bg-indigo-950/90 text-white p-7 rounded-[32px] border border-indigo-800/50 space-y-4 shadow-2xl">
            <h3 className="font-serif font-bold text-amber-300 text-base">Admissions Helpdesk</h3>
            <p className="text-xs text-slate-200">
              Need assistance with registration or visiting the Vidyagiri campus?
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{SCHOOL_INFO.phoneNumbers[0]} / {SCHOOL_INFO.phoneNumbers[1]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{SCHOOL_INFO.emailPrimary}</span>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Visiting Hours: Mon - Fri (9:00 AM – 3:30 PM)</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* 3. Admission FAQ Accordion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">Parents' Queries</span>
          <h2 className="text-2xl font-serif font-bold text-indigo-950 mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {ADMISSION_FAQ.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="backdrop-blur-xl bg-white/70 rounded-[24px] border border-white/80 overflow-hidden shadow-lg">
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full p-4.5 text-left font-bold text-xs sm:text-sm text-indigo-950 flex items-center justify-between hover:bg-white/90 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-amber-600' : ''}`} />
                </button>

                {isOpen && (
                  <div className="p-4.5 pt-0 text-xs text-slate-700 leading-relaxed border-t border-white/60 bg-white/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
