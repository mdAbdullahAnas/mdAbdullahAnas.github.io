import Image from 'next/image';
import { asset } from '@/lib/site';
type Shot = { file: string; caption: string; width: number; height: number };
const phone = (file: string, caption: string): Shot => ({ file, caption, width: 1080, height: 2400 });
const shots: Record<string, Shot[]> = {
  'kiddo': [phone('kiddo-home.jpg', 'Home'), phone('kiddo-math.jpg', 'Math game'), phone('kiddo-geometry.jpg', 'Geometry game'), phone('kiddo-sequence.jpg', 'Sequence game')],
  matching: [phone('matching-levels.jpg', 'Levels'), phone('matching-play.jpg', 'Gameplay'), phone('matching-complete.jpg', 'Level complete'), phone('matching-advanced.jpg', 'Advanced level')],
  'split-mate': [{ file: 'split-store.jpg', caption: 'Google Play listing', width: 1076, height: 840 }],
};
export const getProjectShots = (slug: string) => shots[slug] ?? [];
export function ProjectPreview({ slug, title }: { slug: string; title: string }) {
  const shot = getProjectShots(slug)[0];
  if (!shot) return null;
  return <div className="media-preview">
    <Image src={asset(`/images/portfolio/${shot.file}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
  </div>;
}
export function ProjectGallery({ slug, title }: { slug: string; title: string }) {
  const images = getProjectShots(slug);
  if (!images.length) return null;
  return <section className="section project-gallery">
    <div className="section-heading"><h2>Project images</h2></div>
    <div className="media-grid">
      {images.map(shot => <figure key={shot.file}>
        <div className="media-frame">
          <Image src={asset(`/images/portfolio/${shot.file}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
        </div>
        <figcaption>{shot.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}
