import { ProjectGallery, getProjectShots } from '@/components/project-media';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { experience } from '@/data/experience';
import { projects, appProjects } from '@/data/projects';
import { personal } from '@/data/personal';
import { ProjectVisual, ProjectCard } from '@/components/projects';
import { Breadcrumb, PageIntro, ContactCTA } from '@/components/shared';
import { metadata as meta } from '@/lib/site';
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?meta(p.title,p.description,`/projects/${slug}/`):{title:'Project not found'}}
export default async function ProjectDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();
const work = experience.flatMap(role => role.projectSlugs);
const professional = work.includes(slug);
const related = professional ? projects.filter(item => work.includes(item.slug)) : appProjects;
return <><div className="page-shell"><Breadcrumb name={p.title} path={`/projects/${p.slug}/`}/><PageIntro label={`${p.category} · ${p.status}`} title={p.title} description={p.overview}/><div className="detail-visual"><ProjectVisual project={p}/></div>{!getProjectShots(p.slug).length && <p className="preview-note">Illustrative project artwork; not an application screenshot.</p>}<div className="detail-grid"><aside><div className="eyebrow">TECHNOLOGY</div><div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="detail-links">{p.githubUrl?<a className="button primary" href={p.githubUrl} target="_blank" rel="noopener noreferrer">View source on GitHub</a>:<a className="button secondary" href={personal.github} target="_blank" rel="noopener noreferrer">GitHub profile</a>}{p.liveUrl&&<a className="button secondary" href={p.liveUrl} target="_blank" rel="noopener noreferrer">View on Google Play</a>}</div>{!p.githubUrl&&<p className="form-note">No public project repository is listed.</p>}</aside><div className="prose"><h2>The problem</h2><p>{p.problem}</p><h2>The approach</h2><p>{p.solution}</p><h2>Key features</h2><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul><h2>Architecture</h2><p>{p.architecture}</p><h2>My contribution</h2><p>{p.responsibilities}</p></div></div><ProjectGallery slug={p.slug} title={p.title}/><section className="section"><div className="section-heading"><h2>Continue exploring.</h2><Link href={professional ? "/experience/" : "/projects/"} className="text-link">{professional ? "Experience" : "All projects"}</Link></div><div className="project-grid">{related.filter(q=>q.slug!==slug).slice(0,2).map(q=><ProjectCard project={q} key={q.slug}/>)}</div></section></div><ContactCTA/></>}

