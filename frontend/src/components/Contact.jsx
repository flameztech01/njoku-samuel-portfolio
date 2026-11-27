import React from 'react';
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiSend,
  FiArrowRight,
  FiMessageSquare,
  FiCalendar,
} from 'react-icons/fi';

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Single hairline top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
            <FiMessageSquare className="h-3 w-3 text-orange-500" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Get In Touch
            </span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s <span className="text-orange-500">Connect</span>
          </h2>

          <div className="mx-auto mt-5 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

          {/* Subtitle: tablet and desktop only */}
          <p className="mx-auto mt-8 hidden max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
            If you have something you want to build, I would like to hear about it.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mb-10 grid grid-cols-1 gap-3 sm:mb-16 sm:gap-6 md:grid-cols-3">
          {/* Phone Card */}
          <div className="group flex items-center gap-4 rounded-[3px] border border-slate-800 bg-slate-900 p-4 text-left transition-colors duration-200 hover:border-orange-500/60 sm:flex-col sm:p-8 sm:text-center">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500 sm:mx-auto sm:mb-6 sm:h-16 sm:w-16">
              <FiPhone className="h-5 w-5 sm:h-7 sm:w-7" />
            </div>

            <div className="min-w-0 flex-1 sm:flex-none">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Direct Call
              </span>
              <p className="mt-1 text-lg font-semibold text-white sm:mt-2 sm:text-2xl">
                08058586759
              </p>

              <a
                href="tel:08058586759"
                className="group/link mt-1 inline-flex items-center text-sm font-semibold text-slate-200 transition-colors duration-200 hover:text-orange-400 sm:mt-6 sm:self-center"
              >
                Call Now
                <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="group flex items-center gap-4 rounded-[3px] border border-slate-800 bg-slate-900 p-4 text-left transition-colors duration-200 hover:border-orange-500/60 sm:flex-col sm:p-8 sm:text-center">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500 sm:mx-auto sm:mb-6 sm:h-16 sm:w-16">
              <FiMail className="h-5 w-5 sm:h-7 sm:w-7" />
            </div>

            <div className="min-w-0 flex-1 sm:flex-none">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Email Address
              </span>
              <a
                href="mailto:njokusamuel2005@gmail.com"
                className="mt-1 block break-all text-sm font-semibold text-white transition-colors duration-200 hover:text-orange-400 sm:mt-2 sm:text-base"
              >
                njokusamuel2005@gmail.com
              </a>

              <a
                href="mailto:njokusamuel2005@gmail.com"
                className="group/link mt-1 inline-flex items-center text-sm font-semibold text-slate-200 transition-colors duration-200 hover:text-orange-400 sm:mt-6 sm:self-center"
              >
                Send Email
                <FiSend className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="group flex items-center gap-4 rounded-[3px] border border-slate-800 bg-slate-900 p-4 text-left transition-colors duration-200 hover:border-orange-500/60 sm:flex-col sm:p-8 sm:text-center">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500 sm:mx-auto sm:mb-6 sm:h-16 sm:w-16">
              <FiMapPin className="h-5 w-5 sm:h-7 sm:w-7" />
            </div>

            <div className="min-w-0 flex-1 sm:flex-none">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Based In
              </span>
              <p className="mt-1 text-lg font-semibold text-white sm:mt-2 sm:text-xl">
                Rivers State
              </p>
              <p className="mt-0.5 text-sm font-light text-slate-400 sm:mt-1">
                Port Harcourt, Nigeria
              </p>

              <a
                href="https://maps.google.com/?q=Port+Harcourt,Rivers+State"
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-1 inline-flex items-center text-sm font-semibold text-slate-200 transition-colors duration-200 hover:text-orange-400 sm:mt-6 sm:self-center"
              >
                View Location
                <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Working Together block */}
        <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:p-12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 text-center sm:mb-10">
              <h3 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
                Working <span className="text-orange-500">Together</span>
              </h3>
              <div className="mx-auto mt-4 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />
            </div>

            {/* Info cards: tablet and desktop only */}
            <div className="hidden gap-6 md:grid md:grid-cols-2">
              {/* Availability */}
              <div className="rounded-[3px] border border-slate-800 bg-slate-950 p-6 transition-colors duration-200 hover:border-orange-500/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-900 text-orange-500">
                    <FiCalendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-white">
                      Availability
                    </h4>
                    <p className="text-sm font-light leading-relaxed text-slate-400">
                      I take on a few projects at a time so each one gets proper
                      attention. Reach out and we can talk through timing and what you
                      need.
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="rounded-[3px] border border-slate-800 bg-slate-950 p-6 transition-colors duration-200 hover:border-orange-500/60">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-900 text-orange-500">
                    <FiSend className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-white">
                      Response Time
                    </h4>
                    <p className="text-sm font-light leading-relaxed text-slate-400">
                      I usually reply within a day on weekdays. If it is urgent, just
                      call the number above instead of waiting on email.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 text-center sm:mt-10 sm:border-t sm:border-slate-800 sm:pt-8">
              {/* Paragraph: tablet and desktop only */}
              <p className="mx-auto mb-6 hidden max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:mb-8 sm:block sm:text-base">
                If you have a project in mind, or just want to talk an idea through, I am
                happy to help.
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <a
                  href="mailto:njokusamuel2005@gmail.com"
                  className="group inline-flex items-center justify-center rounded-[3px] bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600 sm:min-w-[200px] sm:px-8 sm:py-4"
                >
                  <FiMail className="mr-2 h-4 w-4 sm:mr-3" />
                  Send Message
                </a>

                <a
                  href="tel:08058586759"
                  className="group inline-flex items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 px-6 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white sm:min-w-[200px] sm:px-8 sm:py-4"
                >
                  <FiPhone className="mr-2 h-4 w-4 sm:mr-3" />
                  Call Directly
                </a>
              </div>

              {/* Bottom note: tablet and desktop only */}
              <p className="mt-6 hidden text-xs font-light uppercase tracking-[0.18em] text-slate-500 sm:block">
                Looking forward to hearing about your project
              </p>
            </div>
          </div>
        </div>

        {/* Final note */}
        <div className="mt-6 text-center sm:mt-8">
          <p className="text-[10px] font-light uppercase tracking-[0.18em] text-slate-500 sm:text-xs">
            Connect on{' '}
            <a
              href="https://www.linkedin.com/in/samuel-njoku-a43153389/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 transition-colors duration-200 hover:text-orange-400"
            >
              LinkedIn
            </a>{' '}
            for professional updates
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;