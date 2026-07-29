import React, { useState, useEffect } from 'react';
import { PageTab, GalleryItem } from '../types';
import { 
  SCHOOL_INFO, 
  STATISTICS, 
  PRINCIPAL_MESSAGE, 
  FACILITIES, 
  NEWS_EVENTS, 
  GALLERY_ITEMS, 
  TESTIMONIALS,
  ALL_TAGLINES
} from '../data/schoolData';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Sparkles, 
  ChevronRight, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  FlaskConical, 
  Monitor, 
  Bus, 
  Quote, 
  Star, 
  Phone, 
  MapPin, 
  FileText,
  UserCheck
} from 'lucide-react';

interface HomePageProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenLightbox: (item: GalleryItem) => void;
  onOpenDisclosureModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActiveTab,
  onOpenLightbox,
  onOpenDisclosureModal
}) => {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % ALL_TAGLINES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-16 pb-12 font-sans">
      
      {/* 1. Full-Screen Grand Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center text-white overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 border border-white/30 shadow-2xl">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.ibb.co/PvTT4jCb/JSS-SMCS-Photo.webp"
            alt="JSS SMCS School Campus Vidyagiri Dharwad"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-20 mix-blend-overlay scale-105 transform transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950 via-indigo-950/80 to-indigo-900/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 text-center space-y-8">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2.5 bg-white/95 text-indigo-950 border border-amber-200 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest backdrop-blur-md shadow-lg">
            <img 
              src={SCHOOL_INFO.logoUrl} 
              alt="JSS SMCS Logo" 
              className="w-6 h-6 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span>Janata Shikshana Samiti • Estd. 2004</span>
          </div>

          {/* Headline & Slogan */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white tracking-tight leading-[1.1]">
              JSS Shri Manjunatheshwara <span className="text-indigo-300">Central School</span>
            </h1>
            <p className="text-lg sm:text-xl font-serif text-amber-200/90 italic">
              Vidyagiri, Dharwad • CBSE Affiliated (Affiliation No. 830130)
            </p>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Nurturing intellect, ethical integrity, and academic mastery in the cultural heartland of Karnataka under the divine inspiration of His Holiness Jagadguru Sri Shivarathri Deshikendra Mahaswamiji.
            </p>
            <div className="h-8 mt-4 flex items-center justify-center">
              <p 
                key={taglineIndex} 
                className="text-amber-400 font-bold text-lg sm:text-xl tracking-wide animate-[pulse_3s_ease-in-out_infinite]"
              >
                {ALL_TAGLINES[taglineIndex]}
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              id="btn-hero-admission"
              onClick={() => setActiveTab('admissions')}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs px-7 py-3.5 rounded-full shadow-lg hover:shadow-amber-500/20 transition-all hover:scale-105"
            >
              <span>Online Admission Enquiry 2026-27</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              id="btn-hero-about"
              onClick={() => setActiveTab('about')}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-7 py-3.5 rounded-full border border-white/20 backdrop-blur-md transition-all shadow-md"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Explore School Legacy</span>
            </button>

            <button
              id="btn-hero-disclosure"
              onClick={onOpenDisclosureModal}
              className="flex items-center gap-2 bg-indigo-900/80 hover:bg-indigo-800 text-amber-300 font-semibold text-xs px-6 py-3.5 rounded-full border border-amber-500/30 backdrop-blur-md transition-all shadow-md"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>CBSE Disclosures</span>
            </button>
          </div>

          {/* Motto Ribbon */}
          <div className="pt-6 flex items-center justify-center gap-3 text-xs text-slate-300">
            <span className="h-px w-12 bg-amber-500/40"></span>
            <span className="font-serif italic text-amber-300 font-medium">
              School Motto: "{SCHOOL_INFO.motto}"
            </span>
            <span className="h-px w-12 bg-amber-500/40"></span>
          </div>
        </div>
      </section>

      {/* 2. CBSE Affiliation Banner & Key Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/65 rounded-[32px] p-6 shadow-xl border border-white/80 grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/60">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0 mx-auto md:mx-0 border border-amber-500/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">CBSE Affiliated</p>
              <p className="text-sm font-bold text-indigo-950">Affiliation No. {SCHOOL_INFO.cbseAffiliationNo}</p>
              <p className="text-xs text-slate-500">School Code: {SCHOOL_INFO.schoolCode}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-900 flex items-center justify-center shrink-0 mx-auto md:mx-0 border border-indigo-500/30">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Campus Location</p>
              <p className="text-sm font-bold text-indigo-950">Vidyagiri, Dharwad</p>
              <p className="text-xs text-slate-500">Karnataka - 580004</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-800 flex items-center justify-center shrink-0 mx-auto md:mx-0 border border-emerald-500/30">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Principal</p>
              <p className="text-sm font-bold text-indigo-950">{SCHOOL_INFO.principalName}</p>
              <p className="text-xs text-slate-500">{SCHOOL_INFO.principalQualification}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-900 flex items-center justify-center shrink-0 mx-auto md:mx-0 border border-amber-500/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Classes Offered</p>
              <p className="text-sm font-bold text-indigo-950">Nursery to Grade X</p>
              <p className="text-xs text-slate-500">Co-Educational Day School</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Animated Statistics Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-indigo-950/90 text-white rounded-[32px] p-8 border border-indigo-800/50 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {STATISTICS.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-3xl sm:text-4xl font-bold text-amber-400 tracking-tight">
                  {stat.value}{stat.suffix}
                </p>
                <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Principal's Message Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/70 rounded-[32px] p-6 sm:p-10 border border-white/80 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4 text-center">
            <div className="relative inline-block">
              <img
                src={PRINCIPAL_MESSAGE.photoUrl}
                alt={`Principal ${PRINCIPAL_MESSAGE.principalName}`}
                referrerPolicy="no-referrer"
                className="w-48 h-56 sm:w-56 sm:h-64 object-cover rounded-[24px] shadow-lg border-4 border-white mx-auto transition-all duration-500"
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-indigo-950 text-white text-[11px] font-bold px-4 py-1.5 rounded-full whitespace-nowrap shadow-md border border-indigo-800/50">
                Principal {PRINCIPAL_MESSAGE.principalName}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full w-fit backdrop-blur-sm border border-amber-200">
              <Quote className="w-3.5 h-3.5" />
              <span>Principal's Desk</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 leading-tight">
              Welcome to JSS Shri Manjunatheshwara Central School
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic font-serif border-l-4 border-indigo-700 pl-4 bg-white/50 py-2.5 rounded-r-2xl border border-white/60 shadow-xs">
              "{PRINCIPAL_MESSAGE.quote}"
            </p>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
              {PRINCIPAL_MESSAGE.fullMessage}
            </p>

            <div className="pt-2 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-indigo-950">{PRINCIPAL_MESSAGE.principalName}</p>
                <p className="text-xs text-slate-500">{PRINCIPAL_MESSAGE.designation} • {PRINCIPAL_MESSAGE.qualification}</p>
              </div>

              <button
                id="btn-read-principal-message"
                onClick={() => setActiveTab('principal')}
                className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 hover:text-indigo-700 bg-white/80 px-4 py-2 rounded-full border border-white shadow-xs transition-colors"
              >
                <span>Read Full Address</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Academic Sections & CBSE Curriculum Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full backdrop-blur-sm border border-amber-200 inline-block">Pedagogical Framework</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950">Academic Wings & CBSE Curriculum</h2>
          <p className="text-xs sm:text-sm text-slate-600">Structured child development from foundational kindergarten play to high school CBSE board excellence.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="backdrop-blur-xl bg-white/60 p-6 rounded-[28px] border border-white/80 hover:border-indigo-400 shadow-xl hover:shadow-2xl transition-all space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-pink-500/20 text-pink-900 flex items-center justify-center font-bold text-sm border border-pink-500/30">
              01
            </div>
            <h3 className="text-lg font-bold text-indigo-950 font-serif">Pre-Primary (Kindergarten)</h3>
            <p className="text-xs text-amber-800 font-bold">Nursery, LKG & UKG</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Joyful play-way methodology focusing on motor skills, phonics, storytelling, and sensory discovery.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/60 p-6 rounded-[28px] border border-white/80 hover:border-indigo-400 shadow-xl hover:shadow-2xl transition-all space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-indigo-900 flex items-center justify-center font-bold text-sm border border-sky-500/30">
              02
            </div>
            <h3 className="text-lg font-bold text-indigo-950 font-serif">Primary Wing</h3>
            <p className="text-xs text-indigo-900 font-bold">Grades I to V</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Building foundational numeracy, linguistic fluency, environmental awareness, and creative arts.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/60 p-6 rounded-[28px] border border-white/80 hover:border-indigo-400 shadow-xl hover:shadow-2xl transition-all space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-900 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
              03
            </div>
            <h3 className="text-lg font-bold text-indigo-950 font-serif">Middle School Wing</h3>
            <p className="text-xs text-emerald-800 font-bold">Grades VI to VIII</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Inquiry-driven science, mathematics logic, social studies heritage, ICT literacy, and language arts.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/60 p-6 rounded-[28px] border border-white/80 hover:border-indigo-400 shadow-xl hover:shadow-2xl transition-all space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-950 flex items-center justify-center font-bold text-sm border border-amber-500/30">
              04
            </div>
            <h3 className="text-lg font-bold text-indigo-950 font-serif">High School Wing</h3>
            <p className="text-xs text-amber-900 font-bold">Grades IX & X (CBSE Board)</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Rigorously preparing for CBSE Class X Board Examinations, competitive exams, and laboratory mastery.
            </p>
          </div>

        </div>
      </section>

      {/* 6. Campus Facilities Preview */}
      <section className="backdrop-blur-md bg-white/40 py-12 border-y border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-indigo-100/80 px-3.5 py-1 rounded-full border border-indigo-200">Infrastructure</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 mt-2">Campus Facilities & Resources</h2>
            </div>
            <button
              onClick={() => setActiveTab('about')}
              className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 hover:text-indigo-700 bg-white/80 px-4 py-2 rounded-full border border-white shadow-xs"
            >
              <span>Explore Infrastructure</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACILITIES.slice(0, 3).map((fac) => (
              <div key={fac.id} className="backdrop-blur-xl bg-white/70 rounded-[28px] overflow-hidden border border-white/80 shadow-xl hover:shadow-2xl transition-all flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={fac.imageUrl}
                    alt={fac.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-indigo-950/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20">
                    {fac.category}
                  </span>
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-indigo-950 font-serif">{fac.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{fac.description}</p>
                  </div>
                  <ul className="space-y-1.5 pt-3 border-t border-white/80 text-[11px] text-slate-600">
                    {fac.features.slice(0, 2).map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Latest News & Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">Updates & Circulars</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 mt-2">Latest News & School Circulars</h2>
          </div>
          <button
            onClick={() => setActiveTab('news')}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 hover:text-indigo-700 bg-white/80 px-4 py-2 rounded-full border border-white shadow-xs"
          >
            <span>View All Announcements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_EVENTS.slice(0, 3).map((item) => (
            <div key={item.id} className="backdrop-blur-xl bg-white/70 rounded-[28px] p-6 border border-white/80 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase backdrop-blur-sm border ${
                    item.category === 'Circular' ? 'bg-amber-100/80 text-amber-900 border-amber-200' :
                    item.category === 'Achievement' ? 'bg-emerald-100/80 text-emerald-900 border-emerald-200' : 'bg-indigo-100/80 text-indigo-900 border-indigo-200'
                  }`}>
                    {item.category}
                  </span>
                  <span className="text-slate-500 flex items-center gap-1 text-[11px] font-medium">
                    <Calendar className="w-3 h-3 text-indigo-700" />
                    <span>{item.date}</span>
                  </span>
                </div>
                <h3 className="text-sm font-bold text-indigo-950 leading-snug line-clamp-2">{item.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{item.summary}</p>
              </div>

              <button
                onClick={() => setActiveTab('news')}
                className="text-xs font-bold text-indigo-900 hover:text-indigo-700 pt-3 border-t border-white/80 flex items-center justify-between w-full"
              >
                <span>Read Full Announcement</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Gallery Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-indigo-900 uppercase tracking-widest bg-indigo-100/80 px-3.5 py-1 rounded-full border border-indigo-200">Visual Campus Life</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-indigo-950 mt-1">Campus Gallery Highlights</h2>
          <p className="text-xs text-slate-500">Click any photograph to view in full lightbox preview.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group relative aspect-square rounded-[20px] overflow-hidden cursor-pointer shadow-lg border border-white/80"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2.5 flex flex-col justify-end text-white text-[10px]">
                <p className="font-bold truncate">{item.title}</p>
                <p className="text-amber-300 font-medium">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Parent & Alumni Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-indigo-950/90 text-white rounded-[32px] p-8 sm:p-10 border border-indigo-800/50 shadow-2xl space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Community Voices</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">What Our Parents & Alumni Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="backdrop-blur-md bg-white/10 p-6 rounded-[24px] border border-white/15 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-200 italic leading-relaxed font-serif">"{t.quote}"</p>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-[11px] text-amber-300">{t.relation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Contact CTA Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-[32px] p-8 sm:p-10 text-white shadow-2xl border border-amber-500/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold text-amber-200 uppercase tracking-widest bg-amber-900/40 px-3.5 py-1 rounded-full border border-amber-400/30">Admissions & Information</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">Ready to Join JSS SMCS Dharwad?</h2>
            <p className="text-xs sm:text-sm text-amber-100 max-w-xl">
              Visit our Vidyagiri campus in Dharwad or submit an online registration enquiry today. Our admissions team is ready to guide you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('admissions')}
              className="bg-indigo-950 hover:bg-indigo-900 text-white text-xs sm:text-sm font-bold px-7 py-3.5 rounded-full shadow-lg border border-indigo-800/40 transition-colors"
            >
              Fill Online Enquiry Form
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-white/90 hover:bg-white text-amber-950 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full shadow-lg transition-colors border border-white"
            >
              Contact School Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
