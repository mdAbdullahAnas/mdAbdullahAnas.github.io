import Image from 'next/image';
import { asset } from '@/lib/site';
import { shots } from '@/data/project-media';

export const getProjectShots = (slug: string) => shots[slug] ?? [];
export function ProjectPreview({ slug, title }: { slug: string; title: string }) {
  const shot = getProjectShots(slug)[0];
  if (!shot) return null;
  return <div className="media-preview">
    <Image src={asset(`/images/portfolio/${encodeURI(shot.file)}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
  {slug === 'sales-dashboard' && <span className="media-preview-caption">{shot.caption}</span>}</div>;
}
export function ProjectGallery({ slug, title, heading = 'Project images' }: { slug: string; title: string; heading?: string }) {
  const images = getProjectShots(slug);
  if (!images.length) return null;
  return <section className="section project-gallery">
    <div className="section-heading"><h2>{heading}</h2></div>
    <p className="media-hint">Select an image to view it full size</p><div className="media-grid">
      {images.map(shot => <figure key={shot.file}>
        <a className="media-frame" href={asset(`/images/portfolio/${encodeURI(shot.file)}`)} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${title}, ${shot.caption}`}>
          <Image src={asset(`/images/portfolio/${encodeURI(shot.file)}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
        </a>
        <figcaption>{shot.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}
