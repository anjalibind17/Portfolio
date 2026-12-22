import React, { useState } from 'react'
import { FaChevronDown, FaExternalLinkAlt, FaEye, FaGithub } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { motion as Motion } from 'framer-motion'
import { projects } from '../assets/assets'

const initialCount = 3
const categories = ['All', 'Full Stack', 'AI/ML']

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const matches = filter === 'All' ? projects : projects.filter(project => (project.category ?? 'Full Stack') === filter)
  const visibleProjects = expanded ? matches : matches.slice(0, initialCount)

  return (
    <section id="projects">
      <div className="heading">
        <span className="tag">My Work</span>
        <h2>Featured Projects</h2>
        <p>A selection of my recent work</p>
        <div className="tabs">{categories.map(label =>
          <button key={label} aria-pressed={filter === label} onClick={() => {
            if (label !== filter) {
              setFilter(label)
              setExpanded(false)
            }
          }}>{label}</button>
        )}</div>
      </div>
      <div className="project-grid" id="project-list">
          {visibleProjects.map((project, index) => {
            return (
              <Motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: (index % initialCount) * 0.06 }}
                viewport={{ once: true }}
                className="project-card"
              >
                <button className="preview" aria-label={'View '+project.title+' details'} onClick={() => setSelectedProject(project)}>
                  <img src={project.image} alt="" /><FaEye/>
                </button>
                <div className="project-info">
                  <h3><button onClick={() => setSelectedProject(project)}>{project.title}</button></h3>
                  <p className="line-clamp-2">{project.description}</p>
                  <div className="tech">{project.tech.slice(0,3).map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions">
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                    {project.code && <a href={project.code} target="_blank" rel="noreferrer">Source Code</a>}
                    {!project.demo && !project.code && (
                      <button className="primary" onClick={() => setSelectedProject(project)}><FaEye/> View Details</button>
                    )}
                  </div>
                </div>
              </Motion.article>
            )
          })}
        </div>

        {matches.length > initialCount && (
          <button
            className="primary mx-auto mt-8"
            aria-controls="project-list"
            aria-expanded={expanded}
            onClick={() => {
              setExpanded(!expanded)
              if (expanded) document.getElementById('projects').scrollIntoView()
            }}
          >
            {expanded ? 'See Less' : 'See More'}
            <FaChevronDown aria-hidden="true" className={expanded ? 'rotate-180' : ''} />
          </button>
        )}

        {selectedProject && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/75 px-4 py-8 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <Motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="modal max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-purple/50 bg-dark-300 shadow-2xl shadow-black/40"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-56 overflow-hidden">
              <img src={selectedProject.image} alt={selectedProject.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-300/25 to-transparent" />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white transition hover:bg-pink"
              >
                <FaXmark />
              </button>
            </div>

            <div className="p-6">
              <h3 className="text-3xl font-black text-purple">{selectedProject.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-200">{selectedProject.description}</p>

              {Array.isArray(selectedProject.highlights) && (
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-200">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-purple px-3 py-1 text-sm font-bold text-white">{tech}</span>
                ))}
              </div>

              {(selectedProject.demo || selectedProject.code) && <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-purple px-4 py-3 font-black text-white transition hover:bg-pink">
                  <FaExternalLinkAlt /> View Demo
                </a>}
                {selectedProject.code && <a href={selectedProject.code} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-purple px-4 py-3 font-black text-white transition hover:border-pink hover:bg-pink">
                  <FaGithub /> Source Code
                </a>}
              </div>}
            </div>
          </Motion.div>
        </div>
      )}
    </section>
  )
}
