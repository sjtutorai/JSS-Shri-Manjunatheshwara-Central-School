import React, { useState } from 'react';
import { NewsItem, PageTab } from '../types';
import { NEWS_EVENTS } from '../data/schoolData';
import { Search, Calendar, FileText, Download, Award, Sparkles, Filter, ChevronRight, Bell } from 'lucide-react';

interface NewsPageProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenDisclosureModal: () => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ setActiveTab, onOpenDisclosureModal }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedNewsModal, setSelectedNewsModal] = useState<NewsItem | null>(null);

  const categories = ['All', 'Circular', 'Event', 'Celebration', 'Achievement', 'Academic'];

  const filteredNews = NEWS_EVENTS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10 pb-12 font-sans">
      
      {/* Title Header */}
      <section className="relative overflow-hidden rounded-[32px] mx-4 sm:mx-6 lg:mx-8 my-4 backdrop-blur-xl bg-indigo-950/90 text-white py-12 px-6 sm:px-8 border border-white/20 shadow-2xl">
        <div className="max-w-7xl mx-auto space-y-4 text-center md:text-left">
          <span className="text-xs font-bold text-indigo-950 uppercase tracking-widest bg-amber-400 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-sm inline-block">
            Official Bulletin
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            News, Circulars & School Events
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Stay informed with the latest administrative circulars, CBSE announcements, student achievements, and upcoming campus celebrations.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/70 p-6 rounded-[32px] border border-white/80 shadow-xl space-y-4">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search news, circular number or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-white/80 text-xs border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-800"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-indigo-950 bg-white/80 px-4 py-2 rounded-full border border-white/80 shadow-2xs">
              <Bell className="w-4 h-4 text-amber-600" />
              <span>Found <strong>{filteredNews.length}</strong> Notices</span>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-t border-white/60 pt-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-2xs ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-indigo-950 shadow-md border border-amber-300'
                    : 'bg-white/80 text-indigo-950 hover:bg-white border border-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* News Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredNews.length === 0 ? (
          <div className="backdrop-blur-xl bg-white/70 rounded-[32px] p-12 text-center border border-white/80 shadow-xl space-y-2">
            <FileText className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-indigo-950">No matching updates found</h3>
            <p className="text-xs text-slate-600">Please try another search keyword or category filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <div 
                key={item.id}
                className="backdrop-blur-xl bg-white/70 rounded-[28px] p-5.5 border border-white/80 hover:border-amber-400/80 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  
                  {item.imageUrl && (
                    <div className="h-44 rounded-2xl overflow-hidden relative shadow-sm border border-white/80">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.category === 'Circular' ? 'bg-amber-100/90 text-amber-950 border border-amber-200' :
                      item.category === 'Achievement' ? 'bg-emerald-100/90 text-emerald-950 border border-emerald-200' :
                      'bg-indigo-100/90 text-indigo-950 border border-indigo-200'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 text-[11px] font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-indigo-950 leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{item.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/60 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedNewsModal(item)}
                    className="text-xs font-bold text-indigo-950 hover:text-amber-700 flex items-center gap-1 bg-white/80 px-3.5 py-1.5 rounded-full border border-white/80 shadow-2xs"
                  >
                    <span>Read Full Notice</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {item.downloadUrl && (
                    <button
                      onClick={() => {
                        if (item.downloadUrl === '#admissions') setActiveTab('admissions');
                        else if (item.downloadUrl === '#disclosure') onOpenDisclosureModal();
                      }}
                      className="flex items-center gap-1 text-[11px] font-bold bg-amber-400 text-indigo-950 px-3 py-1.5 rounded-full border border-amber-300 hover:bg-amber-300 shadow-2xs"
                    >
                      <Download className="w-3 h-3 text-indigo-950" />
                      <span>Action Link</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* News Detail Popup Modal */}
      {selectedNewsModal && (
        <div className="fixed inset-0 z-50 bg-indigo-950/70 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
          <div className="backdrop-blur-2xl bg-white/90 max-w-2xl w-full rounded-[32px] shadow-2xl border border-white/80 overflow-hidden flex flex-col max-h-[85vh]">
            
            <div className="bg-indigo-950 text-white p-5 flex items-center justify-between border-b border-indigo-900">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-400 text-indigo-950">
                  {selectedNewsModal.category}
                </span>
                <span className="text-xs text-slate-200">{selectedNewsModal.date}</span>
              </div>
              <button
                onClick={() => setSelectedNewsModal(null)}
                className="text-slate-300 hover:text-white p-1 rounded-full text-lg w-8 h-8 flex items-center justify-center hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-slate-800 text-xs sm:text-sm leading-relaxed">
              {selectedNewsModal.imageUrl && (
                <img
                  src={selectedNewsModal.imageUrl}
                  alt={selectedNewsModal.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 object-cover rounded-[24px] border border-white/80 shadow-md"
                />
              )}

              <h3 className="text-xl font-serif font-bold text-indigo-950">{selectedNewsModal.title}</h3>
              <p className="bg-amber-100/80 p-3.5 rounded-2xl border border-amber-200 italic font-medium text-amber-950">
                "{selectedNewsModal.summary}"
              </p>
              <p className="whitespace-pre-line text-slate-700 leading-relaxed">{selectedNewsModal.content}</p>
            </div>

            <div className="bg-slate-100/80 p-4 border-t border-white/80 flex items-center justify-between text-xs backdrop-blur-md">
              <span className="text-slate-500 font-semibold">JSS SMCS Dharwad Official Circular</span>
              <button
                onClick={() => setSelectedNewsModal(null)}
                className="bg-indigo-950 hover:bg-indigo-900 text-white font-bold px-5 py-2 rounded-full shadow-md"
              >
                Close Notice
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
