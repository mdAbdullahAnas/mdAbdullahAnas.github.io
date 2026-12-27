import Image from 'next/image';
import { personal } from '@/data/personal';
import { education, certifications } from '@/data/education';
import { PageIntro, Breadcrumb, ResumeLink, ContactCTA } from '@/components/shared';
import { asset, metadata as meta } from '@/lib/site';
export const metadata=meta('About','Meet Md. Abdullah Anas, a software engineer building Android, Kotlin Multiplatform and Flutter applications.','/about/');
export default function About(){return <><div className="page-shell"><Breadcrumb name="About" path="/about/"/><PageIntro label="A LITTLE ABOUT ME" title="An engineer with a mobile-first perspective." description={personal.intro}/><div className="about-grid"><figure className="about-portrait"><Image src={asset('/images/portfolio/Projet/Personal%20Profile%20Pic/Personal%20profile%20pic.jpg')} alt="Portrait of Md. Abdullah Anas" width={1080} height={1276} preload /><figcaption>Dhaka, Bangladesh</figcaption></figure><div className="prose"><h2>Care in the details.</h2><p>{personal.philosophy}</p><p>At Bdjobs.com, I work with Kotlin and Kotlin Multiplatform, including the migration of a Sales Dashboard to support Android and iOS. Before that, my internship at NNSEL involved Flutter development, API integration and HR workflows.</p><p>I’m interested in how native and shared code can work together to produce dependable mobile experiences. Academic work has also taken me into medical AI research and Arduino-based sensing.</p><ResumeLink download/></div></div>
  <section id="education" className="section">
    <h2>Education &amp; credentials</h2>
    <article className="degree-card">
      <div className="degree-mark">{education.short}</div>
      <div>
        <div className="eyebrow">{education.period}</div>
        <h3>{education.degree}</h3>
        <p>{education.institution}</p>
        <p>{education.location} · CGPA {education.cgpa}</p>
      </div>
    </article>
    {certifications.map(c => (
      <article className="certificate" key={c.title}>
        <h3>{c.title}</h3>
        <p>{c.issuer}</p>
        <a className="text-link" href={c.url} target="_blank" rel="noopener noreferrer">View certificate repository</a>
      </article>
    ))}
  </section>
  <section className="section"><div className="eyebrow">HOW I WORK</div><h2>Clear thinking. Practical engineering.</h2><div className="strength-grid">{personal.strengths.map((s,i)=><article key={s}><h3>{s}</h3><p>{['Start with the user’s task, then choose the right technical approach.','Keep features understandable and data flows explicit.','Treat errors, edge cases and integration details as part of the product.','Build shared understanding through communication and collaboration.'][i]}</p></article>)}</div></section></div><ContactCTA/></>}
