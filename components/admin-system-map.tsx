'use client';
import {useState} from 'react';

type Page={name:string;actions:string[]};
type Branch={id:string;name:string;groups:{name?:string;pages:Page[]}[]};
const branches:Branch[]=[
 {id:'patients',name:'Patients',groups:[{pages:[{name:'Active patients',actions:['Find a patient','Deactivate account']},{name:'Inactive patients',actions:['Find a patient','Reactivate account']}]}]},
 {id:'providers',name:'Providers',groups:[
  {name:'Accounts',pages:[{name:'Provider list',actions:['Active / To be claimed / Inactive','Inspect profile and practice details','Add provider or bulk import','Edit in Super Admin Mode','Activate or deactivate']}]},
  {name:'Account verification',pages:[{name:'Signup requests',actions:['Pending / Rejected','Inspect practice details','Approve or reject']},{name:'Removed active providers',actions:['Review account information','Edit, approve or reject']}]},
  {name:'To-be-claimed profiles',pages:[{name:'Profile claim requests',actions:['Review claimant information','Accept or reject claim']},{name:'Profile removal requests',actions:['Read removal reason','Accept or reject request']},{name:'Unlinked managed providers',actions:['Review account after group separation','Edit, approve or reject','Record rejection reason']}]},
  {name:'Requests',pages:[{name:'BAA requests',actions:['Pending / Done','Mark request as done']},{name:'Appointment requests',actions:['Pending / Addressed','Inspect patient, provider and practice','Track provider and admin handling','Filter and export']}]}]},
 {id:'groups',name:'Groups',groups:[{pages:[{name:'Group list',actions:['Active / Inactive','Add a group and its locations','Open linked providers','Edit in Super Admin Mode','Activate or deactivate']},{name:'Registration requests',actions:['Pending / Rejected','Inspect location details','Approve or reject']},{name:'BAA requests',actions:['Pending / Done','Mark request as done']}]}]},
 {id:'system',name:'System Info',groups:[{name:'Insurance',pages:[{name:'Insurance carriers',actions:['Find carrier','Add carrier and plans','Update carrier picture','Delete carrier']},{name:'Insurance plans',actions:['Find plans by carrier','Expand a carrier’s plan list','Add or remove plan']}]},{name:'Specialties & reasons',pages:[{name:'Specialties',actions:['Find or add specialty']},{name:'Appointment reasons',actions:['Find reasons by specialty','Expand reason list','Add reason']}]},{pages:[{name:'Credentials',actions:['Find or add professional credential']}]}]}
];
export default function AdminSystemMap(){
 const [expanded,setExpanded]=useState<string[]>([]);

 return <figure className="admin-branch-map" aria-label="Vosita admin pages and actions">
  <div className="admin-map-scroll" tabIndex={0} role="region" aria-label="Branching admin map"><div className="admin-tree admin-tree-all">
   <div className="admin-tree-root">Vosita admin</div>
   <ul className="admin-tree-branches">{branches.map(branch=><li className="admin-tree-branch" key={branch.id}><h3>{branch.name}</h3><ul className="admin-tree-groups">{branch.groups.map((group,i)=><li key={i}>{group.name&&<div className="admin-tree-group-name">{group.name}</div>}<ul className="admin-tree-pages">{group.pages.map(page=>{const id=branch.id+'-'+page.name;const open=expanded.includes(id);return <li key={id}><button className="admin-tree-page" type="button" aria-expanded={open} aria-controls={'actions-'+id.replaceAll(' ','-')} onClick={()=>setExpanded(current=>current.includes(id)?current.filter(item=>item!==id):[...current,id])}>{page.name}<span aria-hidden="true">{open?'−':'+'}</span></button>{open&&<ul className="admin-tree-action-list" id={'actions-'+id.replaceAll(' ','-')}>{page.actions.map(action=><li key={action}>{action}</li>)}</ul>}</li>})}</ul></li>)}</ul></li>)}</ul>
  </div></div>
 </figure>
}
