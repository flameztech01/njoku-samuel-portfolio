import React, { useState, useEffect } from 'react';
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiX,
} from 'react-icons/fi';
import { FaBehance, FaDribbble } from 'react-icons/fa';

const Hero = () => {
  const [showImage, setShowImage] = useState(false);

  // Lock body scroll + close on ESC when portrait panel is open
  useEffect(() => {
    document.body.style.overflow = showImage ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setShowImage(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [showImage]);

  const socialPlatforms = [
    { name: 'LinkedIn', icon: <FiLinkedin className="h-4 w-4" />, url: 'https://www.linkedin.com/in/samuel-njoku-a43153389/' },
    { name: 'GitHub', icon: <FiGithub className="h-4 w-4" />, url: 'https://github.com/flameztech01' },
    { name: 'Dribbble', icon: <FaDribbble className="h-4 w-4" />, url: 'https://dribbble.com/samuel-njoku' },
    { name: 'Behance', icon: <FaBehance className="h-4 w-4" />, url: 'https://www.behance.net/samuelnjoku3' },
    { name: 'Twitter', icon: <FiTwitter className="h-4 w-4" />, url: 'https://x.com/flameztech01' },
  ];

  const skills = [{ name: 'MERN Stack' }, { name: 'UI/UX Design' }, { name: 'Graphic Design' }];

  return (
    /*
      KEY CHANGE: `h-[100svh]` (small viewport height) instead of `min-h-screen`.
      - `svh` = the smallest viewport height (URL bar visible), so the hero always
        fits the screen even when mobile browser chrome is showing.
      - `h-screen` first as a fallback for browsers that don't support svh.
      - `overflow-hidden` guarantees no accidental scroll.
    */
    <section className="relative h-screen w-full overflow-hidden bg-slate-950 text-white [height:100svh]">
      {/* ---------- Background image + black overlay ---------- */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-transparent" />
        <div className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-orange-500/10 blur-[120px]" />
      </div>

      {/* Thin top hairline accent */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      {/* ---------- Foreground content ---------- */}
      {/*
        `h-full` + `flex-col justify-between` = the inner container fills
        the viewport and pins the top row to the top, bottom block to the bottom.
        `shrink-0` on both rows prevents flex from squashing content on short screens.
      */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-5 pb-4 pt-14 sm:px-8 sm:pb-10 sm:pt-20 lg:px-10 lg:pb-12 lg:pt-24">
        {/* Top row: location tag (desktop) + portrait trigger (mobile) */}
        <div className="flex shrink-0 items-start justify-end gap-4">
          <div className="hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400 lg:flex">
            <span className="h-2 w-2 bg-orange-500" />
            Rivers · Nigeria · WAT
          </div>

          {/* Mobile-only portrait trigger, kept out of the bottom stack */}
          <button
            type="button"
            onClick={() => setShowImage(true)}
            aria-label="View portrait"
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-slate-700/80 bg-black/40 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200 backdrop-blur-sm transition-colors hover:border-orange-500 hover:text-orange-400 lg:hidden"
          >
            Portrait
            <FiArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom content — anchored bottom-left on every screen size */}
        <div className="flex shrink-0 items-end justify-between gap-6 sm:gap-10">
          {/* Left text block */}
          <div className="flex w-full max-w-2xl flex-col">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-orange-500 sm:mb-4 sm:text-xs">
              Full Stack Developer &amp; Digital Creative
            </p>

            <h1 className="text-[2.5rem] font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Njoku Samuel
            </h1>

            <div className="mt-4 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

            {/* Long intro — tablet/desktop only */}
            <p className="mt-5 hidden max-w-xl text-sm font-light leading-relaxed text-slate-300 sm:block sm:text-base lg:text-lg">
              I build websites and digital products that look good, work well, and solve
              real problems. I enjoy combining creativity and technology to turn ideas
              into something people can actually use and connect with.
            </p>

            {/* Short intro — mobile only, fits in the viewport */}
            <p className="mt-3 max-w-[18rem] text-[13px] font-light leading-relaxed text-slate-300 sm:hidden">
              I build fast, clean websites and digital products that solve real problems.
            </p>

            {/* Skills — hidden on mobile to keep the bottom clean */}
            <div className="mt-5 hidden flex-wrap gap-2 sm:mt-6 sm:flex">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-[3px] border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300 backdrop-blur-sm sm:text-xs"
                >
                  {skill.name}
                </span>
              ))}
            </div>

            {/* Socials: order-7 mobile, order-8 sm+ */}
            <div className="order-7 mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 sm:order-8 sm:mt-8">
              <div className="flex items-center gap-1">
                {socialPlatforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Connect on ${platform.name}`}
                    title={platform.name}
                    className="rounded-[3px] border border-transparent p-2 text-slate-400 transition-colors duration-200 hover:border-slate-700 hover:bg-slate-900/70 hover:text-orange-400"
                  >
                    {platform.icon}
                  </a>
                ))}
              </div>

              <span className="hidden h-4 w-px bg-slate-800 sm:block" />

              {/* Email + location hidden on mobile */}
              <a
                href="mailto:njokusamuel2005@gmail.com"
                className="hidden items-center gap-2 text-xs text-slate-400 transition-colors hover:text-orange-400 sm:inline-flex sm:text-sm"
              >
                <HiOutlineMail className="h-4 w-4" />
                njokusamuel2005@gmail.com
              </a>

              <span className="hidden h-4 w-px bg-slate-800 lg:block" />

              <span className="hidden items-center gap-2 text-xs text-slate-400 sm:inline-flex sm:text-sm">
                <HiOutlineLocationMarker className="h-4 w-4" />
                Rivers, Nigeria
              </span>
            </div>

            {/* CTAs: order-8 mobile (very bottom), order-7 sm+ (above socials) */}
            <div className="order-8 mt-4 flex flex-col gap-2.5 sm:order-7 sm:mt-8 sm:flex-row sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600 sm:py-3"
              >
                Start a Project
                <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 rounded-[3px] border border-slate-700 bg-black/40 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-sm transition-colors duration-200 hover:border-orange-500/60 hover:text-white sm:py-3"
              >
                View Portfolio
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Desktop portrait button */}
          <div className="hidden shrink-0 lg:block">
            <button
              type="button"
              onClick={() => setShowImage(true)}
              aria-label="View portrait"
              className="group flex items-center gap-4 rounded-[3px] border border-slate-700 bg-black/50 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-orange-500"
            >
              <div className="text-right">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400 transition-colors group-hover:text-orange-400">
                  View
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-200">
                  Portrait
                </div>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-[3px] bg-orange-500 text-slate-950 transition-transform duration-300 group-hover:translate-x-1">
                <FiArrowRight className="h-5 w-5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Portrait reveal backdrop ---------- */}
      <div
        onClick={() => setShowImage(false)}
        className={`fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm transition-opacity duration-500 ${
          showImage ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* ---------- Portrait reveal panel ---------- */}
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full max-w-md border-l border-slate-800 bg-slate-900 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showImage ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!showImage}
      >
        <div className="relative h-full w-full">
          <img
            src="/me.png"
            alt="Njoku Samuel, Full Stack Developer and Digital Creative"
            className="h-full w-full object-cover"
            loading="eager"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />

          <div className="absolute left-0 right-0 top-0 flex items-center justify-between border-b border-white/10 px-5 py-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-300">
              Njoku Samuel
            </span>
            <button
              type="button"
              onClick={() => setShowImage(false)}
              aria-label="Close portrait"
              className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-slate-700 bg-black/60 text-slate-200 transition-colors hover:border-orange-500 hover:text-orange-400"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="h-px w-12 bg-orange-500" />
            <p className="mt-4 text-2xl font-semibold text-white">Njoku Samuel</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Full Stack Developer · Digital Creative
            </p>
          </div>
        </div>
      </aside>

      {/* Global smooth scroll */}
      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>
    </section>
  );
};

export default Hero;