import { ProjectGallery } from '@/components/project-media';
import { ProjectCard } from '@/components/projects';
import { Breadcrumb, PageIntro, Role, ContactCTA } from '@/components/shared';
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { metadata as meta } from '@/lib/site';

export const metadata = meta('Experience', 'Mobile development at Bdjobs.com and NNSEL, including the Bdjobs Main App, Sales Dashboard and HRM Application.', '/experience/');

export default function Experience() {
  return <>
    <div className="page-shell">
      <Breadcrumb name="Experience" path="/experience/" />
      <PageIntro label="PROFESSIONAL JOURNEY" title="Work experience" description="Mobile applications I worked on at Bdjobs.com and NNSEL." />
      {experience.map((role, index) => (
        <section key={role.company} className="section" aria-label={role.company}>
          <div className="timeline"><Role e={role} i={index} /></div>
          <div className="project-grid">
            {role.projectSlugs.map(slug => {
              const project = projects.find(item => item.slug === slug);
              if (!project) throw new Error(`Unknown project: ${slug}`);
              return <ProjectCard key={slug} project={project} />;
            })}
          </div>
          <ProjectGallery slug={role.office} title={role.company} heading={`At ${role.company}`} />
        </section>
      ))}
    </div>
    <ContactCTA />
  </>;
}
