import React from 'react';
import {
  FiDownload,
  FiEye,
  FiTarget,
  FiCode,
  FiPenTool,
  FiMessageSquare,
  FiBriefcase,
  FiTrendingUp,
  FiLayers,
  FiZap,
  FiUsers,
  FiCompass,
  FiArrowRight,
} from 'react-icons/fi';
import { GoGraph } from 'react-icons/go';

const About = () => {
  const resumePath = '/Curriculum Vitae - Njoku Samuel.pdf';

  const focusAreas = [
    { icon: <FiLayers className="h-5 w-5" />, title: 'Start to Finish', description: 'From first sketch to final launch.' },
    { icon: <FiZap className="h-5 w-5" />, title: 'Performance First', description: 'Fast, responsive, and ready to grow.' },
    { icon: <FiUsers className="h-5 w-5" />, title: 'People First', description: 'Design and copy that sounds like a person.' },
    { icon: <FiCompass className="h-5 w-5" />, title: 'Strategic Thinking', description: 'Every choice has a reason behind it.' },
  ];

  const specializations = [
    { icon: <FiCode className="h-5 w-5" />, title: 'Full Stack Development', description: 'MERN stack, Next.js, JavaScript, REST APIs' },
    { icon: <FiPenTool className="h-5 w-5" />, title: 'UI/UX Design', description: 'Figma, Adobe Suite, responsive layouts' },
    { icon: <FiMessageSquare className="h-5 w-5" />, title: 'Strategic Copywriting', description: 'Brand messaging, SEO content, marketing copy' },
    { icon: <GoGraph className="h-5 w-5" />, title: 'Digital Strategy', description: 'Project planning and technical consulting' },
  ];

  const handleDownloadResume = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'Njoku_Samuel_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewResume = (e) => {
    e.preventDefault();
    window.open(resumePath, '_blank');
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
            <span className="h-2 w-2 shrink-0 bg-orange-500" />
            <span className="truncate text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Professional Journey
            </span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            About <span className="text-orange-500">Me</span>
          </h2>

          <div className="mx-auto mt-5 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

          <p className="mx-auto mt-8 hidden max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
            I build things for the web, and I care a lot about how they look and feel.
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          {/* Main grid */}
          <div className="mb-10 grid gap-6 sm:mb-16 sm:gap-8 lg:grid-cols-3">
            {/* Left column */}
            <div className="space-y-6 sm:space-y-8 lg:col-span-2">
              {/* Professional Narrative */}
              <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-5 sm:p-8 lg:p-10">
                <div className="mb-5 flex items-center gap-3 sm:mb-8 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 sm:h-12 sm:w-12">
                    <FiBriefcase className="h-5 w-5 text-orange-500 sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="break-words text-lg font-semibold text-white sm:text-xl lg:text-2xl">
                      Professional Narrative
                    </h3>
                    <p className="mt-0.5 hidden text-sm text-slate-400 sm:block">
                      How I got here and what I actually do
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-l-2 border-orange-500 pl-4 sm:space-y-6 sm:pl-6">
                  <p className="break-words text-sm font-light leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                    I&apos;m a{' '}
                    <span className="font-medium text-white">Full Stack Developer</span> and{' '}
                    <span className="font-medium text-white">Digital Creative</span>. I
                    build websites that work, but I also care about the brand around them,
                    so I usually end up doing both.
                  </p>

                  <p className="hidden break-words text-base font-light leading-relaxed text-slate-300 sm:block sm:text-lg">
                    I&apos;ve worked at{' '}
                    <span className="font-medium text-orange-400">FlamezTech</span> and
                    alongside other creatives and small businesses. That work taught me how
                    to take an idea, plan it out, and actually ship it, even when things get
                    messy along the way.
                  </p>
                </div>
              </div>

              {/* Focus Areas */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="group rounded-[3px] border border-slate-800 bg-slate-900 p-3.5 transition-colors duration-200 hover:border-orange-500/60 sm:p-5"
                  >
                    <div className="flex items-start gap-2.5 sm:gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500 sm:h-10 sm:w-10">
                        {area.icon}
                      </div>
                      {/* min-w-0 is crucial here so the flex child can shrink */}
                      <div className="min-w-0 flex-1">
                        <h4 className="break-words text-[11px] font-semibold uppercase leading-tight tracking-[0.08em] text-white sm:text-sm sm:tracking-[0.14em]">
                          {area.title}
                        </h4>
                        <p className="mt-1.5 hidden text-sm font-light leading-relaxed text-slate-400 sm:block">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-6 sm:space-y-8">
              {/* Core Disciplines */}
              <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-3 sm:mb-6">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 sm:h-10 sm:w-10">
                    <FiTarget className="h-4 w-4 text-orange-500 sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="min-w-0 break-words text-base font-semibold text-white sm:text-lg">
                    Core Disciplines
                  </h3>
                </div>

                <div className="space-y-2">
                  {specializations.map((spec) => (
                    <div
                      key={spec.title}
                      className="group rounded-[3px] border border-slate-800 bg-slate-950 p-3 transition-colors duration-200 hover:border-orange-500/60 sm:p-4"
                    >
                      <div className="flex items-center gap-3 sm:items-start sm:gap-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-900 text-orange-500 sm:h-11 sm:w-11">
                          {spec.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="break-words text-[13px] font-semibold leading-tight text-white sm:mb-1 sm:text-sm">
                            {spec.title}
                          </h4>
                          <p className="mt-0.5 hidden text-xs font-light leading-relaxed text-slate-400 sm:block">
                            {spec.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resume Actions */}
              <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 sm:h-10 sm:w-10">
                    <FiTrendingUp className="h-4 w-4 text-orange-500 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="break-words text-base font-semibold text-white sm:text-lg">
                      Career Documentation
                    </h3>
                    <p className="mt-0.5 hidden text-sm font-light text-slate-400 sm:block">
                      The long version, if you want it
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  <button
                    onClick={handleDownloadResume}
                    className="flex w-full items-center justify-center rounded-[3px] bg-orange-500 px-3 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600 sm:px-4 sm:py-3"
                  >
                    <FiDownload className="mr-2 h-4 w-4 shrink-0 sm:mr-3" />
                    <span className="truncate">Download CV (PDF)</span>
                  </button>

                  <button
                    onClick={handleViewResume}
                    className="group flex w-full items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white sm:px-4 sm:py-3"
                  >
                    <FiEye className="mr-2 h-4 w-4 shrink-0 sm:mr-3" />
                    <span className="truncate">Preview Document</span>
                    <FiArrowRight className="ml-2 hidden h-4 w-4 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dual Perspective — hidden on mobile */}
          <div className="hidden gap-8 md:grid lg:grid-cols-2">
            {/* Technical */}
            <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-8 transition-colors duration-200 hover:border-orange-500/60">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950">
                  <FiCode className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    Technical Philosophy
                  </h3>
                  <p className="mt-1 text-sm font-light text-slate-400">
                    Building things the right way
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-light leading-relaxed text-slate-300">
                  I like writing code that stays clean and easy to come back to later. I
                  work on both the frontend and the backend, so I care about the whole
                  picture: how a site looks, how it feels to use, and what is going on
                  behind the scenes.
                </p>
                <p className="font-light leading-relaxed text-slate-300">
                  I&apos;ve also worked with teams like{' '}
                  <span className="font-medium text-white">Truly One Tech</span> and{' '}
                  <span className="font-medium text-white">Jodna Tech</span>. Those projects
                  taught me a lot about turning different ideas into something that actually
                  works.
                </p>
              </div>
            </div>

            {/* Creative */}
            <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-8 transition-colors duration-200 hover:border-orange-500/60">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950">
                  <FiPenTool className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    Creative Approach
                  </h3>
                  <p className="mt-1 text-sm font-light text-slate-400">
                    Design with purpose
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-light leading-relaxed text-slate-300">
                  Good design is not just about making things look nice. It is about making
                  them easy to understand and easy to use, even for someone seeing them for
                  the first time.
                </p>
                <p className="font-light leading-relaxed text-slate-300">
                  I pay attention to the small things: colour, type, and the way people move
                  through a page. If it looks good but feels confusing, then it is not
                  finished yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;