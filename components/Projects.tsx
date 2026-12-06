import { ArrowUpRight } from 'lucide-react'
import { work } from './work'

export default function Projects() {
  return <section className="wrap section" id="projects">
    <h2>Selected <i>work.</i></h2>
    <div className="cases">{work.map(project => <article key={project.name}>
      <a className="case-link" href={project.href}>
        <div className="case-image"><img loading="lazy" src={project.image} width="1200" height="750" alt={project.alt}/></div>
        <div className="case-copy"><p className="kicker">{project.category}</p>
          <h3>{project.name}</h3><p>{project.summary}</p>
          <span className="visit">Visit project <ArrowUpRight size={16}/></span>
        </div>
      </a>
    </article>)}</div>
    <div className="more"><h3>More from the studio</h3>
      <a href="https://github.com/bloxy-studios/scout"><strong>Scout</strong><span>A voice assistant for the Mac notch</span><ArrowUpRight/></a>
      <a href="https://github.com/bloxy-studios/bloxy"><strong>Bloxy</strong><span>A command-line tool for coding agents</span><ArrowUpRight/></a>
      <a href="https://github.com/bloxy-studios"><strong>GitHub</strong><span>Explore my repositories</span><ArrowUpRight/></a>
    </div>
  </section>
}
