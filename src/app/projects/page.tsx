import { Breadcrumb, PageIntro, ContactCTA } from '@/components/shared';
import { ProjectFilter } from '@/components/project-filter';
import { metadata as meta } from '@/lib/site';
export const metadata=meta('Projects','Explore Split Mate, Kiddo and Matching by Md. Abdullah Anas.','/projects/');
export default function Projects(){return <><div className="page-shell"><Breadcrumb name="Projects" path="/projects/"/><PageIntro label="PROJECT PORTFOLIO" title="Mobile apps" description="Track shared expenses with Split Mate, learn through play with Kiddo, or test your memory with Matching."/><ProjectFilter/></div><ContactCTA/></>}
