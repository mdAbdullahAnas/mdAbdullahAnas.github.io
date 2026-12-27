import type { Metadata } from 'next';
import './globals.css';
import './studio.css';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/shared';
import { personal } from '@/data/personal';
import { absolute, asset, metadata as pageMetadata } from '@/lib/site';
export const metadata:Metadata={...pageMetadata('Software Engineer & Mobile Developer','Md. Abdullah Anas is a software engineer and mobile developer in Dhaka, Bangladesh. Explore his Android, Kotlin, Flutter and research projects.','/'),title:{default:`${personal.name} | Software Engineer & Mobile Developer`,template:`%s | ${personal.name}`},icons:{icon:asset('/icons/favicon.svg')},keywords:['Md. Abdullah Anas','Software Engineer Bangladesh','Android Developer Bangladesh','Kotlin Developer','Kotlin Multiplatform Developer','Flutter Developer','Mobile Application Developer']};
const themeScript=`try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'||!t?'dark':'light'}catch(e){}`;
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body><a className="skip-link" href="#main">Skip to content</a><Navigation/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Person','@id':absolute('/#person'),name:personal.name,alternateName:['Md Abdullah Anas',personal.shortName],image:absolute('/images/portfolio/Projet/Personal%20Profile%20Pic/Personal%20profile%20pic.jpg'),url:absolute('/'),jobTitle:personal.title,email:personal.email,sameAs:[personal.github,personal.linkedin],address:{'@type':'PostalAddress',addressLocality:'Dhaka',addressCountry:'BD'}},{'@type':'WebSite',url:absolute('/'),name:personal.name}]})}}/></body></html>}
