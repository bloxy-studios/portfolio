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

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" ref={ref} className="py-32 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">About</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg text-white/60 leading-relaxed">
              I'm a self-taught developer from Kenya with a deep passion for building products at the intersection of
              <span className="text-white/90"> artificial intelligence</span> and
              <span className="text-white/90"> user experience</span>.
            </p>
            <p className="text-lg text-white/60 leading-relaxed">
              As the founder of <span className="gradient-text font-semibold">Bloxy Studios</span>, I'm on a mission to
              make AI accessible and practical — building tools that empower developers and creators to do more with less.
            </p>
            <p className="text-lg text-white/60 leading-relaxed">
              From voice assistants to AI trading platforms, I build products that solve real problems with cutting-edge technology.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Focus', value: 'AI-Powered Products & SaaS' },
              { label: 'Role', value: 'Founder, Bloxy Studios' },
              { label: 'Location', value: 'Kenya 🇰🇪' },
              { label: 'Approach', value: 'Ship fast, iterate faster' },
            ].map(item => (
              <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-colors">
                <span className="text-sm font-medium text-white/30 w-20 shrink-0 pt-0.5">{item.label}</span>
                <span className="text-white/70">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
