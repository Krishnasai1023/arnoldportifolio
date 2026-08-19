import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Clock,
  Video,
  Globe,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Mail,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export default function BookingModal({ isOpen, onClose }) {
  // Current calendar state
  const [selectedDate, setSelectedDate] = useState(19);
  const [selectedMonth, setSelectedMonth] = useState('August');
  const [selectedYear, setSelectedYear] = useState(2026);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00pm');
  const [is24Hour, setIs24Hour] = useState(false);
  const [isOverlayOn, setIsOverlayOn] = useState(false);
  const [timezone, setTimezone] = useState('Asia/Kolkata');

  // Days of current month view
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  // Time slots matching screenshot + standard slots
  const timeSlots12h = [
    '09:45pm',
    '10:00pm',
    '10:15pm',
    '10:30pm',
    '10:45pm',
    '11:00am',
    '02:30pm',
    '04:00pm',
    '05:30pm',
  ];

  const timeSlots24h = [
    '21:45',
    '22:00',
    '22:15',
    '22:30',
    '22:45',
    '11:00',
    '14:30',
    '16:00',
    '17:30',
  ];

  const currentSlots = is24Hour ? timeSlots24h : timeSlots12h;

  // Calendar dates matrix for August 2026 (Aug 1 is Saturday)
  const calendarGrid = [
    { day: null },
    { day: null },
    { day: null },
    { day: null },
    { day: null },
    { day: null },
    { day: 1, available: false },
    { day: 2, available: false },
    { day: 3, available: false },
    { day: 4, available: false },
    { day: 5, available: false },
    { day: 6, available: false },
    { day: 7, available: false },
    { day: 8, available: true },
    { day: 9, available: false },
    { day: 10, available: false },
    { day: 11, available: false },
    { day: 12, available: false },
    { day: 13, available: false },
    { day: 14, available: false },
    { day: 15, available: true },
    { day: 16, available: false },
    { day: 17, available: false },
    { day: 18, available: false },
    { day: 19, available: true, active: true },
    { day: 20, available: false },
    { day: 21, available: false },
    { day: 22, available: true },
    { day: 23, available: false },
    { day: 24, available: true },
    { day: 25, available: false },
    { day: 26, available: true },
    { day: 27, available: false },
    { day: 28, available: false },
    { day: 29, available: true },
    { day: 30, available: false },
    { day: 31, available: true },
  ];

  // Format chosen date label (e.g., "Wed 19th")
  const getSelectedDayName = () => {
    return 'Wed 19th';
  };

  const fullDateFormatted = `${selectedMonth} ${selectedDate}, ${selectedYear} at ${selectedTimeSlot} (${timezone})`;

  // Handler: Open Gmail with prefilled meeting details
  const handleScheduleWithGmail = () => {
    const subject = encodeURIComponent(
      `15 Min Meeting Request: Arnold Munigeti & Client (${selectedMonth} ${selectedDate}, ${selectedYear} at ${selectedTimeSlot})`
    );
    const body = encodeURIComponent(
      `Hi Arnold,\n\nI would like to schedule a 15-minute consultation with you.\n\n📅 Date & Time: ${fullDateFormatted}\n📍 Meeting Platform: Google Meet\n🎯 Topic: Space Planning / AutoCAD Drafting / Structural Estimation\n\nLooking forward to speaking with you!\n\nBest regards,\n`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${RESUME_DATA.personal.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
  };

  // Handler: Open Google Calendar with pre-populated event details
  const handleAddToGoogleCalendar = () => {
    // 2026-08-19 22:00 to 22:15 UTC equivalent or ISO
    const eventTitle = encodeURIComponent(`15 Min Meeting with Arnold Munigeti`);
    const details = encodeURIComponent(
      `15 Min Discovery & Civil Engineering Consultation with Arnold Munigeti.\nPlatform: Google Meet\nContact: ${RESUME_DATA.personal.email} | ${RESUME_DATA.personal.phone}`
    );
    const location = encodeURIComponent(`Google Meet`);
    // August 19, 2026 (approx 16:30 UTC for 22:00 IST)
    const dates = `20260819T163000Z/20260819T164500Z`;
    const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=${dates}&details=${details}&location=${location}&add=${RESUME_DATA.personal.email}`;
    window.open(calUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#111111] text-white rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-10 flex flex-col my-auto"
        >
          {/* Top Bar matching screenshot */}
          <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/10 bg-[#161616]">
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Cal.com Scheduling Integration</span>
            </div>

            <div className="flex items-center gap-4">
              {/* Overlay my calendar toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsOverlayOn(!isOverlayOn)}
                  className={`w-8 h-4 rounded-full transition-colors relative flex items-center px-0.5 ${
                    isOverlayOn ? 'bg-white' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full transition-transform ${
                      isOverlayOn ? 'translate-x-4 bg-black' : 'translate-x-0 bg-white'
                    }`}
                  />
                </button>
                <span className="text-xs text-white/70 hidden sm:inline">
                  Overlay my calendar
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                title="Close"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Main 3-Column Cal.com Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Left Panel: Meeting Info */}
            <div className="md:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Host Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold text-sm text-[#ffca78]">
                    AM
                  </div>
                  <div>
                    <p className="text-xs text-white/60 font-sans">Arnold Munigeti</p>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      15 Min Meeting
                    </h3>
                  </div>
                </div>

                {/* Meeting Meta details */}
                <div className="space-y-2.5 pt-2 text-xs text-white/70 font-sans">
                  <div className="flex items-center gap-2.5">
                    <CheckSquare className="size-4 text-white/50" />
                    <span>Requires confirmation</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="size-4 text-white/50" />
                    <span>15m duration</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-white/90">
                    <div className="w-4 h-4 rounded flex items-center justify-center bg-emerald-500/20 text-emerald-400">
                      <Video className="size-3" />
                    </div>
                    <span className="font-medium text-emerald-400">Google Meet</span>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <Globe className="size-4 text-white/50" />
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="bg-transparent text-white/70 hover:text-white border-none text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="Asia/Kolkata" className="bg-[#1a1a1a]">Asia/Kolkata (IST)</option>
                      <option value="America/New_York" className="bg-[#1a1a1a]">America/New_York (EST)</option>
                      <option value="Europe/London" className="bg-[#1a1a1a]">Europe/London (GMT)</option>
                      <option value="Asia/Dubai" className="bg-[#1a1a1a]">Asia/Dubai (GST)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Selection Summary */}
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                <p className="text-[11px] text-[#ffca78] font-mono font-medium">
                  SELECTED TIME
                </p>
                <p className="text-xs font-semibold text-white">
                  {fullDateFormatted}
                </p>
              </div>
            </div>

            {/* Middle Panel: Calendar Grid */}
            <div className="md:col-span-5 p-6 sm:p-7 space-y-5">
              {/* Calendar Month Header */}
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm text-white">
                  {selectedMonth} {selectedYear}
                </h4>
                <div className="flex items-center gap-1 text-white/60">
                  <button className="p-1 hover:text-white hover:bg-white/10 rounded">
                    <ChevronLeft className="size-4" />
                  </button>
                  <button className="p-1 hover:text-white hover:bg-white/10 rounded">
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Day Name Columns */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-white/40">
                {daysOfWeek.map((day) => (
                  <div key={day} className="py-1">
                    {day}
                  </div>
                ))}
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-7 gap-1.5 text-xs text-center">
                {calendarGrid.map((item, index) => {
                  if (!item.day) {
                    return <div key={`empty-${index}`} className="p-2" />;
                  }

                  const isSelected = item.day === selectedDate;
                  const isAvailable = item.available;

                  return (
                    <button
                      key={`day-${index}`}
                      onClick={() => setSelectedDate(item.day)}
                      className={`h-9 w-full rounded-lg flex flex-col items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-white text-black font-bold shadow-lg scale-105'
                          : isAvailable
                          ? 'bg-[#222222] text-white hover:bg-[#333333]'
                          : 'text-white/30 hover:text-white/60'
                      }`}
                    >
                      <span>{item.day}</span>
                      {isSelected && (
                        <span className="w-1 h-1 rounded-full bg-black mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Time Slots & Direct Gmail/Calendar Actions */}
            <div className="md:col-span-3 p-6 sm:p-7 flex flex-col justify-between space-y-4 bg-[#141414]">
              <div className="space-y-3">
                {/* Header with selected day and 12h/24h toggle */}
                <div className="flex items-center justify-between pb-1">
                  <span className="text-xs font-semibold text-white">
                    {getSelectedDayName()}
                  </span>

                  {/* 12h / 24h Toggle */}
                  <div className="flex items-center p-0.5 bg-white/10 rounded-md text-[10px] font-mono">
                    <button
                      onClick={() => setIs24Hour(false)}
                      className={`px-1.5 py-0.5 rounded ${
                        !is24Hour ? 'bg-white/20 text-white font-bold' : 'text-white/50'
                      }`}
                    >
                      12h
                    </button>
                    <button
                      onClick={() => setIs24Hour(true)}
                      className={`px-1.5 py-0.5 rounded ${
                        is24Hour ? 'bg-white/20 text-white font-bold' : 'text-white/50'
                      }`}
                    >
                      24h
                    </button>
                  </div>
                </div>

                {/* Slots List */}
                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
                  {currentSlots.map((slot) => {
                    const isSelected = slot === selectedTimeSlot;
                    return (
                      <button
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-medium text-center border transition-all ${
                          isSelected
                            ? 'bg-[#ffca78] text-[#2b1a05] border-[#ffca78] font-bold shadow-md'
                            : 'bg-transparent text-white/80 border-white/10 hover:border-white/30 hover:bg-white/5'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Gmail & Google Calendar Booking Triggers */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                {/* Primary: Schedule in Gmail with exact time */}
                <button
                  onClick={handleScheduleWithGmail}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white hover:bg-white/90 text-black font-semibold text-xs transition-all shadow-md group"
                >
                  <Mail className="size-3.5 text-red-600" />
                  <span>Confirm with Gmail</span>
                  <ExternalLink className="size-3 text-black/50 group-hover:translate-x-0.5" />
                </button>

                {/* Secondary: Add to Google Calendar */}
                <button
                  onClick={handleAddToGoogleCalendar}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-medium text-xs border border-white/10 transition-all"
                >
                  <CalendarIcon className="size-3.5 text-blue-400" />
                  <span>Add to Google Calendar</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Watermark matching Cal.com screenshot */}
          <div className="py-3 px-6 bg-[#0d0d0d] border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 font-mono">
            <span>Direct invite sent to {RESUME_DATA.personal.email}</span>
            <span className="font-semibold text-white/60 tracking-wider">
              Cal.com
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
