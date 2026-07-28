import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Download, 
  Building2, 
  ExternalLink, 
  Sparkles, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';

interface ContactPageProps {
  onOpenDisclosureModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenDisclosureModal }) => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim() || !formState.message.trim()) {
      setErrorMsg('Please fill in your name, contact phone, and message.');
      return;
    }

    setSubmitted(true);
    setErrorMsg('');
  };

  return (
    <div className="space-y-12 pb-12 font-sans">
      
      {/* Title Header */}
      <section className="relative overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 text-white py-12 px-6 sm:px-8 border border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto space-y-4 text-center md:text-left">
          <span className="text-xs font-bold text-indigo-950 uppercase tracking-widest bg-amber-400 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm inline-block">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Contact Us & Location
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            We welcome visits, queries, and feedback. Connect with the administrative office at JSS SMCS, Vidyagiri, Dharwad.
          </p>
        </div>
      </section>

      {/* 1. Contact Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Address */}
          <div className="backdrop-blur-xl bg-white/70 p-7 rounded-[28px] border border-white/80 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-900 flex items-center justify-center border border-amber-500/30">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-indigo-950 text-base">Campus Address</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{SCHOOL_INFO.address}</p>
            <p className="text-[11px] text-amber-900 font-bold">Near JSS Institution Complex, Vidyagiri, Dharwad</p>
          </div>

          {/* Card 2: Phone */}
          <div className="backdrop-blur-xl bg-white/70 p-7 rounded-[28px] border border-white/80 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-950 flex items-center justify-center border border-indigo-500/30">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-indigo-950 text-base">Helpline Numbers</h3>
            <div className="text-xs text-slate-600 space-y-1">
              <p>Office: <strong>{SCHOOL_INFO.phoneNumbers[0]}</strong></p>
              <p>Landline: <strong>{SCHOOL_INFO.phoneNumbers[1]}</strong></p>
              <p>Admissions: <strong>{SCHOOL_INFO.phoneNumbers[2]}</strong></p>
            </div>
          </div>

          {/* Card 3: Email & Hours */}
          <div className="backdrop-blur-xl bg-white/70 p-7 rounded-[28px] border border-white/80 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-900 flex items-center justify-center border border-emerald-500/30">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-indigo-950 text-base">Email & Visiting Hours</h3>
            <div className="text-xs text-slate-600 space-y-1">
              <p>General: <strong className="break-all">{SCHOOL_INFO.emailPrimary}</strong></p>
              <p>Principal: <strong className="break-all">{SCHOOL_INFO.emailPrincipal}</strong></p>
              <p className="pt-1 text-slate-500">Mon - Fri: {SCHOOL_INFO.officeHours.weekdays}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Interactive Map & Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-6 backdrop-blur-xl bg-white/75 p-6 sm:p-8 rounded-[32px] border border-white/80 shadow-xl space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-indigo-950 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              <span>Send Us a Direct Message</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">Our desk team responds within 24 business hours.</p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50/90 border border-emerald-200 p-6 rounded-[24px] text-center space-y-2 backdrop-blur-md">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="font-serif font-bold text-emerald-900 text-lg">Thank You for Reaching Out!</h3>
              <p className="text-xs text-emerald-800">
                Your message has been dispatched to the JSS SMCS Dharwad administrative desk. We will get back to you shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormState({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
                }}
                className="mt-3 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-full shadow-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs flex items-center gap-2 border border-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Anand Kulkarni"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    placeholder="e.g. 9448312345"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. anand@gmail.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Query Subject</label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-white/80 border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800 font-medium"
                >
                  <option value="General Enquiry">General Campus Enquiry</option>
                  <option value="Admissions">Admissions 2026-27</option>
                  <option value="Transport">School Bus & Transport</option>
                  <option value="Accounts">Fee Payment & Accounts</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message Detail *</label>
                <textarea
                  rows={4}
                  placeholder="Type your message or enquiry here..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-white/80 border border-white/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-800"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-950 hover:bg-indigo-900 text-white font-bold text-xs py-3.5 rounded-full shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>Send Message to Office</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Embedded Google Map & Campus Location */}
        <div className="lg:col-span-6 backdrop-blur-xl bg-white/75 p-6 sm:p-8 rounded-[32px] border border-white/80 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-indigo-950 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-600" />
              <span>Location Map (Vidyagiri, Dharwad)</span>
            </h2>
            <p className="text-xs text-slate-500">
              Situated in Vidyagiri educational zone, easily accessible from PB Road, Hubballi-Dharwad bypass, and local city bus stops.
            </p>
          </div>

          {/* Map Frame Container */}
          <div className="rounded-[24px] overflow-hidden border border-white/80 h-72 relative shadow-md bg-slate-100">
            <iframe
              title="JSS SMCS Dharwad Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.5910385966624!2d75.01772027581179!3d15.439259885152802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d2647f9751b1%3A0x79c26677cff925db!2sJSS%20Sri%20Manjunatheshwar%20Central%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <a
              href="https://maps.app.goo.gl/4r1UA7xvfNd2FHzw5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-amber-900 hover:text-amber-950 font-bold bg-amber-100/80 px-4 py-2 rounded-full border border-amber-200"
            >
              <span>Open in Google Maps App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onOpenDisclosureModal}
              className="text-xs font-bold text-indigo-900 hover:underline flex items-center gap-1 bg-white/80 px-4 py-2 rounded-full border border-white/80 shadow-2xs"
            >
              <span>View CBSE Mandatory Disclosures</span>
            </button>
          </div>
        </div>

      </section>

    </div>
  );
};
