import React, { useState } from 'react';
import { useUserMessageMutation } from '../slices/userApiSlice';
import { toast } from 'react-toastify';
import {
  FiSend,
  FiClock,
  FiLock,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiLoader,
  FiAlertCircle,
} from 'react-icons/fi';

const Form = () => {
  const [userMessage, { isLoading, error }] = useUserMessageMutation();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await userMessage(formData).unwrap();
      toast.success('Message Sent Successfully');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      toast.error(
        error?.data?.message || error.error || 'Failed to send message'
      );
    }
  };

  const fieldClass =
    'w-full rounded-[3px] border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none transition-colors duration-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 sm:px-4 sm:py-3';

  const labelClass =
    'mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:mb-2 sm:text-[11px]';

  return (
    <section className="relative overflow-hidden bg-slate-950 py-14 text-white sm:py-16 lg:py-24">
      {/* Single hairline top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="lg:sticky lg:top-8">
            <div className="space-y-5 sm:space-y-8">
              <div className="inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5">
                <FiMessageSquare className="h-3 w-3 text-orange-500" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                  Direct Message
                </span>
              </div>

              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Send a <span className="text-orange-500">Message</span>
              </h2>

              <div className="h-px w-12 bg-orange-500 sm:w-16" />

              {/* Short version for mobile, longer for desktop */}
              <p className="text-sm font-light leading-relaxed text-slate-400 sm:hidden">
                Tell me what you are working on. I read every message myself and reply
                with a real answer.
              </p>
              <p className="hidden text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
                Tell me a bit about what you are working on, what you need, and any
                deadlines you have in mind. I read every message myself and get back with
                a real answer, not a template.
              </p>

              {/* Info items: tablet and desktop only */}
              <div className="hidden space-y-4 pt-4 sm:block">
                <div className="flex items-start gap-4 rounded-[3px] border border-slate-800 bg-slate-900 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500">
                    <FiClock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Response within 24 hours
                    </p>
                    <p className="mt-0.5 text-xs font-light text-slate-400">
                      Usually much sooner on weekdays
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[3px] border border-slate-800 bg-slate-900 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500">
                    <FiLock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Kept private
                    </p>
                    <p className="mt-0.5 text-xs font-light text-slate-400">
                      Your details stay between us
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-5 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Name Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    <span className="inline-flex items-center gap-2">
                      <FiUser className="h-3.5 w-3.5 text-orange-500" />
                      First Name *
                    </span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="First name"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    <span className="inline-flex items-center gap-2">Last Name *</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder="Last name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <FiMail className="h-3.5 w-3.5 text-orange-500" />
                    Email Address *
                  </span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className={labelClass}>
                  <span>Subject *</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={fieldClass}
                  placeholder="What is this about?"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  <span className="inline-flex items-center gap-2">
                    <FiMessageSquare className="h-3.5 w-3.5 text-orange-500" />
                    Message *
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`${fieldClass} resize-none`}
                  placeholder="Share the project, timeline, and anything you need..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 sm:py-3.5"
              >
                {isLoading ? (
                  <>
                    <FiLoader className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Form note: simplified on mobile */}
              <div className="border-t border-slate-800 pt-3 text-center sm:pt-4">
                <p className="hidden text-[11px] font-light uppercase tracking-[0.14em] text-slate-500 sm:block">
                  Fields marked with * are required
                </p>
                <p className="text-[10px] font-light text-slate-500 sm:hidden">
                  Fields marked with * are required
                </p>
              </div>
            </form>

            {/* Error display */}
            {error && (
              <div className="mt-4 flex items-start gap-3 rounded-[3px] border border-orange-500/40 bg-orange-500/10 p-3 sm:mt-6 sm:p-4">
                <FiAlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-400" />
                <p className="text-sm font-medium text-orange-300">
                  Something went wrong. Please check your connection and try again.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Additional contact options: tablet and desktop only */}
        <div className="mt-12 hidden border-t border-slate-800 pt-8 sm:block">
          <div className="text-center">
            <p className="mb-4 text-sm font-light text-slate-400">
              Rather reach out directly? Use one of these instead.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="mailto:njokusamuel2005@gmail.com"
                className="inline-flex items-center justify-center rounded-[3px] border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white"
              >
                <FiMail className="mr-2 h-4 w-4" />
                Send Email
              </a>
              <a
                href="tel:08058586759"
                className="inline-flex items-center justify-center rounded-[3px] border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white"
              >
                <FiSend className="mr-2 h-4 w-4" />
                Call Directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Form;