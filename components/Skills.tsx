'use client'

import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.2) {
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

const skills = [
  { name: 'TypeScript', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Expo', category: 'Frontend' },
  { name: 'Convex', category: 'Backend' },
  { name: 'Tauri', category: 'Backend' },
  { name: 'Claude API', category: 'AI/ML' },
  { name: 'OpenAI API', category: 'AI/ML' },
  { name: 'Vercel', category: 'DevOps' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'GCP', category: 'DevOps' },
  { name: 'Azure', category: 'DevOps' },
]

const categoryColors: Record<string, string> = {
  Languages: 'from-blue-500/20 to-blue-600/20 border-blue-500/20',
  Frontend: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/20',
  Backend: 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/20',
  'AI/ML': 'from-purple-500/20 to-purple-600/20 border-purple-500/20',
  DevOps: 'from-orange-500/20 to-orange-600/20 border-orange-500/20',
}

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section id="skills" ref={ref} className="py-32 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Skills</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`group relative p-4 rounded-xl border bg-gradient-to-br ${categoryColors[skill.category]} hover:scale-105 transition-all duration-300 cursor-default`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                {skill.name}
              </span>
              <span className="block text-xs text-white/30 mt-1">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
