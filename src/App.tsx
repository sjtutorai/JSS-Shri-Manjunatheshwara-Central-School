import React, { useState } from 'react';
import { PageTab, GalleryItem, AdmissionFormState } from './types';
import { GALLERY_ITEMS } from './data/schoolData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppHelpdesk } from './components/WhatsAppHelpdesk';
import { LightboxModal } from './components/LightboxModal';
import { CBSEDisclosureModal } from './components/CBSEDisclosureModal';
import { SuccessModal } from './components/SuccessModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PrincipalPage } from './pages/PrincipalPage';
import { NewsPage } from './pages/NewsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [isDisclosureModalOpen, setIsDisclosureModalOpen] = useState(false);
  const [successModalData, setSuccessModalData] = useState<{
    data: AdmissionFormState | null;
    referenceId: string;
  }>({
    data: null,
    referenceId: ''
  });

  // Lightbox Navigation
  const handleNextLightbox = () => {
    if (!lightboxItem) return;
    const currentIdx = GALLERY_ITEMS.findIndex(item => item.id === lightboxItem.id);
    const nextIdx = (currentIdx + 1) % GALLERY_ITEMS.length;
    setLightboxItem(GALLERY_ITEMS[nextIdx]);
  };

  const handlePrevLightbox = () => {
    if (!lightboxItem) return;
    const currentIdx = GALLERY_ITEMS.findIndex(item => item.id === lightboxItem.id);
    const prevIdx = (currentIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    setLightboxItem(GALLERY_ITEMS[prevIdx]);
  };

  const handleSuccessSubmit = (data: AdmissionFormState, refId: string) => {
    setSuccessModalData({ data, referenceId: refId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4f8] text-slate-800 font-sans selection:bg-amber-300 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Background Decorative Frosted Glow Orbs */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-200/50 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-indigo-200/60 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed top-1/2 left-1/3 w-[400px] h-[400px] bg-amber-100/50 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenDisclosureModal={() => setIsDisclosureModalOpen(true)}
      />

      {/* Main Page Body */}
      <main className="flex-1 relative z-10">
        {activeTab === 'home' && (
          <HomePage
            setActiveTab={setActiveTab}
            onOpenLightbox={(item) => setLightboxItem(item)}
            onOpenDisclosureModal={() => setIsDisclosureModalOpen(true)}
          />
        )}

        {activeTab === 'about' && <AboutPage />}

        {activeTab === 'principal' && <PrincipalPage />}

        {activeTab === 'news' && (
          <NewsPage 
            setActiveTab={setActiveTab}
            onOpenDisclosureModal={() => setIsDisclosureModalOpen(true)}
          />
        )}

        {activeTab === 'admissions' && (
          <AdmissionsPage 
            onSuccessSubmit={handleSuccessSubmit}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage 
            onOpenDisclosureModal={() => setIsDisclosureModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer 
        setActiveTab={setActiveTab}
        onOpenDisclosureModal={() => setIsDisclosureModalOpen(true)}
      />

      {/* Floating WhatsApp Helpdesk */}
      <WhatsAppHelpdesk />

      {/* Lightbox Modal */}
      <LightboxModal
        item={lightboxItem}
        items={GALLERY_ITEMS}
        onClose={() => setLightboxItem(null)}
        onSelectNext={handleNextLightbox}
        onSelectPrev={handlePrevLightbox}
      />

      {/* CBSE Mandatory Disclosure Modal */}
      <CBSEDisclosureModal
        isOpen={isDisclosureModalOpen}
        onClose={() => setIsDisclosureModalOpen(false)}
      />

      {/* Registration Enquiry Success Modal */}
      <SuccessModal
        data={successModalData.data}
        referenceId={successModalData.referenceId}
        onClose={() => setSuccessModalData({ data: null, referenceId: '' })}
      />

    </div>
  );
}
