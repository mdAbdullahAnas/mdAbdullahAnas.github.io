'use client';
import { useState } from 'react';
import { projects } from '@/data/projects';
import { ProjectCard } from './projects';
const categories=['All projects','Android','Flutter','Kotlin Multiplatform','Research','Academic Projects'];
export function ProjectFilter(){const [category,setCategory]=useState('All projects');const shown=projects.filter(p=>category==='All projects'||p.category===category||(category==='Research'&&p.slug==='arduino-radar'));return <><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><p className="sr-only" aria-live="polite">{shown.length} projects shown</p><div className="project-grid">{shown.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></>}
