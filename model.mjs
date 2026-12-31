import {modules,websitePages,statuses,allowed} from './schema.mjs';
const today=()=>new Date().toISOString();
let serial=0;
const id=()=>globalThis.crypto?.randomUUID?.()||'preview-'+Date.now()+'-'+(++serial);
const clone=x=>JSON.parse(JSON.stringify(x));
const make=(title,data={},status='Draft')=>({id:id(),title,...data,status,updated:today(),revision:1,history:[]});
export function initialState(){
 const data=Object.fromEntries(Object.entries(modules).filter(([,m])=>m.fields).map(([k])=>[k,[]]));
 data.applications=[
 make('Demo Applicant A',{email:'applicant-a@example.invalid',designation:'Chief Risk Officer',organisation:'Example Financial Institution',linkedin:'https://example.invalid/profile/a',chapters:['Risk & Analytics','Chennai'],submitted:'2026-12-28'},'Pending'),
 make('Demo Applicant B',{email:'applicant-b@example.invalid',designation:'VP Treasury',organisation:'Example Bank',linkedin:'https://example.invalid/profile/b',chapters:['AI in Banking'],submitted:'2026-12-27'},'Under review'),
 make('Demo Applicant C',{email:'applicant-c@example.invalid',designation:'Head of Innovation',organisation:'Example Capital',linkedin:'https://example.invalid/profile/c',chapters:['FinTech'],submitted:'2026-12-25'},'Approved')];
 data.partnerships=[make('Demo partnership enquiry',{email:'partner@example.invalid',organisation:'Example Foundation',designation:'Director',objective:'Executive roundtables',consent:true},'New')];
 data.enquiries=[make('Demo speaking enquiry',{email:'speaker@example.invalid',organisation:'Example Institution',topics:['Speaking'],region:'Chennai'},'Open')];
 data.subscribers=[make('newsletter@example.invalid',{consent:true},'Subscribed')];
 const sections=[
 ['Hero introduction','Member stories','Impact statistics','Ways to engage','Industry networks','Collaboration','Featured engagements','Featured insights','Call to action'],
 ['Hero introduction','Governance & Operating Philosophy','Leadership & Community Architecture','Strategic Anchors','Senior Decision-Maker','Call to action'],
 ['Hero introduction','Sectoral Chapters','City Chapters','Interest-Based Communities','Community benefits','Membership application introduction'],
 ['Hero introduction','Strategic Engagement Models','Why Partner with IFF','Institutional Inquiry Dossier'],
 ['Hero introduction','Upcoming engagements','Concluded sessions','Topic proposal'],
 ['Hero introduction','Featured resource','Institutional Knowledge Repository','Executive Dispatch','Contribute CTA'],
 ['Code of Conduct','Community Rules','Brand Framework','Official Logo Variants'],
 ['Hero introduction','Express Your Interest','Contact information']
 ];
 for(let i=0;i<websitePages.length;i++)for(let j=0;j<sections[i].length;j++)data.pages.push(make(sections[i][j],{page:websitePages[i],heading:sections[i][j],description:'Illustrative section. Actual website content will be mapped during integration.',order:j+1,visible:true},'Draft'));
 data.homepage=['Hero text','Impact statistic','Announcement','Featured event','Featured knowledge','Partner logo','Engagement card','Community card','Call to action'].map((category,i)=>make(category,{category,order:i+1,visible:true}));
 data.hero=Array.from({length:8},(_,i)=>make('Hero image '+(i+1),{order:i+1,visible:true,position:'Center'}));
 data.leadership=[make('Demo council member',{category:'Advisory Council',designation:'Executive leader',organisation:'Example Bank',order:1}),make('Demo founding member',{category:'Founding Team',designation:'Community lead',organisation:'Example Institution',order:2})];
 data.communities=[make('Risk & Analytics',{category:'Sectoral Chapter',description:'Demo chapter',order:1},'Published'),make('Chennai',{category:'City Chapter',order:2},'Draft'),make('Book Club',{category:'Interest-Based Community',order:3},'Draft')];
 data.events=[make('Example leadership roundtable',{category:'Roundtable',date:'2027-01-22',timezone:'Asia/Kolkata',venue:'Example venue',registrationStatus:'Coming soon',classification:'Upcoming',order:1},'Published'),make('Example financial sector webinar',{category:'Webinar',date:'2027-02-05',timezone:'Asia/Kolkata',venue:'Online',sessionVisibility:'Restricted (future backend)',registrationStatus:'Coming soon',classification:'Upcoming',order:2},'Draft')];
 data.knowledge=[make('Example financial research report',{category:'Report',author:'Demo research team',download:true,audience:'Public',order:1},'Draft'),make('Example institutional insights',{category:'Article',author:'Demo editor',audience:'Public',order:2},'Published')];
 data.testimonials=[make('Demo member',{designation:'BFSI professional',description:'Illustrative member feedback.',order:1})];
 data.brand=[make('Brand guidelines',{category:'Brand guideline',version:'1.0',order:1}),make('Community code of conduct',{category:'Code of Conduct',order:2})];
 data.settings=['Header','Navigation link','Footer','Social link','Contact','Legal','SEO','Announcement','Logo'].map((category,i)=>make(category,{category,order:i+1,visible:true}));
 data.admins=[make('Demo administrator',{email:'admin@example.invalid',role:'Super Admin'},'Active')];
 return {data,log:[]};
}
export function validate(key,values,records=[],recordId=''){
 const m=modules[key];const errors=[];
 for(const f of m.fields){
  const v=values[f.key];
  if(f.required&&(v===undefined||v===null||v===''||(typeof v==='string'&&!v.trim())||(Array.isArray(v)&&!v.length)))errors.push(f.label+' is required.');
  if(f.type==='url'&&v){try{const u=new URL(v,'https://iff.invalid');if(!['https:','http:'].includes(u.protocol)||(!/^https?:\/\//i.test(v)&&!/^\/(?!\/)/.test(v)))throw 0;}catch{errors.push(f.label+' must be an HTTP(S) URL or a site-relative path beginning with /.')}}
  if(f.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))errors.push(f.label+' must be a valid email.');
  if(f.type==='number'&&v!==''&&v!=null&&(!Number.isInteger(Number(v))||Number(v)<(f.min??0)||(f.max!==undefined&&Number(v)>f.max)))errors.push(f.label+' is out of range.');
  if(f.type==='select'&&v&&!f.options.includes(v))errors.push(f.label+' must be a listed option.');
  if(f.type==='multi'&&v&&(!Array.isArray(v)||v.some(x=>!f.options.includes(x))))errors.push(f.label+' contains an invalid option.');
 }
 if(key==='hero'&&records.some(r=>r.id!==recordId&&Number(r.order)===Number(values.order)))errors.push('This hero slot already exists. Reorder existing slots instead.');
 if(key==='events'&&values.start&&values.end&&values.end<=values.start)errors.push('End time must be after start time for same-day events.');
 return errors;
}
export function writeRecord(state,key,role,values,recordId,status){
 if(!allowed(role,key,'write'))throw Error('Read-only preview role.');
 if(!statuses(modules[key]).includes(status))throw Error('Invalid status.');
 const records=state.data[key];const old=records.find(r=>r.id===recordId);
 if(recordId&&!old)throw Error('Record not found.');
 if(modules[key].fixedSlots&&!old)throw Error('The eight hero slots are fixed.');
 const errors=validate(key,values,records,recordId);if(errors.length)throw Error(errors.join(' '));
 const fields=Object.fromEntries(modules[key].fields.map(f=>[f.key,values[f.key]]));
 const record={...fields,id:old?.id||id(),status,updated:today(),revision:(old?.revision||0)+1,history:old?[{...clone(old),history:[]},...old.history]:[]};
 if(old)records[records.indexOf(old)]=record;else records.push(record);
 log(state,key,record,old?'Updated':'Created');
 if(status==='Published'&&old?.status!=='Published')log(state,key,record,'Published');
 if(old?.status==='Published'&&status!=='Published')log(state,key,record,'Unpublished');
 return record;
}
export function log(state,key,record,action){state.log.unshift({id:id(),module:key,title:record.title||'(untitled)',action,at:today(),revision:record.revision||1,actor:'Demo administrator'});}
export function deleteRecord(state,key,role,recordId){
 if(!allowed(role,key,'write')||modules[key].fixedSlots)throw Error('Deletion is not available.');
 const records=state.data[key];const r=records.find(x=>x.id===recordId);if(!r)throw Error('Record not found.');
 if(key==='media'&&r.asset&&Object.entries(state.data).some(([k,arr])=>k!=='media'&&arr.some(x=>Object.values(x).some(v=>v&&typeof v==='object'&&v.url===r.asset.url))))throw Error('This file is used by another record. Remove its references first.');
 records.splice(records.indexOf(r),1);log(state,key,r,'Deleted');
}
export function moveRecord(state,key,role,recordId,delta){
 if(!allowed(role,key,'write'))throw Error('Read-only preview role.');
 const rows=state.data[key].filter(r=>r.order!==undefined).slice().sort((a,b)=>Number(a.order)-Number(b.order));
 const i=rows.findIndex(r=>r.id===recordId),j=i+delta;
 if(i<0||j<0||j>=rows.length)return false;
 const a=rows[i],b=rows[j];[a.order,b.order]=[b.order,a.order];a.updated=b.updated=today();log(state,key,a,'Reordered');return true;
}
export const sortedRows=(rows,sort='updated')=>rows.slice().sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='order'?(Number(a.order)||0)-(Number(b.order)||0):String(b.updated).localeCompare(String(a.updated)));
export function filterRows(rows,query='',status='',page=''){const q=query.toLowerCase().trim();return rows.filter(r=>(!status||r.status===status)&&(!page||r.page===page)&&(!q||Object.entries(r).some(([k,v])=>!['history','id'].includes(k)&&typeof v!=='object'&&String(v).toLowerCase().includes(q))));}
export const csvCell=v=>'"'+String(v??'').replace(/^[\s]*[=+\-@\t\r]/,"'$&").replaceAll('"','""')+'"';
export function toCSV(rows,fields){const keys=fields.map(f=>f.key).concat('status','updated');return [keys.map(csvCell).join(','),...rows.map(r=>keys.map(k=>csvCell(Array.isArray(r[k])?r[k].join('; '):typeof r[k]==='object'?r[k]?.name||'':r[k])).join(','))].join('\r\n')}
