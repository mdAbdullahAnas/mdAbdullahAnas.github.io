import { personal } from '@/data/personal';
import { Breadcrumb, PageIntro } from '@/components/shared';
import { ContactForm } from '@/components/contact-form';
import { metadata as meta } from '@/lib/site';
export const metadata=meta('Contact','Contact Md. Abdullah Anas about mobile engineering, Android, Kotlin Multiplatform and Flutter.','/contact/');
export default function Contact(){return <div className="page-shell"><Breadcrumb name="Contact" path="/contact/"/><PageIntro label="LET’S CONNECT" title="A conversation can be a good beginning." description="For engineering conversations, project enquiries or professional connections, reach out by email or find me on GitHub and LinkedIn."/><div className="contact-grid"><aside><h2>Say hello.</h2><a className="contact-email" href={`mailto:${personal.email}`}>{personal.email}</a><p>{personal.location}</p><div className="contact-socials"><a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div><p className="form-note">Currently a Mobile Application Developer at Bdjobs.com.</p></aside><ContactForm/></div></div>}
