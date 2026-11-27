import React from 'react';
import {
  FiArrowRight,
  FiEye,
  FiCheck,
} from 'react-icons/fi';
import {
  MdOutlineWeb,
  MdOutlineDesignServices,
  MdOutlineCreate,
} from 'react-icons/md';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description:
        'I design and build websites and web applications that are fast, responsive, and easy to use. Whether it is a business website or a more complex application, I enjoy taking an idea and turning it into something that works.',
      icon: <MdOutlineWeb className="h-6 w-6" />,
      features: [
        'Frontend and backend development',
        'Sites that work well on mobile',
        'Speeding up slow websites',
        'APIs and integrations',
      ],
    },
    {
      title: 'UI/UX Design',
      description:
        'I enjoy creating interfaces that look good and feel easy to use. I pay attention to how things are arranged, how users interact with them, and the little details that make a product enjoyable.',
      icon: <MdOutlineDesignServices className="h-6 w-6" />,
      features: [
        'Website and app interfaces',
        'User experience design',
        'Wireframes and prototypes',
        'Design systems and layouts',
      ],
    },
    {
      title: 'Copywriting',
      description:
        'I help turn ideas into words that people can connect with. From website content to brand messaging, I focus on keeping things clear, engaging, and true to the brand.',
      icon: <MdOutlineCreate className="h-6 w-6" />,
      features: [
        'Website content',
        'Brand messaging',
        'Marketing content',
        'Technical writing',
      ],
    },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          {/* <div className="mb-4 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
            <span className="h-2 w-2 bg-orange-500" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              What I Do
            </span>
          </div> */}

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Services <span className="text-orange-500">I Offer</span>
          </h2>

          <div className="mx-auto mt-5 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

          {/* Subtitle: tablet and desktop only */}
          <p className="mx-auto mt-8 hidden max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
            From building websites to designing interfaces and writing content, here is how I can help bring your ideas to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:mb-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col rounded-[3px] border border-slate-800 bg-slate-900 p-6 transition-colors duration-200 hover:border-orange-500/60 sm:p-8"
            >
              {/* Icon */}
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500 sm:mb-6 sm:h-14 sm:w-14">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mb-2 text-lg font-semibold text-white sm:mb-3 sm:text-xl lg:text-2xl">
                {service.title}
              </h3>

              <div className="mb-3 h-px w-10 bg-orange-500 sm:mb-4" />

              {/* Description: tablet and desktop only */}
              <p className="mb-6 hidden text-sm font-light leading-relaxed text-slate-400 sm:block">
                {service.description}
              </p>

              {/* Features */}
              <ul className="mb-6 space-y-2 sm:mb-8 sm:space-y-2.5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-[2px] bg-orange-500/10 text-orange-500">
                      <FiCheck className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-[13px] font-light text-slate-300 sm:text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a
                href="#contact"
                className="group/link mt-auto inline-flex items-center text-sm font-semibold text-slate-200 transition-colors duration-200 hover:text-orange-400"
              >
                Let's talk about it
                <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-[3px] border border-slate-800 bg-slate-900 p-6 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
              Have a project in mind?
            </h3>

            <div className="mx-auto mt-4 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

            {/* Body copy: tablet and desktop only */}
            <p className="mx-auto mt-8 hidden max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
              I would love to hear what you are working on. Whether you have everything figured out or just an idea you are trying to explore, let us have a conversation and see how I can help.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center rounded-[3px] bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600 sm:min-w-[200px] sm:px-8 sm:py-4"
              >
                Let's Talk
                <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 sm:ml-3" />
              </a>

              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 px-6 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white sm:min-w-[200px] sm:px-8 sm:py-4"
              >
                <FiEye className="mr-2 h-4 w-4 sm:mr-3" />
                See My Work
              </a>
            </div>
          </div>
        </div>

        {/* Footer note: hidden on mobile to keep the section clean */}
        <div className="mt-8 hidden text-center sm:block">
          <p className="text-xs font-light uppercase tracking-[0.18em] text-slate-500">
            Open to new projects · Flexible collaboration · Here to help
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;