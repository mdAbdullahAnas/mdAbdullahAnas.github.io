import { Breadcrumb, PageIntro, ContactCTA } from '@/components/shared';
import { ProjectFilter } from '@/components/project-filter';
import { metadata as meta } from '@/lib/site';
export const metadata=meta('Projects','Explore Android, Flutter, Kotlin Multiplatform, research and academic projects by Md. Abdullah Anas.','/projects/');
export default function Projects(){return <><div className="page-shell"><Breadcrumb name="Projects" path="/projects/"/><PageIntro label="PROJECT PORTFOLIO" title="Ideas, engineered into experiences." description="A selection of mobile applications, professional work and academic explorations. Each project brings a different problem into focus."/><ProjectFilter/><p className="preview-note">Project artwork is illustrative. It represents the project’s purpose and is not a screenshot of the shipped interface.</p></div><ContactCTA/></>}
