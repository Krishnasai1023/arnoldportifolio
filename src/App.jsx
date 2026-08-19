import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import BookingModal from './components/BookingModal';
import { RESUME_DATA } from './data/resumeData';

export default function App() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleContactClick = () => {
    const footerElement = document.getElementById('contact-section');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0c0d12] text-white flex flex-col font-sans selection:bg-[#ffca78] selection:text-[#2b1a05]">
      {/* Top Floating Glass Header with Book a Call trigger */}
      <Header
        onContactClick={handleContactClick}
        onBookCall={handleOpenBooking}
      />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col">
        {/* Sticky Scroll-Driven Video Zoom Hero */}
        <Hero />

        {/* Unified Projects & Experience Bento-Box Grid ("things i've designed.") */}
        <BentoGrid onSelectCard={(item) => setSelectedCard(item)} />
      </main>

      {/* Massive Bold Call-to-Action Footer */}
      <Footer onBookCall={handleOpenBooking} />

      {/* Interactive Case Study Drawer Modal */}
      <ProjectModal
        item={selectedCard}
        onClose={() => setSelectedCard(null)}
      />

      {/* Cal.com Style Meeting Booking Modal with Gmail / Google Calendar integration */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
