import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const root=join(process.cwd(),'out');
const base=(process.env.NEXT_PUBLIC_BASE_PATH??'/').replace(/\/$/,'');
const routes=['','about','experience','projects','skills','education','research','contact',...['split-mate','kiddo','bdjobs-main-app','sales-dashboard','matching','hrm-application','school-management-system','alisd-net','arduino-radar'].map(p=>`projects/${p}`)];
for(const route of routes){const file=join(root,route,'index.html');assert(existsSync(file),`Missing route ${route}`);const html=readFileSync(file,'utf8');assert(/<h1[ >]/.test(html),`No h1: ${route}`);assert(html.includes('rel="canonical"'),`No canonical: ${route}`);assert(!html.includes('localhost'),`Localhost metadata: ${route}`);assert(!html.includes('href="#"'),`Placeholder link: ${route}`)}
let checked=0;const errors=[];
function walk(dir){for(const name of readdirSync(dir)){const file=join(dir,name);if(statSync(file).isDirectory())walk(file);else if(name.endsWith('.html')){const html=readFileSync(file,'utf8');for(const match of html.matchAll(/(?:href|src)="([^"?#]+)(?:[?#][^"]*)?"/g)){let url=match[1].replaceAll('&amp;','&');if(!url.startsWith('/')||url.startsWith('//'))continue;if(base&&!(url===base||url.startsWith(base+'/'))){errors.push(`${file}: missing base path ${url}`);continue}url=base?url.slice(base.length):url;try{url=decodeURIComponent(url)}catch{}const target=join(root,url);if(!existsSync(target))errors.push(`${file}: missing ${url}`);checked++}}}}
walk(root);
for(const file of ['404.html','sitemap.xml','robots.txt','files/resume.pdf','images/og.png','icons/favicon.svg','.nojekyll'])assert(existsSync(join(root,file)),`Missing ${file}`);
assert.deepEqual(errors,[]);
console.log(`Verified ${routes.length} routes, ${checked} internal link/asset references, metadata, resume, sitemap, robots and 404.`);

const portfolio = join(root, 'images', 'portfolio');
for (const entry of readdirSync(portfolio, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue;
  assert(/\.jpg$/i.test(entry.name), `Unexpected portfolio asset: ${entry.name}`);
}
