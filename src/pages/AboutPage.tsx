import React from 'react';
import { SCHOOL_INFO, FACILITIES } from '../data/schoolData';
import { 
  Building2, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  HeartHandshake, 
  Target, 
  Compass, 
  ShieldCheck, 
  BookOpen, 
  Trees 
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-12 font-sans">
      
      {/* Banner Header */}
      <section className="relative overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 text-white py-10 px-6 sm:px-8 border border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
          <div className="space-y-3">
            <span className="text-xs font-bold text-amber-950 uppercase tracking-widest bg-amber-400/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm inline-block">
              About Our Institution
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
              History, Vision & CBSE Legacy
            </h1>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Discover the heritage, leadership, and educational ethos of JSS Shri Manjunatheshwara Central School (JSS SMCS), Vidyagiri, Dharwad.
            </p>
          </div>
          
          {/* JSS SMCS Official Crest / Logo */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-full p-2 border-4 border-amber-300/80 shadow-2xl shrink-0 flex items-center justify-center overflow-hidden">
            <img 
              src={SCHOOL_INFO.logoUrl} 
              alt="JSS SMCS Official Crest Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 1. History & JSS Mahavidyapeetha Heritage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center backdrop-blur-xl bg-white/70 p-6 sm:p-10 rounded-[32px] border border-white/80 shadow-xl">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider bg-amber-100/80 px-3.5 py-1 rounded-full w-fit border border-amber-200">
              <GraduationCap className="w-4 h-4 text-amber-700" />
              <span>Institutional Genesis • Established 2004</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 leading-snug">
              Two Decades of Educational Leadership in Dharwad
            </h2>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Founded in 2004, <strong>JSS Shri Manjunatheshwara Central School (JSS SMCS)</strong> was established under the noble umbrella of Janata Shikshana Samiti (JSS) and JSS Mahavidyapeetha, Mysuru / Dharwad. Dharwad, celebrated across India as the "Vidya Kashi" (educational hub) and cultural capital of Karnataka, provided the ideal setting for an institution dedicated to holistic, value-based CBSE education.
            </p>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Inspired by the divine vision of <strong>His Holiness Jagadguru Sri Shivarathri Deshikendra Mahaswamiji</strong> and the visionary guidance of <strong>Dr. D. Veerendra Heggade</strong>, JSS SMCS has grown into a premier co-educational CBSE seat of learning. From its humble beginning with a handful of classrooms, the school now nurtures over 2,100 students across its nursery, primary, middle, and senior secondary wings.
            </p>

            <div className="p-4 rounded-2xl bg-amber-50/90 backdrop-blur-md border border-amber-200 text-xs text-amber-950 space-y-1 shadow-xs">
              <p className="font-bold text-amber-900">Official CBSE Affiliation Credentials:</p>
              <p>• CBSE Affiliation No.: <strong>830130</strong> | School Code: <strong>45110 / 41094</strong></p>
              <p>• Medium of Instruction: English (with Kannada and Hindi language streams)</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[28px] overflow-hidden shadow-xl border border-white/80 relative">
              <img
                src="https://i.ibb.co/PvTT4jCb/JSS-SMCS-Photo.webp"
                alt="JSS SMCS School Campus Facade"
                referrerPolicy="no-referrer"
                className="w-full h-72 object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-indigo-950 via-indigo-950/80 to-transparent p-5 text-white text-xs">
                <p className="font-bold text-amber-300">Vidyagiri Campus, Dharwad</p>
                <p className="text-[11px] text-slate-300">Clean, green, serene educational environment</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Vision, Mission & Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="backdrop-blur-xl bg-indigo-950/90 text-white p-7 rounded-[28px] border border-indigo-800/50 space-y-3 shadow-2xl">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-300">Our Vision</h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              To be a center of educational excellence that fosters intellectual curiosity, emotional maturity, moral integrity, and social responsibility in students, preparing them to lead with wisdom and courage in a changing global landscape.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/70 text-slate-900 p-7 rounded-[28px] border border-white/80 space-y-3 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-900 flex items-center justify-center border border-indigo-500/30">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-indigo-950">Our Mission</h3>
            <ul className="text-xs text-slate-700 space-y-2 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>Deliver student-centered CBSE curriculum with digital smart classrooms and hands-on lab experiments.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>Instill reverence for Indian cultural heritage, civic duty, and environmental stewardship.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>Promote athletic fitness, yoga, artistic talents, and co-curricular leadership skills.</span>
              </li>
            </ul>
          </div>

          <div className="backdrop-blur-xl bg-amber-500/10 text-slate-900 p-7 rounded-[28px] border border-amber-300/40 space-y-3 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-amber-200 text-amber-950 flex items-center justify-center border border-amber-300">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-amber-950">Core Pillars</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200 text-slate-900 font-bold text-center shadow-2xs">
                Character
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200 text-slate-900 font-bold text-center shadow-2xs">
                Competence
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200 text-slate-900 font-bold text-center shadow-2xs">
                Compassion
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-amber-200 text-slate-900 font-bold text-center shadow-2xs">
                Courage
              </div>
            </div>
            <p className="text-[11px] text-amber-900/90 italic pt-1 font-medium">
              "Work is Worship (KAYAKAVE KAILASA)" guides every classroom activity.
            </p>
          </div>

        </div>
      </section>

      {/* 3. Detailed Infrastructure Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">State-Of-The-Art Facilities</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 mt-1">School Infrastructure</h2>
          <p className="text-xs text-slate-600">Designed to create a comfortable, modern, and stimulating educational environment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((fac) => (
            <div key={fac.id} className="backdrop-blur-xl bg-white/70 rounded-[28px] p-5 border border-white/80 shadow-xl space-y-3 hover:shadow-2xl transition-all">
              <div className="h-40 rounded-[20px] overflow-hidden relative border border-white/50">
                <img
                  src={fac.imageUrl}
                  alt={fac.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif font-bold text-indigo-950 text-base">{fac.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{fac.description}</p>
              <div className="pt-2 border-t border-white/80">
                <p className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider">Key Features:</p>
                <ul className="text-xs text-slate-600 space-y-1 mt-1">
                  {fac.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CBSE Compliance Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-indigo-950/90 text-white rounded-[32px] p-6 sm:p-8 border border-indigo-800/50 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">CBSE Affiliation Transparency</span>
            </div>
            <h3 className="text-lg font-serif font-bold">Mandatory Public Disclosure (Appendix IX)</h3>
            <p className="text-xs text-slate-200 max-w-xl">
              In accordance with CBSE guidelines, all official certificates including Affiliation Letter, Building Safety, Fire Safety, NOC, and Fee Structure are publicly available.
            </p>
          </div>

          <button
            onClick={() => {
              const btn = document.getElementById('btn-top-mandatory-disclosure');
              if (btn) btn.click();
            }}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-6 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 shrink-0"
          >
            Access Public Disclosures
          </button>
        </div>
      </section>

    </div>
  );
};
