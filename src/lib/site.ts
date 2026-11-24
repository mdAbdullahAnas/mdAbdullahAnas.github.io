import type { Metadata } from 'next';
import { personal } from '@/data/personal';
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '/Website').replace(/\/$/, '');
export const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mdabdullahanas.github.io').replace(/\/$/, '');
export const asset = (path:string) => `${basePath}${path}`;
export const absolute = (path:string) => `${origin}${basePath}${path}`;
export function metadata(title:string, description:string, path:string): Metadata {
 return {title,description,alternates:{canonical:absolute(path)},openGraph:{title:`${title} | ${personal.name}`,description,url:absolute(path),type:'website',images:[{url:absolute('/images/og.png'),width:1200,height:630,alt:personal.name}]},twitter:{card:'summary_large_image',title,description,images:[absolute('/images/og.png')]}};
}
