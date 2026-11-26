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
          MOBILE HERO (md:hidden) – INTEGRATED CENTER DOCTOR BACKGROUND & COMPACT FLOW
          ========================================================================= */}
      <section className="md:hidden relative bg-[#E9DAF9] border-b border-[#D8C2F0] overflow-hidden pt-[64px] sm:pt-[72px] pb-6">
        
        {/* INTEGRATED CENTER DOCTOR: Compact, centered behind content with natural lavender fade */}
        <div className="relative w-full h-[220px] xs:h-[240px] flex justify-center items-end overflow-hidden">
          {/* Subtle radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.75)_0%,rgba(233,218,249,0)_70%)] pointer-events-none" />

          {/* Centered Doctor Cutout: Cleanly proportioned, fully visible, not oversized */}
          <img
            src="/images/dr-bharat-vishnu-reddy-cutout-raw.png"
            alt="Dr. Bharat Vishnu Reddy - Jay Vishnu Hospital"
            className="relative z-10 h-full max-h-[235px] w-auto object-contain object-bottom drop-shadow-[0_8px_18px_rgba(117,66,138,0.2)] select-none pointer-events-none"
          />

          {/* Smooth bottom blend into content area */}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FAF5FC] to-transparent z-20 pointer-events-none" />
        </div>

        {/* HERO CONTENT: COMPACT & BALANCED (NO HARSH CUTOFFS OR OVERLAPS) */}
        <div className="relative z-20 bg-[#FAF5FC] px-4 pt-2.5 pb-6 text-center flex flex-col items-center">
          
          {/* Welcome Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-[#D8C2F0] shadow-2xs mb-2 backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9163A8] animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.08em] text-[#087F83] uppercase">
              WELCOME TO JAY VISHNU HOSPITAL
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-[22px] xs:text-[24px] font-bold leading-[1.2] tracking-tight">
            <span className="text-[#173B45] block">
              Expert Care. A Healthier Tomorrow.
            </span>
            <span className="text-[#087F83] block mt-0.5">
              Your Health Is Our Priority.
            </span>
          </h1>

          {/* Doctor Information Capsule */}
          <div className="mt-2 py-1 px-3 rounded-xl bg-white border border-[#EAE2F3] shadow-2xs inline-block max-w-[95%]">
            <h2 className="text-[15px] xs:text-[16px] font-bold text-[#173B45] tracking-tight">
              Dr. Bharat Vishnu Reddy
            </h2>
            <p className="text-[12px] font-semibold text-[#087F83] mt-0.5 tracking-wide">
              Consultant Neurologist <span className="text-[#9163A8] mx-1">|</span> JAY VISHNU HOSPITAL
            </p>
          </div>

          {/* Introductory Description */}
          <p className="mt-2.5 text-[13px] xs:text-[14px] text-[#4A5568] leading-[1.5] font-normal px-2 max-w-sm">
            Welcome to JAY VISHNU HOSPITAL, Sai Nagar, Anantapur. Established in 2019, we are committed to providing dedicated neurological consultations and compassionate patient care in a safe and comfortable environment.
          </p>

          {/* Appointment CTA Buttons */}
          <div className="w-full max-w-xs mt-4 space-y-2.5">
            {/* Primary Button */}
            <Link
              href="/appointment"
              className="w-full h-[46px] rounded-full text-xs xs:text-sm font-bold text-white bg-[#087F83] hover:bg-[#076B70] active:scale-[0.98] transition-all flex items-center justify-center gap-2 animate-cta-pulse"
            >
              <Calendar className="w-4 h-4 text-white shrink-0" />
              <span>Book an Appointment</span>
            </Link>

            {/* Secondary Button */}
            <Link
              href="/departments"
              className="w-full h-[46px] rounded-full text-xs xs:text-sm font-bold text-[#087F83] hover:text-[#076B70] bg-white active:scale-[0.98] border border-[#087F83] transition-all flex items-center justify-center gap-2 shadow-2xs"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-[#087F83] shrink-0" />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
