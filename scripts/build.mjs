import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { processSteps, faqs } from '../data/content.mjs';
import { dirname } from 'node:path';
import { services } from '../data/services.mjs';
import { articles } from '../data/insights.mjs';
import { siteLayout, esc, web, kicker, links, button } from './layout.mjs';
import { icon } from './icons.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const business = read('data/business.json');
const projects = read('data/projects.json');
const {base,orgId,name,contacts,shell} = siteLayout(business);
const routes = new Set();
function publish(path, title, description, body, trail=[], extra={}) {
  if (routes.has(path)) throw Error('Duplicate route '+path);
  const file = !path || path.endsWith('/') ? path+'index.html' : path;
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,shell({title,description,path,trail,...extra},body));
  routes.add(path);
}
const servicePath = s => 'services/'+s.slug+'/';
const insightPath = a => 'insights/'+a.slug+'/';
function serviceCard(s) {
  return `<details class="service"><summary><span class="iconbox">${icon(s.icon)}</span><span class="expander" aria-hidden="true">${icon('plus')}</span><h3>${esc(s.name)}</h3><span class="card-copy">${esc(s.intro)}</span></summary><div class="service-detail"><h4>Business problem</h4><p>${esc(s.problem)}</p><h4>Potential value</h4><p>${esc(s.value)}</p><a class="text-link" href="${servicePath(s)}">Explore ${esc(s.name)}</a></div></details>`;
}
const caseUrl = p => 'case-studies/'+p.slug+'.html';
const diagramIcons = [['chat','book','headset'],['document','route','chat'],['document','agent','layers']];
function miniDiagram(i) {
  return `<div class="mini-diagram mini-${i}" aria-hidden="true"><span class="node">${icon(diagramIcons[i][0])}</span><i></i><span class="node core">${icon(diagramIcons[i][1])}</span><i></i><span class="node">${icon(diagramIcons[i][2])}</span></div>`;
}
function demoLinks(p) {
  return links([[p.demoUrl,'Open live demo'],[p.videoUrl,'Watch demo video']].filter(([url]) => web(url)));
}
const status = p => `<span class="status">${esc(p.status)}</span>`;
function projectCard(p,i,root='') {
  return `<article class="project">${miniDiagram(i % diagramIcons.length)}<div class="project-inner">${status(p)}<h3>${esc(p.title)}</h3><p>${esc(p.solution)}</p><div class="project-links"><a href="${root}${caseUrl(p)}">Read the ${esc(p.category.toLowerCase())} case study</a>${demoLinks(p)}</div></div></article>`;
}
function worksheetDownload(root, compact=false) {
  const href = root+'assets/discovery-worksheet.pdf';
  if (compact) return `<a class="button primary" href="${href}" download>${icon('download')}Download discovery worksheet (PDF)</a>`;
  return `<a class="worksheet-download" href="${href}" type="application/pdf" download>
    <span class="iconbox">${icon('document')}</span>
    <span><strong>Download the discovery worksheet</strong><small>Fillable PDF · 2 pages</small></span>
    ${icon('download')}
  </a>`;
}
const inquiry = `<section class="inquiry" id="contact"><div class="wrap contact-grid"><div>${kicker('Contact')}<h2>Discuss your business problem.</h2><p>Start with one repetitive task, the tools involved, and what a better outcome would look like.</p></div><div class="contact-actions">${contacts.length ? contacts.map(([url,label],i) => `<a class="${i===0?'button primary':'contact-link'}" href="${esc(url)}">${i===0?icon('chat'):''}${label==='LinkedIn'?'Discuss your project on LinkedIn':esc(label)}</a>`).join('') : worksheetDownload('',true)}</div></div></section>`;
const home = `
<section class="hero"><div class="wrap hero-inner"><div class="hero-copy">${kicker('AI engineering & automation')}<h1>AI Engineering <span>That Solves Real</span> <em>Business Problems.</em></h1><p class="intro">We build intelligent AI agents, knowledge assistants, and automated workflows that help businesses simplify operations and reduce repetitive work.</p><div class="hero-actions"><a class="button primary" href="contact/">${icon('chat')}Discuss Your Business Problem</a><a class="button secondary" href="solutions/">${icon('play')}Explore Working Solutions</a></div></div><figure class="hero-art"><img src="assets/architecture.svg" width="610" height="415" alt="Exploded engineering diagram showing agent logic above a workflow layer and a data layer."><figcaption><i aria-hidden="true"></i> SYSTEM ARCHITECTURE <b>/</b> EXPLODED VIEW</figcaption></figure></div></section>
<section class="section services" id="services"><div class="wrap">${kicker('Our expertise')}<div class="section-heading"><h2>Engineering services</h2><p>Practical AI systems for the work that slows your business down.</p></div><div class="cards services-grid">${services.map(serviceCard).join('')}</div></div></section>
<section class="section problems"><div class="wrap split"><div>${kicker('Business problems')}<h2>Where work<br>gets stuck</h2></div><ul class="problem-list">${['Repetitive support requests','Scattered business knowledge','Manual data entry','Inefficient internal workflows','Slow customer responses','Disconnected business tools'].map(t=>`<li>${t}</li>`).join('')}</ul></div></section>
<section class="section solutions" id="solutions"><div class="wrap">${kicker('Project portfolio')}<div class="section-heading"><h2>Working solutions</h2><p>Explore the design and development status of our demonstration projects.</p></div><div class="cards">${projects.map((p,i)=>projectCard(p,i)).join('')}</div></div></section>
<section class="section studies" id="case-studies"><div class="wrap split"><div>${kicker('Case studies')}<h2>Inside the work</h2><p>Design notes for planned demonstrations using synthetic data. Each study includes the workflow, limitations, and evaluation plan.</p></div><div class="study-list">${projects.map(p=>`<a href="${caseUrl(p)}"><span class="iconbox">${icon(p.icon)}</span><span><small>${esc(p.category)}</small><strong>${esc(p.title)}</strong></span></a>`).join('')}</div></div></section>
<section class="section" id="process"><div class="wrap">${kicker('Our process')}<div class="section-heading"><h2>How we work</h2><p>One clearly defined workflow, from discovery to ongoing improvement.</p></div><ol class="steps">${processSteps.map(([t,d],i)=>`<li><span class="step-index">0${i+1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="section about" id="about"><div class="wrap split"><div>${kicker('About the studio')}<h2>Founder-led<br>AI engineering</h2></div><div><p class="about-lead">${name} works directly with business owners and operators to turn a specific operational problem into a testable solution.</p><p>Our initial focus is customer support and business workflow automation. We start with the tools your team already uses and design around the people responsible for the work.</p></div></div></section>
<section class="section" id="faq"><div class="wrap split"><div>${kicker('FAQ')}<h2>Common questions</h2></div><div class="faq-list">${faqs.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>${inquiry}`;
publish('',business.name+' | AI Engineering & Automation Services',business.description,home);
mkdirSync('case-studies',{recursive:true});
for (const p of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) throw Error('Invalid project slug');
  const list = (items,tag) => `<${tag}>${items.map(t=>'<li>'+esc(t)+'</li>').join('')}</${tag}>`;
  const sections = [['Business challenge',esc(p.problem)],['Requirements',esc(p.requirements)],['Proposed solution',esc(p.solution)+list(p.features,'ul')],['Workflow',list(p.workflow,'ol')],['Implementation',esc(p.implementation)],['Demonstration',esc(p.demonstration)],['Evaluation results',esc(p.evaluation)],['Limitations',esc(p.limitations)],['Potential next steps',esc(p.next)]];
  const article = `<section class="case-hero"><div class="wrap">${kicker(esc(p.category))}<h1>${esc(p.title)}</h1><div class="case-meta">${status(p)}<span>Synthetic-data demonstration project</span></div></div></section><div class="wrap case-layout"><nav aria-label="Case study sections"><strong>In this study</strong>${sections.map(([t],i)=>`<a href="#section-${i+1}">${t}</a>`).join('')}</nav><article>${sections.map(([t,d],i)=>`<section id="section-${i+1}"><h2>${t}</h2><div>${d}</div>${t==='Demonstration'?'<div class="project-links">'+demoLinks(p)+'</div>':''}</section>`).join('')}<a class="button primary" href="../contact/">Discuss a similar workflow</a></article></div>`;
  publish(caseUrl(p),p.title+' | '+business.name,p.solution,article,[['Case studies','case-studies/'],[p.title,caseUrl(p)]]);
}
function heading(label,title,intro,action='') {
  return `<section class="case-hero page-hero"><div class="wrap">${kicker(label)}<h1>${esc(title)}</h1><p class="page-intro">${esc(intro)}</p>${action}</div></section>`;
}
function listing(path,label,title,description,contents) {
  publish(path,title+' | '+business.name,description,heading(label,title,description)+contents,[[label,path]]);
}
const contactButton = (root,label='Discuss a discovery call') => button(root+'contact/',label);
const listItems = items => items.map(text=>`<li>${esc(text)}</li>`).join('');
const faqList = items => `<div class="faq-list">${items.map(([q,a])=>`<details><summary>${esc(q)}${icon('plus')}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const readingSection = (title,html) => `<section><h2>${esc(title)}</h2>${html}</section>`;
const paragraphs = lines => lines.map(line=>`<p>${esc(line)}</p>`).join('');
const related = (url,text) => `<a class="text-link" href="${esc(url)}">${esc(text)}</a>`;
function directoryCard(url,title,copy,symbol) {
  return `<article class="directory-card"><span class="iconbox">${icon(symbol)}</span><h3><a href="${esc(url)}">${esc(title)}</a></h3><p>${esc(copy)}</p></article>`;
}
const sectionWrap = html => `<div class="wrap section interior">${html}</div>`;

listing('services/','Services','AI engineering and automation services',
  'Choose an engineering service by the work your team needs to change, from customer conversations to the systems that move information between tools.',
  sectionWrap(`<h2>Choose a starting point</h2><div class="cards directory">${services.map(s=>directoryCard(s.slug+'/',s.name,s.intro,s.icon)).join('')}</div>
  ${readingSection('When the scope crosses two services','<p>A support assistant may need both document retrieval and a help-desk integration. Start with the business outcome and the system that owns the record. During discovery we can separate the smallest useful pilot from the work needed for production.</p>'+contactButton('../','Scope an engineering project'))}`));

for (const service of services) {
  const path = servicePath(service);
  const study = projects.find(p=>p.slug===service.study);
  if (!study) throw Error('Missing case study for '+path);
  const guide = articles.find(a=>a.service===service.slug);
  const details = [
    ['The business problem',paragraphs([service.problem])],
    ['Proposed solution',paragraphs([service.solution,service.value])],
    ['Practical applications',service.uses.map(([t,d])=>`<h3>${esc(t)}</h3><p>${esc(d)}</p>`).join('')],
    ['Integration process',`<ol>${listItems(service.steps)}</ol>`],
    ['Limitations and operating costs',paragraphs([service.limits])+(service.reference?related(service.reference[1],service.reference[0]):'')],
    ['Related project brief',`${status(study)}${paragraphs([service.note])}${related('../../'+caseUrl(study),study.title)}<div class="project-links">${demoLinks(study)}</div>`],
    ['Common questions',faqList(service.faqs)]
  ];
  const content = heading('Engineering services',service.name,service.intro,contactButton('../../','Discuss this service'))+
    `<div class="wrap case-layout"><nav aria-label="On this page"><strong>On this page</strong>${details.map(([t],i)=>`<a href="#topic-${i+1}">${esc(t)}</a>`).join('')}</nav><article class="reading">${details.map(([t,d],i)=>`<section id="topic-${i+1}"><h2>${esc(t)}</h2>${d}</section>`).join('')}
${guide?readingSection('Further reading',related('../../'+insightPath(guide),guide.title)):''}
    <h2>Scope a first pilot</h2><p>Bring a sample task, the tools involved, and the decision a person needs to approve.</p>${contactButton('../../','Request a discovery conversation')}</article></div>`;
  publish(path,service.name+' Services | '+business.name,service.intro,content,[['Services','services/'],[service.name,path]],{schema:{'@type':'Service','@id':base+path+'#service',url:base+path,name:service.name,serviceType:service.name,description:service.intro,provider:{'@id':orgId}}});
}
listing('solutions/','Solutions','AI solutions by business workflow',
  'Explore three demonstration projects by the work they are designed to support. Each brief describes the proposed behavior and current development status.',
  sectionWrap(`<h2>Workflows in development</h2><div class="cards directory">${projects.map((p,i)=>projectCard(p,i,'../')).join('')}</div>
  ${readingSection('Which workflow resembles yours?', '<p>Start with support if the main obstacle is answering from approved information. Choose qualification if the next owner depends on what an inquiry contains. Document processing fits when the output must be a validated record.</p>'+contactButton('../','Discuss a similar workflow'))}`));
listing('case-studies/','Case studies','AI project case studies and design briefs',
  'Review the requirements, evaluation criteria, and open questions behind our synthetic-data demonstration projects.',
  sectionWrap(`<h2>What each study examines</h2><div class="study-list">${projects.map(p=>`<a href="${p.slug}.html"><span class="iconbox">${icon(p.icon)}</span><span><small>${esc(p.category)} · ${esc(p.status)}</small><strong>${esc(p.title)}</strong><span>${esc(p.evaluation)}</span></span></a>`).join('')}</div>
  ${readingSection('Reading the evidence','<p>Each brief identifies what the proposed workflow should do, how a reviewer would test it, and what still needs validation. Results will be added when an implementation has been evaluated. These studies use planned synthetic examples.</p>'+contactButton('../','Discuss evaluation criteria'))}`));

listing('insights/','Insights','Practical guides to business automation',
  'Engineering notes for operators choosing what to automate, what to measure, and when a person should take over.',
  sectionWrap(`<h2>Field guides</h2><div class="guide-list">${articles.map(a=>`<article><p class="guide-topic">${esc(a.topic)}</p><h3>${related(a.slug+'/',a.title)}</h3><p>${esc(a.description)}</p></article>`).join('')}</div>${contactButton('../','Discuss a workflow from these guides')}`));
for (const a of articles) {
  const path=insightPath(a);
  const s=services.find(service=>service.slug===a.service);
  const date=new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(a.date+'T00:00:00Z'));
  const body=heading(a.topic,a.title,a.description)+`<article class="wrap prose reading"><p class="byline">${name} · <time datetime="${a.date}">${date}</time></p><p class="lead">${esc(a.intro)}</p>${a.sections.map(([t,ps])=>readingSection(t,paragraphs(ps))).join('')}
    ${readingSection('Apply this to your workflow',related('../../'+servicePath(s),s.name)+'<p>'+contactButton('../../','Discuss a pilot')+'</p>')}</article>`;
  publish(path,a.title+' | '+business.name,a.description,body,[['Insights','insights/'],[a.title,path]],{type:'article',schema:{'@type':'Article','@id':base+path+'#article',headline:a.title,description:a.description,mainEntityOfPage:base+path,datePublished:a.date,inLanguage:'en',author:{'@id':orgId},publisher:{'@id':orgId},image:base+'assets/social.png'}});
}
listing('about/','About','A founder-led AI engineering studio',
  business.name+' works directly with business owners and operators to turn a specific operational problem into a testable solution.',
  sectionWrap(`<div class="split"><div><h2>Start with the people doing the work</h2></div><div class="reading"><p>Our initial focus is customer support and business workflow automation. A useful first meeting includes someone who handles exceptions day to day. Their examples help define what an automated system can decide and when it should stop.</p>
  ${readingSection('How we scope engineering work','<p>We map the current process, record the systems involved, and agree on observable acceptance criteria. A small proof of concept gives the business a way to review those decisions before authorizing integration and deployment.</p>'+related('../#process','See the five-stage delivery process'))}
  ${readingSection('What you can inspect today','<p>The portfolio contains proposed implementations, workflows, limitations, and evaluation plans using synthetic data. Each project identifies its development status.</p>'+related('../case-studies/','Review the project design briefs'))}${contactButton('../','Discuss your operational priorities')}</div></div>`));

listing('contact/','Contact','Discuss your business workflow',
  'Tell us which task is slowing your team down, which tools it touches, and what a successful first pilot would need to demonstrate.',
  sectionWrap(`<div class="split"><div><h2>Start a conversation</h2><div class="contact-options">${contacts.map(([url,label])=>button(url,label==='LinkedIn'?'Discuss your project on LinkedIn':label)).join('')}</div></div><div class="reading">
  ${readingSection('What to include','<ul><li>The team that owns the task and what starts the workflow.</li><li>The source system, destination, and any approval that must stay with a person.</li><li>A redacted example of a good result and an exception you want to catch.</li></ul>')}
  ${readingSection('What discovery will cover','<p>We can use those details to discuss constraints, available integration points, and a bounded proof of concept. Leave customer records and credentials out of your first message.</p>'+worksheetDownload('../'))}</div></div>`));

const sitePath = new URL(base).pathname;
writeFileSync('404.html', shell({path:'404.html',title:'Page not found | '+business.name,description:'Find the portfolio, engineering services, and contact details.',error:true},
  heading('404','Page not found','This address does not lead to a portfolio page.')+sectionWrap(related(sitePath,'Return to the homepage')+' · '+related(sitePath+'services/','Browse engineering services')+' · '+related(sitePath+'contact/','Contact the studio'))));
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...routes].map(p=>'  <url><loc>'+esc(base+p)+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'sitemap.xml\n');
