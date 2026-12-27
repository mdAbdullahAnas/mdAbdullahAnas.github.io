'use client';
import { useState } from 'react';
import { appProjects } from '@/data/projects';
import { ProjectCard } from './projects';
const categories=['All projects', ...new Set(appProjects.map(project => project.category))];
export function ProjectFilter(){const [category,setCategory]=useState('All projects');const shown=appProjects.filter(p=>category==='All projects'||p.category===category);return <><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="sr-only" aria-live="polite">{shown.length} projects shown</p><div className="project-grid">{shown.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></>}
