'use client'

import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

const projects = [
  {
    title: 'Scout',
    description: 'A macOS voice assistant that lives in your notch area. Always listening, always ready — ask questions, control your Mac, or get instant answers without leaving your workflow.',
    tags: ['Tauri', 'Rust', 'OpenAI', 'macOS'],
    icon: '🎙️',
    link: '#',
    github: '#',
  },
  {
    title: 'Bloxy',
    description: 'AI-powered coding automation CLI that understands your intent and generates, refactors, and deploys code. Built for developers who want to ship faster.',
    tags: ['TypeScript', 'Node.js', 'Claude API', 'CLI'],
    icon: '⚡',
    link: '#',
    github: '#',
  },
  {
    title: 'MetisAI',
    description: 'An AI agent platform for trading and market research. Autonomous agents analyze markets, identify opportunities, and execute strategies in real-time.',
    tags: ['Python', 'Next.js', 'AI Agents', 'GCP'],
    icon: '📊',
    link: '#',
    github: '#',
  },
  {
    title: 'BloxyVibe',
    description: 'Real-time speech-to-speech AI conversation platform. Natural, low-latency voice interactions with AI — no typing required.',
    tags: ['React', 'WebRTC', 'OpenAI', 'WebSocket'],
    icon: '🗣️',
    link: '#',
    github: '#',
  },
]

export default function Projects() {
  const { ref, inView } = useInView()

  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Projects</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.link}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Gradient accent on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{project.icon}</span>
                    <h3 className="text-xl font-semibold text-white/90 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <svg className="w-5 h-5 text-white/20 group-hover:text-white/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>

                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-white/40 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
