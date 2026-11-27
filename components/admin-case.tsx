import MoreSelectedWork from '@/components/more-selected-work';
import SiteFooter from '@/components/site-footer';
import AdminSystemMap from '@/components/admin-system-map';
import CaseNavigation from '@/components/case-navigation';
import {siteUrl} from '@/lib/site-url';

const chapters=[{title:'The challenge'},{title:'Organizing the admin'},{title:'Finding linked providers'},{title:'Reviewing account changes'},{title:'Supporting provider accounts'},{title:'What I learned'}];

function Chapter({index,children}:{index:number;children:React.ReactNode}){return <section className="case-chapter admin-chapter" id={'chapter-'+index}><header><h2>{chapters[index].title}</h2></header><div className="chapter-content story-body">{children}</div></section>}
function Screen({name,alt,width=1195,height=770}:{name:string;alt:string;width?:number;height?:number}){return <figure className="admin-screen"><a href={siteUrl('/assets/case-studies/'+name)} aria-label={'Enlarge '+alt}><img src={siteUrl('/assets/case-studies/'+name)} alt={alt} width={width} height={height} loading="lazy"/></a></figure>}

export default function AdminCase(){return <main className="wrap admin-case case-study">

  <header className="case-hero"><h1>Vosita admin tools</h1><p>Turning connected accounts, changing responsibilities and complex support tasks into a navigable admin experience for Vosita.</p></header>
  <div className="facts"><div><b>My role</b>Product design, from requirements and information architecture to flows and UI</div><div><b>Scope</b>Provider, group and patient administration; shared system information</div><div><b>Outcome</b>Connected workflows for account management and provider support</div></div>
  <section className="case-overview"><h2>Overview</h2><div className="story-body"><p>Behind Vosita’s patient-facing experience is a support team managing providers, groups and the information those accounts rely on. Their work crosses account boundaries: a provider may belong to a group, be managed without their own login, or need a review when that relationship changes.</p><p>My challenge was to translate that breadth of requirements into an interface staff could understand and act on. The goal was to reduce the effort of finding the right account, understanding its state and taking the next action while keeping the system workable as requirements evolved.</p><p>I led the design of these admin tools, translating requirements into the information architecture, user flows and interface details. Over four years at Vosita, I developed and refined the experience through ongoing work with the team.</p></div></section>
  <CaseNavigation chapters={[{title:'The challenge',id:'chapter-0'},{title:'Information structure',id:'chapter-1'},{title:'Account workflows',id:'chapter-2'},{title:'Account support',id:'chapter-4'},{title:'What I learned',id:'chapter-5'}]}/>
  <Chapter index={0}>
    <p>Support staff need to do more than find a provider’s profile. They review signups, handle account changes and manage information on behalf of providers and groups. The right action depends on the account’s status and who is responsible for it.</p>
    <p>For example, a group can manage a provider who has no login credentials. If that provider leaves the group, support needs a way to review the change and help establish how the account will be managed next.</p>
    <p>I needed to make three things clear:</p>
    <ul className="story-bullets"><li>Where to find the account or request.</li><li>What its current status means.</li><li>What support can do next, and on whose behalf.</li></ul>
  </Chapter>
  <Chapter index={1}>
    <p>I grouped account management into three main areas: patients, providers and groups. Each area gives staff a consistent starting point for finding records and handling related requests.</p>
    <p>Account lists and review queues have different jobs. Lists help staff find and manage accounts. Queues bring requests that need a decision into a dedicated workspace.</p>
    <AdminSystemMap/>
    <p>Shared information has its own home in System Info. Insurance plans sit under their carriers, appointment reasons under their specialties, and professional credentials in a shared list. Staff can maintain these once for use across the product, rather than inside individual accounts.</p>
    <p>This structure gives each task a starting point. The next step was connecting those areas when support needed to follow a relationship between accounts.</p>
  </Chapter>
  <Chapter index={2}>
    <p>A group and its providers are managed in separate areas, but support often needs to move between them. Sending staff back to a general provider search would make them rebuild context they already had.</p>
    <p>I made the linked-provider count on the group row a route into the provider list. Selecting it opens that list with the group filter applied, so staff can continue working with the same group’s providers.</p>
    <Screen name="figma-group-management.png" alt="Group list with account status tabs, locations and linked-provider counts" width={1920} height={1084}/>
    <p>This reuses the provider list and its controls while carrying the group relationship into the next view. The group area remains focused on the organization; provider-level work stays in the provider area.</p>
  </Chapter>
  <Chapter index={3}>
    <p>Finding an account is different from deciding what should happen when its relationship changes. I gave those decisions dedicated review queues, including Removed Active Providers and Unlinked Managed Providers.</p>
    <p>These queues separate different situations instead of treating every departure from a group as the same account change. Staff can inspect the provider’s information and choose an approval or rejection action in the relevant queue.</p>
    <Screen name="figma-unlinked-managed-providers.png" alt="Unlinked Managed Providers queue with account details and review actions" width={1920} height={1008}/>
    <p>For an unlinked managed provider, rejection includes reasons such as an invalid NPI, a duplicate account or an inability to verify the practice, plus an option to explain another reason. The decision is connected to the reason for it.</p>
    <p>I also kept account status separate from request status. Active, inactive and to-be-claimed describe provider accounts; pending and addressed describe appointment requests. In an appointment request, staff can see the patient, provider type, practice, insurance and handling status together, including whether the provider or admin team has addressed it.</p>
  </Chapter>
  <Chapter index={4}>
    <p>Some support tasks require working inside an account. Choosing Edit on a provider or group opens its workspace in Super Admin Mode.</p>
    <p>I kept a red banner visible throughout that workspace to identify the mode and the account being managed. An explicit Exit action, followed by confirmation, returns staff to the corresponding admin list.</p>
    <Screen name="01-provider-impersonation.jpg" alt="Provider workspace with the persistent Super Admin Mode banner and Exit control"/>
    <p>The workspace follows the account’s own organization. For providers, that includes identity, profile, insurance, locations, messages and settings. Groups have their own sections, including group information, group users and locations.</p>
    <p>Reusing these workspaces avoids a separate admin form for every account task. The trade-off is that the change of context must stay clear: staff need to know whose account they are changing, which controls apply and how to return. Plan-dependent restrictions and disabled controls also need to make sense in that support context.</p>
  </Chapter>
  <Chapter index={5}>
    <p>The design brings account lists, relationship-based navigation, review queues and account-level support into the same admin experience. Staff can start with an organization, find its providers, review a change in responsibility and enter the relevant account workspace.</p>
    <p>The central lesson was that organizing the navigation was only part of the problem. Each flow also had to explain what had changed, which action was available and whose account the administrator was acting on.</p>
    <p>To evaluate the efficiency goal, I would measure representative tasks: finding a group’s provider, resolving an account-transition request and completing an impersonated edit. Task time, backtracking and wrong-account errors would show where the experience still needs work.</p>
  </Chapter>
  <MoreSelectedWork items={[{title:"Vosita mobile app redesign",href:"/work/mobile/"},{title:"Vosita design system",href:"/work/design-system/"}]} backHref="/#work"/>
  <SiteFooter/>
</main>}
