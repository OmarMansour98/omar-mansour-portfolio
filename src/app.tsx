import Home from '@/app/page';
import VisualWork from '@/app/visual-work/page';
import Project from '@/app/work/[slug]/page';
import Header from '@/components/header';
import Chat from '@/components/chat';
import ImageViewer from '@/components/image-viewer';
import { projects } from '@/lib/projects';
import { siteUrl } from '@/lib/site-url';
import AdminCase from '@/components/admin-case';
import MobileCase from '@/components/mobile-case';

export const routes = ['/', '/visual-work/', '/work/operations/', '/work/mobile/', ...Object.keys(projects).map(slug => '/work/' + slug + '/')];
export function titleFor(path: string) {
  if(path.startsWith('/work/operations'))return 'Vosita admin tools — Omar Mansour';
  if(path.startsWith('/work/mobile'))return 'Vosita mobile app redesign — Omar Mansour';
  const slug = path.split('/')[2];
  return (projects[slug]?.title || (path.startsWith('/visual-work') ? 'Brand & Motion' : path === '/' ? 'Product & UX Designer' : 'Page not found')) + ' â€” Omar Mansour';
}
export default function App({ path }: { path: string }) {
  const slug = path.split('/')[2];
  const cleanPath=path.replace(/\/$/, '');
  const content = path === '/' ? <Home/> : cleanPath==='/work/operations'?<AdminCase/>:cleanPath==='/work/mobile'?<MobileCase/>: cleanPath === '/visual-work' ? <VisualWork/> : /^\/work\/[^/]+\/?$/.test(path) && projects[slug] ? <Project slug={slug}/> : <main className="wrap"><section className="case-hero"><h1>Page not found.</h1><p><a href={siteUrl('/')}>Return to Omar’s portfolio</a></p></section></main>;
  return <><Header homePath="/"/>{content}<Chat/><ImageViewer/></>;
}
