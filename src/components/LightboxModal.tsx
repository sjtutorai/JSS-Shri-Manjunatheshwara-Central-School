import React from 'react';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelectNext: () => void;
  onSelectPrev: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onSelectNext,
  onSelectPrev
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 font-sans animate-fadeIn">
      {/* Close Button */}
      <button
        id="btn-lightbox-close"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        id="btn-lightbox-prev"
        onClick={onSelectPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        id="btn-lightbox-next"
        onClick={onSelectNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Content Container */}
      <div className="max-w-4xl w-full backdrop-blur-2xl bg-indigo-950/80 rounded-[32px] overflow-hidden border border-white/20 shadow-2xl flex flex-col">
        <div className="relative aspect-video bg-black/40 flex items-center justify-center overflow-hidden">
          {item.type === 'video' && item.videoUrl ? (
            <video
              src={item.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={item.imageUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
          <span className="absolute top-4 left-4 bg-amber-400 text-indigo-950 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
            {item.category}
          </span>
        </div>

        <div className="p-6 space-y-2 text-white">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
            <ImageIcon className="w-4 h-4" />
            <span>JSS SMCS Official Campus Gallery</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white">{item.title}</h3>
          <p className="text-sm text-slate-200 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  );
};
