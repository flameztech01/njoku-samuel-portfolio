import React, { useState, useEffect } from 'react';
import { useGetProjectsQuery } from '../slices/userApiSlice.js';
import {
  FiExternalLink,
  FiGithub,
  FiClock,
  FiFolder,
  FiEye,
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
} from 'react-icons/fi';
import { HiOutlineFire } from 'react-icons/hi';

const Works = () => {
  const { data: projects, isLoading, isError, error } = useGetProjectsQuery();
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll when the full-screen project view is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  // Function to construct Cloudinary URL with optional transformations
  const getCloudinaryImageUrl = (imageUrl, options = {}) => {
    if (!imageUrl) {
      return '/placeholder-project.jpg';
    }

    if (imageUrl.includes('cloudinary.com')) {
      const { width = 800, height = 640, quality = 'auto', crop = 'fill' } = options;

      if (imageUrl.includes('/upload/')) {
        const parts = imageUrl.split('/upload/');
        if (parts.length === 2) {
          return `${parts[0]}/upload/c_${crop},w_${width},h_${height},q_${quality}/${parts[1]}`;
        }
      }
      return imageUrl;
    }

    if (!imageUrl.startsWith('http')) {
      const { width = 800, height = 640, quality = 'auto', crop = 'fill' } = options;
      const cloudName =
        process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'your-cloud-name';

      const hasExtension = imageUrl.includes('.');
      const publicId = hasExtension ? imageUrl : `${imageUrl}.jpg`;

      return `https://res.cloudinary.com/${cloudName}/image/upload/c_${crop},w_${width},h_${height},q_${quality}/${publicId}`;
    }

    return imageUrl;
  };

  /* -------------------- Loading State -------------------- */
  if (isLoading) {
    return (
      <section id="portfolio" className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
              <span className="h-2 w-2 bg-orange-500" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Portfolio Showcase
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Selected <span className="text-orange-500">Works</span>
            </h2>
            <div className="mx-auto mt-5 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />
          </div>

          {/* Skeleton Loading matching the new layout */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="flex animate-pulse flex-row overflow-hidden rounded-[3px] border border-slate-800 bg-slate-900 md:flex-col">
                <div className="aspect-square w-28 shrink-0 bg-slate-800 sm:w-32 md:aspect-[4/3] md:w-full" />
                <div className="flex-1 space-y-2 p-3 sm:p-4 md:space-y-3 md:p-6">
                  <div className="h-4 w-2/3 bg-slate-800 md:h-5" />
                  <div className="h-3 w-full bg-slate-800" />
                  <div className="h-3 w-4/5 bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* -------------------- Error State -------------------- */
  if (isError) {
    return (
      <section id="portfolio" className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
              <span className="h-2 w-2 bg-orange-500" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Portfolio Showcase
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Selected <span className="text-orange-500">Works</span>
            </h2>
          </div>

          <div className="mx-auto max-w-md rounded-[3px] border border-slate-800 bg-slate-900 p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-orange-500">
              <FiAlertCircle className="h-7 w-7" />
            </div>
            <p className="mb-2 text-lg font-medium text-white">
              Unable to load projects
            </p>
            <p className="text-sm font-light text-slate-400">
              {error?.data?.message || 'Please check your connection and try again'}
            </p>
          </div>
        </div>
      </section>
    );
  }

  /* -------------------- Main Render -------------------- */
  return (
    <>
      <section id="portfolio" className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20 lg:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5 sm:mb-6">
              <FiFolder className="h-3 w-3 shrink-0 text-orange-500" />
              <span className="truncate text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Portfolio Showcase
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Selected <span className="text-orange-500">Works</span>
            </h2>

            <div className="mx-auto mt-5 h-px w-12 bg-orange-500 sm:mt-6 sm:w-16" />

            <p className="mx-auto mt-8 hidden max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:block sm:text-lg">
              A curated collection of projects showcasing technical execution and creative problem-solving.
            </p>
          </div>

          {/* Projects List / Grid */}
          {projects && projects.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => {
                const techList = Array.isArray(project.technologies)
                  ? project.technologies
                  : project.technologies
                  ? project.technologies.split(',')
                  : [];

                return (
                  <article
                    key={project._id || index}
                    onClick={() => setSelectedProject(project)}
                    className="group flex cursor-pointer flex-row overflow-hidden rounded-[3px] border border-slate-800 bg-slate-900 transition-colors duration-200 hover:border-orange-500/60 md:flex-col"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square w-28 shrink-0 overflow-hidden bg-slate-950 sm:w-32 md:aspect-[4/3] md:w-full">
                      <img
                        src={getCloudinaryImageUrl(project.image, {
                          width: 800,
                          height: 600,
                          quality: 'auto:good',
                        })}
                        alt={project.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = '/placeholder-project.jpg';
                          e.target.onerror = null;
                        }}
                      />
                      
                      {/* Desktop Category Badge */}
                      <div className="absolute left-4 top-4 hidden md:block">
                        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-slate-700 bg-slate-950/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300 backdrop-blur-sm">
                          {project.category || 'Project'}
                        </span>
                      </div>

                      {/* Desktop Status Badge */}
                      {project.status && project.status !== 'Completed' && (
                        <div className="absolute right-4 top-4 hidden md:block">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm ${
                              project.status === 'In Progress'
                                ? 'border-orange-500/40 bg-orange-500/10 text-orange-400'
                                : 'border-slate-700 bg-slate-950/90 text-slate-300'
                            }`}
                          >
                            {project.status === 'In Progress' && (
                              <HiOutlineFire className="h-3 w-3" />
                            )}
                            {project.status}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content Container */}
                    <div className="flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-4 md:justify-start md:p-6">
                      
                      {/* Mobile Category */}
                      <span className="mb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-orange-500 md:hidden">
                        {project.category || 'Project'}
                      </span>

                      <h3 className="truncate text-sm font-semibold text-white md:line-clamp-1 md:text-lg">
                        {project.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-[11px] font-light leading-relaxed text-slate-400 sm:text-xs md:mt-2 md:line-clamp-3 md:text-sm">
                        {project.description}
                      </p>

                      {/* Mobile CTA Indicator */}
                      <div className="mt-2 flex items-center text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 md:hidden">
                        View Project <FiArrowRight className="ml-1 h-3 w-3" />
                      </div>

                      {/* Desktop Details (Technologies + Links + Date) */}
                      <div className="mt-auto hidden w-full md:block">
                        {techList.length > 0 && (
                          <div className="mb-4 flex flex-wrap gap-1.5 pt-4">
                            {techList.slice(0, 3).map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="rounded-[3px] border border-slate-800 bg-slate-950 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300"
                              >
                                {tech.trim()}
                              </span>
                            ))}
                            {techList.length > 3 && (
                              <span className="rounded-[3px] border border-slate-800 bg-slate-950 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                                +{techList.length - 3}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4">
                          <a
                            href={project.link || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="group/link inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors duration-200 hover:text-orange-400"
                          >
                            <FiEye className="mr-2 h-3.5 w-3.5" />
                            Live
                          </a>

                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="group/link inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors duration-200 hover:text-orange-400"
                            >
                              <FiGithub className="mr-2 h-3.5 w-3.5" />
                              Code
                            </a>
                          )}
                        </div>

                        {(project.createdAt || project.date) && (
                          <div className="mt-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-slate-500">
                            <FiClock className="h-3 w-3" />
                            <span>
                              {new Date(project.createdAt || project.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* -------------------- Empty State -------------------- */
            <div className="mx-auto max-w-md rounded-[3px] border border-slate-800 bg-slate-900 p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 text-slate-500">
                <FiFolder className="h-7 w-7" />
              </div>
              <p className="mb-2 text-lg font-medium text-white">No projects to display</p>
              <p className="mb-6 text-sm font-light text-slate-400">
                New projects coming soon
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-[3px] border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 transition-colors duration-200 hover:border-orange-500/60 hover:text-white"
              >
                Discuss a project idea
              </a>
            </div>
          )}

          {/* View all CTA */}
          {projects && projects.length > 0 && (
            <div className="mt-12 text-center sm:mt-14">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center rounded-[3px] bg-orange-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600"
              >
                Start Your Project
                <FiExternalLink className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <p className="mt-4 hidden text-xs font-light uppercase tracking-[0.18em] text-slate-500 sm:block">
                Interested in collaborating? Let&apos;s discuss your vision
              </p>
            </div>
          )}
        </div>
      </section>

      {/* -------------------- FULL SCREEN PROJECT DETAILS -------------------- */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-slate-950">
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-4 backdrop-blur-md sm:px-6">
            <button
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <FiArrowLeft className="h-4 w-4" />
              Back to Works
            </button>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
            {/* Header info */}
            <div className="mb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-[3px] border border-slate-800 bg-slate-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  {selectedProject.category || 'Project'}
                </span>
                {selectedProject.status && selectedProject.status !== 'Completed' && (
                  <span
                    className={`rounded-[3px] border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      selectedProject.status === 'In Progress'
                        ? 'border-orange-500/40 bg-orange-500/10 text-orange-400'
                        : 'border-slate-700 bg-slate-950/90 text-slate-300'
                    }`}
                  >
                    {selectedProject.status}
                  </span>
                )}
                {(selectedProject.createdAt || selectedProject.date) && (
                  <span className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    {new Date(selectedProject.createdAt || selectedProject.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                )}
              </div>
              <h1 className="break-words text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                {selectedProject.name}
              </h1>
            </div>

            {/* Image */}
            <div className="mb-8 overflow-hidden rounded-[3px] border border-slate-800 bg-slate-900">
              <img
                src={getCloudinaryImageUrl(selectedProject.image, {
                  width: 1200,
                  height: 800,
                  quality: 'auto:good',
                })}
                alt={selectedProject.name}
                className="w-full object-cover"
              />
            </div>

            {/* Details Grid */}
            <div className="grid gap-8 md:grid-cols-3">
              {/* Left: Description */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
                    About the Project
                  </h3>
                  <p className="whitespace-pre-wrap text-sm font-light leading-relaxed text-slate-300 sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>
              </div>

              {/* Right: Tech & Links */}
              <div className="space-y-6">
                {/* Tech List */}
                {(Array.isArray(selectedProject.technologies) || selectedProject.technologies) && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(selectedProject.technologies)
                        ? selectedProject.technologies
                        : selectedProject.technologies.split(',')
                      ).map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-[3px] border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-800">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Links
                  </h3>
                  <div className="flex flex-col gap-3">
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-orange-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-orange-400"
                      >
                        <FiExternalLink className="h-4 w-4" />
                        View Live Project
                      </a>
                    )}
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-orange-500/60 hover:text-white"
                      >
                        <FiGithub className="h-4 w-4" />
                        View Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Works;