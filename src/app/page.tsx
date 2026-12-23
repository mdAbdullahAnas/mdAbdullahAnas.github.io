import Image from 'next/image';
import { asset } from '@/lib/site';
import Link from 'next/link';
import { personal } from '@/data/personal';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';
import { education } from '@/data/education';
import { ProjectCard } from '@/components/projects';
import { Timeline, ResearchList, ContactCTA, ResumeLink } from '@/components/shared';
export default function Home() {
  return <>
    <section className="hero studio-hero" aria-label="Introduction">
      <div className="hero-copy"><div className="studio-avatar"><Image src={asset('/images/portfolio/profile.jpg')} alt="Portrait of Md. Abdullah Anas" width={400} height={400} priority /></div><div className="eyebrow">SOFTWARE ENGINEER · DHAKA, BANGLADESH</div>
        <h1 className="studio-name"><small style={{fontSize:"0.45em",letterSpacing:0,marginRight:"0.12em"}}>Md. </small>Abdullah <br/>Anas<span>.</span></h1><p className="studio-tagline">Building reliable mobile experiences through engineering</p>
        <p className="hero-description">{personal.intro}</p><div className="hero-buttons"><Link className="button primary" href="/contact/">Get in Touch</Link><Link className="button secondary" href="/projects/">View Projects</Link><ResumeLink/></div>
        <div className="socials"><a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={`mailto:${personal.email}`}>Email</a></div>
      </div>
      <div className="studio-scene" aria-hidden="true"><div className="scene-orbit orbit-a"/><div className="scene-orbit orbit-b"/><div className="scene-sphere"><i/><i/><i/></div>
        <div className="scene-spark spark-a"/><div className="scene-spark spark-b"/><div className="scene-spark spark-c"/>
        <div className="scene-monitor"><div className="monitor-top"><i/><i/><i/></div><div className="monitor-code"><span>class MobileExperience {'{'}</span><b>  build() {'{'}</b><em>    design + code + care</em><b>  {'}'}</b><span>{'}'}</span></div></div>
        <div className="scene-stand"/><div className="scene-phone"><div className="phone-notch"/><b>Mobile</b><i/><i/><i/><i/></div><div className="scene-desk"/><div className="scene-glow"/>
      </div>
    </section>
    <section className="section intro-section" id="about"><div className="eyebrow">THE ENGINEER BEHIND THE CODE</div><div><h2>Thoughtful systems.<br/><span className="highlight">Useful experiences.</span></h2><p>{personal.philosophy}</p><Link href="/about/" className="text-link">A little more about me →</Link></div></section>
    <section className="section career-section" id="journey"><div className="section-heading"><div><div className="eyebrow">THE JOURNEY</div><h2>Learning by building.<br/><span className="highlight">Growing through delivery.</span></h2></div><Link href="/experience/" className="text-link">Full experience →</Link></div><Timeline/></section>
    <section className="section" id="skills"><div className="section-heading"><div><div className="eyebrow">TECHNICAL EXPERTISE</div><h2>The tools behind the work<span className="highlight">.</span></h2></div><Link href="/skills/" className="text-link">View all skills →</Link></div><div className="home-skills">{skills.slice(0,3).map(s=><article key={s.name}><h3>{s.name}</h3><p>{s.items.join(' · ')}</p></article>)}</div></section>
    <section className="section" id="projects"><div className="section-heading"><div><div className="eyebrow">FEATURED PROJECTS</div><h2>Ideas turned into <span className="highlight">apps.</span></h2></div><Link href="/projects/" className="text-link">Explore all projects →</Link></div><div className="featured-grid">{projects.filter(p=>p.featured).map(p=><ProjectCard project={p} key={p.slug}/>)}</div></section>
    <section className="section"><div className="section-heading"><div><div className="eyebrow">BEYOND APPLICATIONS</div><h2>Curiosity, put into <span className="highlight">practice.</span></h2></div><Link href="/research/" className="text-link">Research &amp; publications →</Link></div><ResearchList/></section>
    <section className="education-band"><div><div className="eyebrow">FOUNDATIONS</div><h2>Computer science.<br/>An enduring curiosity.</h2></div><div><h3>{education.institution}</h3><p>{education.degree}</p><span>{education.period} · CGPA {education.cgpa}</span><br/><Link className="text-link" href="/education/">Education &amp; credentials →</Link></div></section>
    <ContactCTA/>
  </>;
}