// First-phase UI contract. All examples are synthetic; do not enter live applicant data.
const field = (key, label, type='text', extra={}) => ({key,label,type,...extra});
const required = (key,label,type='text',extra={}) => field(key,label,type,{required:true,...extra});
const title = required('title','Title');
const description = field('description','Description','textarea');
const photo = field('image','Image','image');
const alt = field('alt','Alternative text');
const URL = (key,label) => field(key,label,'url');
const select = (key,label,options) => field(key,label,'select',{options});
const date = (key,label) => field(key,label,'date');
const order = field('order','Display order','number',{min:1});
const visible = field('visible','Show on preview','checkbox');
const section = [title,field('heading','Heading'),field('subheading','Subheading'),description,photo,alt,field('button','Button label'),URL('link','Button destination'),field('document','Downloadable document','pdf'),order,visible];
const applicant = [required('title','Full legal name'),required('email','Institutional work email','email'),required('designation','Designation / title'),required('organisation','Current organisation'),required('linkedin','LinkedIn profile','url'),field('chapters','Preferred chapters & clubs','multi',{options:['AI in Banking','FinTech','Insurance','Wealthtech','Risk & Analytics','Payments & Lending','Data Privacy & Security','Delhi NCR','Chandigarh','Chennai','Jaipur','Mumbai','Pune','Hyderabad','Bengaluru','Dubai','Photography Club','Music Club','Book Club','Real Estate Club','Sports Club','Bikers Club']}),field('summary','Executive experience summary','textarea'),date('submitted','Submission date'),field('assigned','Assigned administrator'),field('notes','Internal notes / follow-up','textarea')];
const roles=['Super Admin','CRM Manager','Content Manager','Viewer'];
const pageNames=['Home','About Us','For Professionals','For Organisations','Events','Knowledge Hub','Brand & Conduct','Contact Us'];
export const groups=[
 {label:'Overview',modules:['dashboard']},
 {label:'CRM',modules:['applications','partnerships','enquiries','subscribers']},
 {label:'Website management',modules:['pages','homepage','hero','leadership','communities','events','knowledge','testimonials','brand']},
 {label:'Media',modules:['media','gallery']},
 {label:'Administration',modules:['admins','roles','audit','publishing','settings']}
];
const content=(label,icon,subtitle,fields,extra={})=>({label,icon,subtitle,fields,kind:'content',...extra});
const crm=(label,icon,subtitle,fields,statuses)=>({label,icon,subtitle,fields,kind:'crm',statuses});
export const modules={
 dashboard:{label:'Dashboard',icon:'layout-dashboard',subtitle:'A complete view of your IFF workspace.'},
 applications:crm('Membership applications','users','Review and manage professional membership submissions.',applicant,['Pending','Under review','Approved','Rejected']),
 partnerships:crm('Organisations & partnerships','handshake','Track institutional partnership discussions.',[required('title','Contact full name'),required('email','Official corporate email','email'),required('organisation','Organisation name'),required('designation','Designation / executive role'),select('objective','Primary partnership objective',['Strategic partnerships','Sponsorship opportunities','Executive roundtables','Thought leadership','Community engagement','Brand collaborations']),field('themes','Key themes / target audience','textarea'),field('consent','Prospectus confidentiality consent','checkbox'),date('submitted','Submission date'),field('assigned','Assigned administrator'),field('notes','Follow-up notes','textarea')],['New','In progress','Resolved','Closed']),
 enquiries:crm('Contact enquiries','mail','Manage incoming expressions of interest.',[required('title','Full name'),required('email','Work email','email'),required('organisation','Organisation'),field('region','City / region'),field('topics','Interest categories','multi',{options:['Membership','Partnership','Speaking','Events']}),field('message','Brief note','textarea'),date('submitted','Submission date'),field('assigned','Assigned administrator'),field('notes','Follow-up notes','textarea')],['Open','In progress','Resolved']),
 subscribers:crm('Newsletter subscribers','send','Manage Executive Dispatch subscriptions.',[required('title','Subscriber email','email'),date('submitted','Subscription date'),field('consent','Consent recorded','checkbox'),field('notes','Notes','textarea')],['Subscribed','Unsubscribed']),
 pages:content('Website pages','files','Manage content sections across the eight public pages.',[required('page','Website page','select',{options:pageNames}),...section.slice(0,-1),field('visible','Show section','checkbox'),field('seoTitle','SEO title'),field('seoDescription','SEO description','textarea'),photo].filter((f,i,a)=>a.findIndex(g=>g.key===f.key)===i),{pageFilter:true}),
 homepage:content('Homepage','house','Edit landing page copy, featured content, statistics and announcements.',[select('category','Section',['Hero text','Impact statistic','Announcement','Featured event','Featured knowledge','Partner logo','Engagement card','Community card','Call to action']),...section]),
 hero:content('Hero carousel','images','Manage the eight homepage hero slots without changing the opening animation.',[title,required('order','Slot number','number',{min:1,max:8}),photo,alt,field('mobileImage','Mobile image','image'),select('position','Image positioning',['Center','Top','Bottom','Left','Right']),visible],{fixedSlots:true}),
 leadership:content('Leadership & Advisory Council','users-round','Manage founding team, council profiles and member photographs.',[required('title','Full name'),required('category','Council / team','select',{options:['Founding Team','Advisory Council','Industry Councils','Community Volunteer','Governing Council','Leadership Team','Professional Committee']}),field('designation','Designation'),field('organisation','Organisation'),field('bio','Professional biography','textarea'),photo,alt,URL('linkedin','LinkedIn profile'),order]),
 communities:content('Professional communities','network','Manage sectoral chapters, city chapters and interest-based clubs.',[title,select('category','Community type',['Sectoral Chapter','City Chapter','Interest-Based Community']),description,field('eligibility','Eligibility','textarea'),photo,alt,URL('link','Application link'),order]),
 events:content('Events & webinars','calendar','Plan and publish engagements, online sessions and recordings.',[title,required('category','Event type','select',{options:['Roundtable','Webinar','Networking Experience','Conference','Workshop','Other']}),description,required('date','Event date','date'),field('start','Start time','time'),field('end','End time','time'),field('timezone','Time zone'),field('venue','Venue / platform'),photo,alt,field('speakers','Speakers and designations','textarea'),field('speakerPhoto','Speaker photograph','image'),URL('registration','Registration link'),URL('session','Webinar session / joining link'),select('sessionVisibility','Session link visibility',['Restricted (future backend)','Public']),URL('recording','Recording link'),field('document','Related document','pdf'),field('featured','Featured event','checkbox'),select('registrationStatus','Registration status',['Open','Closed','Coming soon']),select('classification','Event classification',['Upcoming','Past']),order]),
 knowledge:content('Institutional knowledge repository','book-open','Publish articles, reports, podcasts, webinars and full PDF downloads.',[title,required('category','Resource type','select',{options:['Blog','Report','Article','Research paper','White paper','Podcast','Webinar','Presentation','Other']}),field('author','Author'),field('organisation','Organisation'),description,field('article','Article body','textarea'),date('date','Publication date'),field('tags','Tags'),photo,alt,field('document','Full PDF document','pdf'),URL('external','External resource / recording'),field('download','Allow download','checkbox'),select('audience','Visibility',['Public','Members only (future backend)']),field('featured','Featured resource','checkbox'),order]),
 testimonials:content('Testimonials','message-square','Manage member stories and endorsements.',[required('title','Person name'),field('designation','Designation'),field('organisation','Organisation'),required('description','Testimonial','textarea'),photo,alt,order,field('featured','Featured','checkbox')]),
 brand:content('Brand & conduct','shield','Maintain official logos, guidelines, community rules and policies.',[title,select('category','Resource type',['Code of Conduct','Brand guideline','Policy','Logo','Other']),description,photo,alt,field('document','Downloadable PDF','pdf'),field('version','Document version'),order]),
 media:content('Media library','image','Browse and attach local preview files; no files are uploaded.',[title,required('asset','Media file','file'),alt,field('category','Folder / category'),description],{media:true}),
 gallery:content('Photo gallery','camera','Manage individual photographs in event-based albums.',[title,field('album','Album'),description,required('image','Photograph','image'),alt,field('cover','Album cover','checkbox'),order]),
 admins:{label:'Admin users',icon:'user-cog',subtitle:'Prototype administrator management; no accounts are created.',kind:'admin',statuses:['Invited','Active','Inactive'],fields:[required('title','Name'),required('email','Email','email'),required('role','Role','select',{options:roles}),field('notes','Notes','textarea')]},
 roles:{label:'Roles & permissions',icon:'lock',subtitle:'Proposed permissions for client review. Not security enforcement.',kind:'roles'},
 audit:{label:'Audit log',icon:'history',subtitle:'Review actions performed within this browser preview only.',kind:'audit'},
 publishing:{label:'Publishing history',icon:'clock',subtitle:'Track simulated content publication and revisions.',kind:'publishing'},
 settings:content('Website settings','settings','Edit global logo, navigation, footer, contact and SEO content.',[title,select('category','Setting type',['Header','Navigation link','Footer','Social link','Contact','Legal','SEO','Announcement','Logo']),description,field('button','Link label'),URL('link','Destination / external URL'),photo,alt,field('email','Contact email','email'),field('phone','Contact phone'),field('seoTitle','SEO title'),field('seoDescription','SEO description','textarea'),order,visible])
};
export const contentStatuses=['Draft','Published','Archived'];
export const allRoles=roles;
export const websitePages=pageNames;
export const sitePaths=['index.html','about.html','professionals.html','organisations.html','events.html','knowledge-hub.html','brand-conduct.html','contact.html'];
export const stateLabels=['Draft','Published','Archived'];
export function statuses(m){return m.statuses||contentStatuses}
export function allowed(role,key,action='read'){
 if(role==='Super Admin')return true;
 if(key==='dashboard')return action==='read';
 if(role==='Viewer')return action==='read'&&!['applications','partnerships','enquiries','subscribers','admins','roles','audit'].includes(key);
 if(role==='CRM Manager')return ['applications','partnerships','enquiries','subscribers'].includes(key);
 if(role==='Content Manager')return !['applications','partnerships','enquiries','subscribers','admins','roles','audit'].includes(key) && (key!=='publishing'||action==='read');
 return false;
}
