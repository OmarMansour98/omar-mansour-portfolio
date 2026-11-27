import MoreSelectedWork from '@/components/more-selected-work';
import SiteFooter from '@/components/site-footer';
import CaseStory from '@/components/case-story';

import {siteUrl} from '@/lib/site-url';
import {projects,asset} from '@/lib/projects';
export default function Project({slug}:{slug:string}){const p=projects[slug];return <main className="wrap case-study"><div className="case-hero"><h1>{p.title}</h1><p>{p.subtitle}</p></div><div className="facts"><div><b>My role</b>{p.role}</div><div><b>Scope</b>{p.scope}</div><div><b>Outcome</b>{p.outcome}</div></div><CaseStory slug={slug}/><MoreSelectedWork items={Object.entries(projects).filter(([key])=>key!==slug).map(([key,project])=>({title:project.title,href:'/work/'+key+'/'}))}/><SiteFooter/></main>}

