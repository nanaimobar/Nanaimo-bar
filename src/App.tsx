/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CraftAndProofSection } from './components/CraftAndProofSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import {
  getSeedBookings,
  INITIAL_PROJECTS,
  type BookingRecord,
  type BookingStatus,
  type GalleryProject,
  type ServiceId,
} from './data/landscapingData';

const BOOKINGS_STORAGE_KEY = 'nbl_bookings_v1';
const GALLERY_STORAGE_KEY = 'nbl_gallery_projects_v2';

function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial seed bookings if localStorage is unavailable
  }
  return getSeedBookings();
}

function loadProjects(): GalleryProject[] {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to curated initial projects
  }
  return INITIAL_PROJECTS;
}

export default function App() {
  const [bookings, setBookings] = useState<BookingRecord[]>(loadBookings);
  const [projects, setProjects] = useState<GalleryProject[]>(loadProjects);
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['rock-gravel']);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [projects]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceAndScroll = (serviceId: ServiceId) => {
    setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    scrollToBooking();
  };

  const handleToggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const handleCreateBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleAddProject = (project: GalleryProject) => {
    setProjects((prev) => [project, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#1A261D]">
      <Navbar onBookClick={scrollToBooking} />
      <main>
        <HeroSection onBookEstimate={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectServiceAndScroll} />
        <GallerySection
          projects={projects}
          onAddProject={handleAddProject}
          onBookSimilar={handleSelectServiceAndScroll}
        />
        <CraftAndProofSection />
        <BookingSection
          bookings={bookings}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onCreateBooking={handleCreateBooking}
          onUpdateBookingStatus={handleUpdateBookingStatus}
          onDeleteBooking={handleDeleteBooking}
        />
      </main>
      <Footer />
    </div>
  );
}
