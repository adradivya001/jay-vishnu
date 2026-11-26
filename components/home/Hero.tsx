'use client';

import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { ScrollReveal, HeadingReveal } from '@/components/motion/MotionReveal';

export default function Hero() {
  return (
    <>
      {/* =========================================================================
          DESKTOP & TABLET HERO (md:block) – 100% UNCHANGED & PRESERVED
          ========================================================================= */}
      <section className="hidden md:flex relative overflow-hidden bg-[#E9DAF9] h-[100dvh] max-h-[100dvh] items-center border-b border-[#D8C2F0] pt-[80px] sm:pt-[84px] lg:pt-[88px] box-border">
        
        {/* Background Image: Doctor on the right with full head and hair visible, slightly reduced size and positioned naturally downward */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none select-none bg-no-repeat"
          style={{
            backgroundImage: "url('/images/dr-bharat-vishnu-hero-perfect.jpg')",
            backgroundPosition: 'right 2% bottom',
            backgroundSize: 'contain',
            maxHeight: 'calc(100dvh - 80px)',
            marginTop: 'auto',
            marginBottom: '0',
          }}
        />

        {/* Smooth continuous blend across the left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#E9DAF9] via-[#E9DAF9]/95 md:via-[#E9DAF9]/80 to-transparent w-full md:w-[65%] lg:w-[56%] pointer-events-none" />

        <div className="w-full px-8 lg:px-12 py-4 lg:py-6 relative z-10">
          <div className="grid grid-cols-12 gap-6 lg:gap-8 items-center">
            
            <div className="col-span-8 lg:col-span-7 xl:col-span-6 flex flex-col justify-center text-left">
              
              {/* 1. Welcome Badge */}
              <ScrollReveal direction="down" delay={0.05}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#D8C2F0] shadow-xs mb-3 sm:mb-4 backdrop-blur-xs">
                  <span className="w-2 h-2 rounded-full bg-[#9163A8] animate-pulse" />
                  <span className="text-xs font-bold tracking-[0.14em] text-[#087F83] uppercase">
                    WELCOME TO JAY VISHNU HOSPITAL
                  </span>
                </div>
              </ScrollReveal>

              {/* 2. Main Hero Heading */}
              <HeadingReveal delay={0.1}>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold leading-[1.16] tracking-tight">
                  <span className="text-[#173B45] block">
                    Expert Care. A Healthier Tomorrow.
                  </span>
                  <span className="text-[#087F83] block mt-1">
                    Your Health Is Our Priority.
                  </span>
                </h1>
              </HeadingReveal>

              {/* 3. Doctor Identification */}
              <ScrollReveal direction="up" delay={0.14}>
                <div className="mt-3.5 sm:mt-4 pb-1 border-l-2 border-[#9163A8] pl-3.5">
                  <h2 className="text-lg sm:text-xl font-bold text-[#173B45] tracking-tight">
                    Dr. Bharat Vishnu Reddy
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-[#087F83] tracking-wide mt-0.5">
                    Consultant Neurologist <span className="text-[#9163A8] mx-1">|</span> JAY VISHNU HOSPITAL
                  </p>
                </div>
              </ScrollReveal>

              {/* 4. Hospital Description */}
              <ScrollReveal direction="up" delay={0.18}>
                <p className="mt-3 sm:mt-3.5 text-[14px] sm:text-[15px] lg:text-[16px] text-[#526773] leading-[1.6] max-w-xl font-normal">
                  Welcome to JAY VISHNU HOSPITAL, Sai Nagar, Anantapur. Established in 2019, we are committed to providing dedicated neurological consultations and compassionate patient care in a safe and comfortable environment.
                </p>
              </ScrollReveal>

              {/* 5. Call-To-Action Buttons */}
              <ScrollReveal direction="up" delay={0.22}>
                <div className="mt-5 sm:mt-6 flex items-center gap-3.5">
                  <Link
                    href="/appointment"
                    className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#087F83] hover:bg-[#076B70] transition-all duration-300 animate-cta-pulse"
                  >
                    <Calendar className="w-4 h-4 text-white" />
                    <span>Book an Appointment</span>
                  </Link>

                  <Link
                    href="/departments"
                    className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-[#087F83] hover:text-[#076B70] bg-white hover:bg-[#F3EFF9] border border-[#65C9BA]/50 hover:border-[#087F83] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 text-[#087F83] group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>

            </div>

            <div className="col-span-4 lg:col-span-5 xl:col-span-6 h-full pointer-events-none" />

          </div>
        </div>
      </section>

      {/* =========================================================================
          MOBILE HERO (md:hidden) – TEXT ON LEFT, DOCTOR ON RIGHT (NO BOX CONTAINER)
          Doctor naturally blended with background without any disalignment or clipping
          ========================================================================= */}
      <section className="md:hidden relative bg-[#E9DAF9] border-b border-[#D8C2F0] overflow-hidden pt-[68px] sm:pt-[76px] pb-6">
        
        {/* UPPER HERO: TEXT ON LEFT (6 COLS), DOCTOR ON RIGHT (6 COLS, UNBOXED & PROMINENT) */}
        <div className="px-4 pt-2 pb-0">
          <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end">
            
            {/* LEFT COLUMN: Welcome Badge & Main Heading */}
            <div className="col-span-6 xs:col-span-6 flex flex-col justify-end text-left pr-1 z-10 pb-2">
              {/* Welcome Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/90 border border-[#D8C2F0] shadow-2xs mb-2 backdrop-blur-xs w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9163A8] animate-pulse" />
                <span className="text-[9px] font-bold tracking-[0.06em] text-[#087F83] uppercase">
                  JAY VISHNU HOSPITAL
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-[17px] xs:text-[19px] sm:text-[21px] font-bold leading-[1.18] tracking-tight">
                <span className="text-[#173B45] block">
                  Expert Care. A Healthier Tomorrow.
                </span>
                <span className="text-[#087F83] block mt-1">
                  Your Health Is Our Priority.
                </span>
              </h1>
            </div>

            {/* RIGHT COLUMN: Doctor Portrait Prominently Enlarged, Complete Hair, Head & Stethoscope Visible without Any Cropping */}
            <div className="col-span-6 xs:col-span-6 relative flex items-end justify-center overflow-visible">
              <div className="relative w-full flex items-end justify-center overflow-visible">
                {/* Soft natural radial glow behind head & shoulders */}
                <div className="absolute inset-0 -top-4 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.7)_0%,rgba(233,218,249,0)_72%)] pointer-events-none" />
                
                <img
                  src="/images/dr-bharat-vishnu-reddy-headroom.png"
                  alt="Dr. Bharat Vishnu Reddy - Consultant Neurologist"
                  className="relative z-10 w-auto max-w-full h-auto max-h-[260px] xs:max-h-[285px] sm:max-h-[305px] object-contain object-bottom select-none pointer-events-none transition-all drop-shadow-[0_10px_22px_rgba(117,66,138,0.22)]"
                />
              </div>
            </div>

          </div>
        </div>

        {/* 2. DOCTOR INFORMATION IN THE LAVENDER AREA BELOW */}
        <div className="px-4 pt-3 pb-1">
          <div className="border-l-3 border-[#9163A8] pl-3 py-0.5">
            <h2 className="text-[17px] xs:text-[18px] font-bold text-[#173B45] tracking-tight leading-snug">
              Dr. Bharat Vishnu Reddy
            </h2>
            <p className="text-[13px] font-semibold text-[#087F83] mt-0.5 tracking-wide">
              Consultant Neurologist <span className="text-[#9163A8] mx-1">|</span> JAY VISHNU HOSPITAL
            </p>
          </div>
        </div>

        {/* 3. HOSPITAL INTRODUCTION */}
        <div className="px-4 pt-3 pb-1">
          <p className="text-[14px] xs:text-[15px] text-[#425866] leading-[1.6] font-normal">
            Welcome to JAY VISHNU HOSPITAL, Sai Nagar, Anantapur. Established in 2019, we are committed to providing dedicated neurological consultations and compassionate patient care in a safe and comfortable environment.
          </p>
        </div>

        {/* 4. CTA BUTTONS */}
        <div className="px-4 pt-4 space-y-2.5">
          {/* Primary Button */}
          <Link
            href="/appointment"
            className="w-full h-[48px] rounded-full text-sm font-bold text-white bg-[#087F83] hover:bg-[#076B70] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(8,127,131,0.25)] animate-cta-pulse"
          >
            <Calendar className="w-4 h-4 text-white shrink-0" />
            <span>Book an Appointment</span>
          </Link>

          {/* Secondary Button */}
          <Link
            href="/departments"
            className="w-full h-[48px] rounded-full text-sm font-bold text-[#087F83] hover:text-[#076B70] bg-white active:scale-[0.98] border border-[#087F83] transition-all flex items-center justify-center gap-2 shadow-2xs"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4 text-[#087F83] shrink-0" />
          </Link>
        </div>

      </section>
    </>
  );
}
