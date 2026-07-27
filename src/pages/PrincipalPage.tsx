import React from 'react';
import { SCHOOL_INFO, PRINCIPAL_MESSAGE, COORDINATORS } from '../data/schoolData';
import { Quote, Award, GraduationCap, Heart, Sparkles, BookOpen, UserCheck } from 'lucide-react';

export const PrincipalPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-12 font-sans">
      
      {/* Page Title Header */}
      <section className="relative overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 text-white py-12 px-6 sm:px-8 border border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto space-y-4 text-center md:text-left">
          <span className="text-xs font-bold text-indigo-950 uppercase tracking-widest bg-amber-400 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm inline-block">
            Educational Leadership
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Principal & Section Coordinators
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Meet the experienced pedagogical leadership steering academic excellence and student well-being at JSS SMCS Dharwad.
          </p>
        </div>
      </section>

      {/* 1. Principal's Official Address Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/70 rounded-[32px] p-6 sm:p-10 border border-white/80 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-4 text-center space-y-4">
            <div className="relative inline-block">
              <img
                src={PRINCIPAL_MESSAGE.photoUrl}
                alt={PRINCIPAL_MESSAGE.principalName}
                referrerPolicy="no-referrer"
                className="w-56 h-64 sm:w-64 sm:h-72 object-cover rounded-[28px] shadow-xl border-4 border-white/80 mx-auto"
              />
              <div className="mt-3">
                <h3 className="text-lg font-serif font-bold text-indigo-950">{PRINCIPAL_MESSAGE.principalName}</h3>
                <p className="text-xs font-bold text-amber-800">{PRINCIPAL_MESSAGE.designation}</p>
                <p className="text-xs text-slate-600 mt-1">Qualifications: {PRINCIPAL_MESSAGE.qualification}</p>
                <p className="text-[11px] text-emerald-900 font-bold bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200 inline-block mt-2 shadow-xs">
                  25+ Years in CBSE Academic Leadership
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
              <Quote className="w-5 h-5 text-amber-600" />
              <span>Official Principal's Address</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 leading-tight">
              Shaping Character, Inspiring Curiosity, Leading Excellence
            </h2>

            <div className="p-4.5 rounded-[20px] backdrop-blur-md bg-amber-100/70 border-l-4 border-amber-500 text-amber-950 text-sm font-serif italic leading-relaxed shadow-sm">
              "{PRINCIPAL_MESSAGE.quote}"
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {PRINCIPAL_MESSAGE.fullMessage}
            </div>

            <div className="pt-4 border-t border-white/60 flex items-center justify-between text-xs text-slate-500">
              <p>Principal's Office: {SCHOOL_INFO.emailPrincipal}</p>
              <p className="font-bold text-indigo-950">JSS SMCS Dharwad</p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Section Coordinators Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">Academic Supervision</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 mt-1">Section Coordinators</h2>
          <p className="text-xs text-slate-600">Dedicated academic heads managing student progress, faculty mentorship, and section discipline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COORDINATORS.map((coord) => (
            <div key={coord.id} className="backdrop-blur-xl bg-white/70 rounded-[28px] p-6 border border-white/80 shadow-xl hover:shadow-2xl transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-bold uppercase bg-indigo-950 text-white px-2.5 py-0.5 rounded-full inline-block">
                    {coord.section}
                  </span>
                  <h3 className="text-base font-serif font-bold text-indigo-950 mt-1.5">{coord.name}</h3>
                  <p className="text-xs text-amber-800 font-bold mt-0.5">{coord.designation}</p>
                </div>

                <div className="text-xs text-slate-600 space-y-1 bg-white/60 p-3 rounded-2xl border border-white/80 shadow-2xs">
                  <p><strong>Qualification:</strong> {coord.qualification}</p>
                  <p><strong>Experience:</strong> {coord.experience}</p>
                </div>

                <p className="text-xs text-slate-700 italic bg-amber-50/60 p-3.5 rounded-2xl border border-amber-200/60 font-serif leading-relaxed">
                  "{coord.message}"
                </p>
              </div>

              <div className="pt-2 border-t border-white/60 text-[11px] font-bold text-indigo-950 flex items-center justify-between">
                <span>JSS SMCS Academic Wing</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Leadership Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-indigo-950/90 text-white rounded-[32px] p-8 border border-indigo-800/50 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-indigo-950 flex items-center justify-center mx-auto font-bold shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-amber-300 text-sm">Academic Quality</h4>
            <p className="text-xs text-slate-200 leading-relaxed">Continuous teacher training workshops, CBSE syllabus alignment, and regular parent-teacher reviews.</p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-indigo-950 flex items-center justify-center mx-auto font-bold shadow-md">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-amber-300 text-sm">Child Well-Being</h4>
            <p className="text-xs text-slate-200 leading-relaxed">Individual student attention, empathetic counseling, and zero-tolerance policy towards bullying or safety risks.</p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-indigo-950 flex items-center justify-center mx-auto font-bold shadow-md">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-amber-300 text-sm">Value Integration</h4>
            <p className="text-xs text-slate-200 leading-relaxed">Embedding ethical values, respect for elders, civic awareness, and environmental pride into everyday school life.</p>
          </div>

        </div>
      </section>

    </div>
  );
};
