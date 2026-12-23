import Image from 'next/image';
import { asset } from '@/lib/site';
type Shot = { file: string; caption: string; width: number; height: number };
const phone = (file: string, caption: string): Shot => ({ file, caption, width: 1080, height: 2400 });
const shots: Record<string, Shot[]> = {
  'kiddo': [phone('kiddo-home.jpg', 'Home'), phone('kiddo-math.jpg', 'Math game'), phone('kiddo-geometry.jpg', 'Geometry game'), phone('kiddo-sequence.jpg', 'Sequence game')],
  matching: [phone('matching-levels.jpg', 'Levels'), phone('matching-play.jpg', 'Gameplay'), phone('matching-complete.jpg', 'Level complete'), phone('matching-advanced.jpg', 'Advanced level')],
  'split-mate': [{ file: 'split-store.jpg', caption: 'Google Play listing', width: 1076, height: 840 }],
  'sales-dashboard': [phone('sales-launcher.jpg', 'App launcher — dashboard interface not shown')],
  'arduino-radar': [{ file: 'radar-research-1.jpg', caption: 'Research presentation', width: 960, height: 1280 }, { file: 'radar-research-2.jpg', caption: 'Research presentation with colleagues', width: 960, height: 1280 }],
  'hrm-application': ([
    ['hrm-03.jpg', 932, 2084], ['hrm-01.jpg', 1080, 2400], ['hrm-02.jpg', 1080, 2400],
    ['hrm-04.jpg', 816, 1776], ['hrm-05.jpg', 732, 1592], ['hrm-06.jpg', 832, 1800],
    ['hrm-07.jpg', 820, 1800], ['hrm-08.jpg', 952, 2080], ['hrm-09-safe.jpg', 836, 1804],
    ['hrm-10.jpg', 960, 2084], ['hrm-11.jpg', 800, 1764], ['hrm-12.jpg', 920, 2036],
    ['hrm-13.jpg', 748, 1656], ['hrm-14.jpg', 888, 1980],
  ] as [string, number, number][]).map(([file, width, height], i) => ({ file, width, height, caption: i === 0 ? 'HRM dashboard' : 'HRM screen (redacted where needed)' })),
  'experience-photos': [
    { file: 'bdjobs-office.jpg', caption: 'Bdjobs.com', width: 1276, height: 956 },
    { file: 'nnsel-office-1.jpg', caption: 'NNSEL', width: 1080, height: 810 },
    { file: 'nnsel-office-2.jpg', caption: 'NNSEL', width: 1076, height: 1400 },
  ],
  'bdjobs-ai': [
    phone('ai-match-02.jpg', 'AI matching flow'),
    { file: 'ai-match-01-safe.jpg', caption: 'Applied jobs insight (redacted)', width: 1080, height: 1904 },
    phone('ai-match-03-safe.jpg', 'Matching details (redacted)'),
    phone('ai-match-04-safe.jpg', 'Skills match (redacted)'),
  ],

};
export const getProjectShots = (slug: string) => shots[slug] ?? [];
export function ProjectPreview({ slug, title }: { slug: string; title: string }) {
  const shot = getProjectShots(slug)[0];
  if (!shot) return null;
  return <div className="media-preview">
    <Image src={asset(`/images/portfolio/${shot.file}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
  {slug === 'sales-dashboard' && <span className="media-preview-caption">{shot.caption}</span>}</div>;
}
export function ProjectGallery({ slug, title, heading = 'Project images' }: { slug: string; title: string; heading?: string }) {
  const images = getProjectShots(slug);
  if (!images.length) return null;
  return <section className="section project-gallery">
    <div className="section-heading"><h2>{heading}</h2></div>
    <p className="media-hint">Select an image to view it full size</p><div className="media-grid">
      {images.map(shot => <figure key={shot.file}>
        <a className="media-frame" href={asset(`/images/portfolio/${shot.file}`)} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${title}, ${shot.caption}`}>
          <Image src={asset(`/images/portfolio/${shot.file}`)} alt={`${title}: ${shot.caption}`} width={shot.width} height={shot.height} />
        </a>
        <figcaption>{shot.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}
