import React from 'react';
import { useGetProjectsQuery } from '../slices/userApiSlice.js';
import {
  FiExternalLink,
  FiGithub,
  FiClock,
  FiFolder,
  FiEye,
  FiAlertCircle,
} from 'react-icons/fi';
import { HiOutlineFire } from 'react-icons/hi';

const Works = () => {
  const { data: projects, isLoading, isError, error } = useGetProjectsQuery();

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
      <section
        id="portfolio"
        className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5">
              <span className="h-2 w-2 bg-orange-500" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Portfolio Showcase
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Selected <span className="text-orange-500">Works</span>
            </h2>

            <div className="mx-auto mt-6 h-px w-16 bg-orange-500" />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-[3px] border border-slate-800 bg-slate-900"
              >
                <div className="aspect-[4/3] bg-slate-800" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-2/3 bg-slate-800" />
                  <div className="h-3 w-full bg-slate-800" />
                  <div className="h-3 w-4/5 bg-slate-800" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-16 bg-slate-800" />
                    <div className="h-6 w-20 bg-slate-800" />
                  </div>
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
      <section
        id="portfolio"
        className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5">
              <span className="h-2 w-2 bg-orange-500" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                Portfolio Showcase
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Selected <span className="text-orange-500">Works</span>
            </h2>
          </div>

          <div className="mx-auto max-w-md rounded-[3px] border border-slate-800 bg-slate-900 p-10 text-center">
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
    <section
      id="portfolio"
      className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-orange-500/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-[3px] border border-slate-800 bg-slate-900 px-3 py-1.5">
            <FiFolder className="h-3 w-3 text-orange-500" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Portfolio Showcase
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Selected <span className="text-orange-500">Works</span>
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-orange-500" />

          <p className="mx-auto mt-8 max-w-2xl text-base font-light leading-relaxed text-slate-400 sm:text-lg">
            A curated collection of projects showcasing technical execution and creative
            problem-solving.
          </p>
        </div>

        {/* Projects Grid */}
        {projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const techList = Array.isArray(project.technologies)
                ? project.technologies
                : project.technologies
                ? project.technologies.split(',')
                : [];

              return (
                <article
                  key={project._id || index}
                  className="group flex flex-col overflow-hidden rounded-[3px] border border-slate-800 bg-slate-900 transition-colors duration-200 hover:border-orange-500/60"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden bg-slate-950">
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
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-end bg-black/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="w-full translate-y-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <a
                          href={project.link || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex w-full items-center justify-center rounded-[3px] bg-orange-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400"
                        >
                          <span>View Project</span>
                          <FiExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    {/* Category badge */}
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-slate-700 bg-slate-950/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300 backdrop-blur-sm">
                        {project.category || 'Project'}
                      </span>
                    </div>

                    {/* Status badge */}
                    {project.status && project.status !== 'Completed' && (
                      <div className="absolute right-4 top-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm ${
                            project.status === 'In Progress'
                              ? 'border-orange-500/40 bg-orange-500/10 text-orange-400'
                              : project.status === 'Planning'
                              ? 'border-slate-700 bg-slate-950/90 text-slate-300'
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

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 line-clamp-1 text-lg font-semibold text-white">
                      {project.name}
                    </h3>

                    <p className="mb-4 line-clamp-3 text-sm font-light leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    {techList.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-1.5">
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

                    {/* Links row */}
                    <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4">
                      <a
                        href={project.link || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors duration-200 hover:text-orange-400"
                      >
                        <FiEye className="mr-2 h-3.5 w-3.5" />
                        Live
                        <FiExternalLink className="ml-1.5 h-3 w-3 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100" />
                      </a>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors duration-200 hover:text-orange-400"
                        >
                          <FiGithub className="mr-2 h-3.5 w-3.5" />
                          Code
                          <FiExternalLink className="ml-1.5 h-3 w-3 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100" />
                        </a>
                      )}
                    </div>

                    {/* Date */}
                    {(project.createdAt || project.date) && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-slate-500">
                        <FiClock className="h-3 w-3" />
                        <span>
                          {new Date(
                            project.createdAt || project.date
                          ).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* -------------------- Empty State -------------------- */
          <div className="mx-auto max-w-md rounded-[3px] border border-slate-800 bg-slate-900 p-10 text-center">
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
          <div className="mt-14 text-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center rounded-[3px] bg-orange-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-orange-400 active:bg-orange-600"
            >
              Start Your Project
              <FiExternalLink className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <p className="mt-4 text-xs font-light uppercase tracking-[0.18em] text-slate-500">
              Interested in collaborating? Let&apos;s discuss your vision
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Works;