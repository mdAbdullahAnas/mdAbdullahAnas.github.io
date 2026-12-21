import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/shared';
import { personal } from '@/data/personal';
import { absolute, asset, metadata as pageMetadata } from '@/lib/site';
export const metadata:Metadata={...pageMetadata('Software Engineer & Mobile Developer',personal.intro,'/'),title:{default:`${personal.name} | Software Engineer & Mobile Developer`,template:`%s | ${personal.name}`},icons:{icon:asset('/icons/favicon.svg')},keywords:['Md. Abdullah Anas','Software Engineer Bangladesh','Android Developer Bangladesh','Kotlin Developer','Kotlin Multiplatform Developer','Flutter Developer','Mobile Application Developer']};
const themeScript=`try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch(e){}`;
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body><a className="skip-link" href="#main">Skip to content</a><Navigation/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Person','@id':absolute('/#person'),name:personal.name,url:absolute('/'),jobTitle:personal.title,email:personal.email,sameAs:[personal.github,personal.linkedin],address:{'@type':'PostalAddress',addressLocality:'Dhaka',addressCountry:'BD'}},{'@type':'WebSite',url:absolute('/'),name:personal.name}]})}}/></body></html>}
