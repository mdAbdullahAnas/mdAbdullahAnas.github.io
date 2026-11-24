import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { absolute } from '@/lib/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return ['','about','experience','projects','skills','education','research','contact',...projects.map(p=>`projects/${p.slug}`)].map(path=>({url:absolute(`/${path}${path?'/':''}`),changeFrequency:'monthly' as const,priority:path?0.7:1}))}
