'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
const routes = ['Home','About','Experience','Projects','Skills','Research','Contact'];
export function Navigation(){
 const pathname=usePathname(); const [open,setOpen]=useState(false); const [dark,setDark]=useState<boolean|null>(null);
 function theme(){const next=!(dark ?? document.documentElement.dataset.theme==='dark');setDark(next);document.documentElement.dataset.theme=next?'dark':'light';try{localStorage.setItem('theme',next?'dark':'light')}catch{}}
 return <header className="header"><div className="nav-shell"><Link href="/" className="wordmark" aria-label="Abdullah Anas home">aa<span>.</span></Link><nav aria-label="Main navigation" id="main-navigation" className={open?'nav open':'nav'}>{routes.map(label=>{const href=label==='Home'?'/':`/${label.toLowerCase()}/`;return <Link key={label} href={href} aria-current={pathname===href || (href!=='/'&&pathname.startsWith(href))?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>})}</nav><div className="nav-actions"><button className="theme-button" onClick={theme} aria-label="Toggle light and dark theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 15.3A8.5 8.5 0 0 1 8.7 4 8.5 8.5 0 1 0 20 15.3Z"/></svg></button><button className="menu-button" aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div></div></header>
}
