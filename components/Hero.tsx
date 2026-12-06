'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { work } from './work'

export default function Hero() {
  const [index, setIndex] = useState(0)
  const project = work[index]
  function advance(delta: number) {
    setIndex(current => (current + delta + work.length) % work.length)
  }
  return <section className="hero wrap" aria-labelledby="intro">
    <div className="intro">
      <p className="kicker"><span className="dot" /> Nakuru, Kenya</p>
      <h1 id="intro">Abdul<br/><i>Ali.</i></h1>
      <p className="role">Full-stack developer &amp; AI engineer</p>
      <p className="bio">I build software at Bloxy Studios, from restaurant ordering experiences to voice tools for the Mac.</p>
      <a className="primary" href="#projects">Explore my work <ArrowDown size={17}/></a>
    </div>
    <div className="viewer" aria-label="Featured project viewer">
      <div className="stage">
        <span className="stage-label">Project preview</span>
        <a key={project.name} className="print" href={project.href} aria-label={'Visit '+project.name}>
          <img src={project.image} alt={project.alt} width="1200" height="750" fetchPriority="high"/>
          <span className="print-caption">{project.name}<ArrowUpRight size={20}/></span>
        </a>
      </div>
      <div className="controls">
        <span aria-live="polite" aria-atomic="true"><b>0{index+1}</b> / 0{work.length} <span className="control-name">{project.category}</span></span>
        <div><button onClick={()=>advance(-1)} aria-label="Previous project"><ChevronLeft size={18}/></button><button onClick={()=>advance(1)} aria-label="Next project"><ChevronRight size={18}/></button></div>
      </div>
    </div>
  </section>
}
