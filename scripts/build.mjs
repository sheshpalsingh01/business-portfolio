import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { services, processSteps, faqs } from '../data/content.mjs';
import { icon } from './icons.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const business = read('data/business.json');
const projects = read('data/projects.json');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const web = value => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
};
const base = web(business.siteUrl).replace(/\/?$/, '/');
if (base === '/') throw Error('Configure siteUrl as the absolute HTTPS URL for publication.');
const name = esc(business.name);
const nav = [['Home','home'], ['Services','services'], ['Solutions','solutions'], ['Case Studies','case-studies'], ['Process','process'], ['About','about'], ['Contact','contact']];
const brand = root => `<a class="brand" href="${root}#home"><img src="${root}assets/mark.svg" alt="" width="34" height="34">${name}</a>`;
const navLinks = root => nav.map(([label,id]) => `<a href="${root}#${id}"${id==='contact'?' class="nav-contact"':''}>${label}</a>`).join('');
const kicker = label => `<p class="kicker"><span aria-hidden="true"></span>${label}</p>`;
const contacts = [];
if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(business.email)) contacts.push([`mailto:${business.email}`, business.email]);
for (const [prop,label] of [['bookingUrl','Book a discovery call'],['linkedInUrl','LinkedIn']]) if (web(business[prop])) contacts.push([web(business[prop]),label]);
const links = pairs => pairs.map(([url,label]) => `<a href="${esc(url)}">${esc(label)}</a>`).join('');
const footer = root => `<footer><div class="wrap"><div class="foot-top">${brand(root)}<nav aria-label="Footer">${navLinks(root)}</nav></div><div class="foot-bottom"><span>© ${new Date().getUTCFullYear()} ${name}</span><div>${links([...contacts,...(web(business.githubUrl)?[[web(business.githubUrl),'GitHub']]:[])])}</div></div></div></footer>`;
function shell(title,description,pathname,body) {
  const root = pathname ? '../' : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#0a1425"><link rel="canonical" href="${esc(base+pathname)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${name}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(base+pathname)}"><meta property="og:image" content="${esc(base)}assets/social.png"><meta property="og:image:alt" content="Exploded view of an AI automation system"><link rel="icon" type="image/svg+xml" href="${root}assets/mark.svg"><link rel="stylesheet" href="${root}assets/site.css"><script defer src="${root}assets/site.js"></script></head>
<body><a class="skip" href="#main">Skip to content</a><header id="home"><div class="wrap header-inner">${brand(root)}<button class="menu-button" hidden aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}${icon('close')}</button><nav id="main-nav" aria-label="Main">${navLinks(root)}</nav></div></header><main id="main">${body}</main>${footer(root)}</body></html>`;
}
function serviceCard(s) {
  return `<details class="service"><summary><span class="iconbox">${icon(s.icon)}</span><span class="expander" aria-hidden="true">${icon('plus')}</span><h3>${esc(s.name)}</h3><span class="card-copy">${esc(s.intro)}</span></summary><div class="service-detail"><h4>Business problem</h4><p>${esc(s.problem)}</p><h4>Potential value</h4><p>${esc(s.value)}</p></div></details>`;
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
function projectCard(p,i) {
  return `<article class="project">${miniDiagram(i % diagramIcons.length)}<div class="project-inner">${status(p)}<h3>${esc(p.title)}</h3><p>${esc(p.solution)}</p><div class="project-links"><a href="${caseUrl(p)}">View case study</a>${demoLinks(p)}</div></div></article>`;
}
const inquiry = `<section class="inquiry" id="contact"><div class="wrap contact-grid"><div>${kicker('Contact')}<h2>Discuss your business problem.</h2><p>Start with one repetitive task, the tools involved, and what a better outcome would look like.</p></div><div class="contact-actions">${contacts.length ? contacts.map(([url,label],i) => `<a class="${i===0?'button primary':'contact-link'}" href="${esc(url)}">${i===0?icon('chat'):''}${label==='LinkedIn'?'Discuss your project on LinkedIn':esc(label)}</a>`).join('') : '<a class="button primary" href="assets/discovery-brief.txt" download>'+icon('download')+'Download discovery brief</a><small>A short worksheet to prepare your inquiry.</small>'}</div></div></section>`;
const home = `
<section class="hero"><div class="wrap hero-inner"><div class="hero-copy">${kicker('AI engineering & automation')}<h1>AI Engineering <span>That Solves Real</span> <em>Business Problems.</em></h1><p class="intro">We build intelligent AI agents, knowledge assistants, and automated workflows that help businesses simplify operations and reduce repetitive work.</p><div class="hero-actions"><a class="button primary" href="#contact">${icon('chat')}Discuss Your Business Problem</a><a class="button secondary" href="#solutions">${icon('play')}Explore Working Solutions</a></div></div><figure class="hero-art"><img src="assets/architecture.svg" width="610" height="415" alt="Exploded engineering diagram showing agent logic above a workflow layer and a data layer."><figcaption><i aria-hidden="true"></i> SYSTEM ARCHITECTURE <b>/</b> EXPLODED VIEW</figcaption></figure></div></section>
<section class="section services" id="services"><div class="wrap">${kicker('Our expertise')}<div class="section-heading"><h2>Engineering services</h2><p>Practical AI systems for the work that slows your business down.</p></div><div class="cards services-grid">${services.map(serviceCard).join('')}</div></div></section>
<section class="section problems"><div class="wrap split"><div>${kicker('Business problems')}<h2>Where work<br>gets stuck</h2></div><ul class="problem-list">${['Repetitive support requests','Scattered business knowledge','Manual data entry','Inefficient internal workflows','Slow customer responses','Disconnected business tools'].map(t=>`<li>${t}</li>`).join('')}</ul></div></section>
<section class="section solutions" id="solutions"><div class="wrap">${kicker('Project portfolio')}<div class="section-heading"><h2>Working solutions</h2><p>Explore the design and development status of our demonstration projects.</p></div><div class="cards">${projects.map(projectCard).join('')}</div></div></section>
<section class="section studies" id="case-studies"><div class="wrap split"><div>${kicker('Case studies')}<h2>Inside the work</h2><p>Design notes for planned demonstrations using synthetic data. Each study includes the workflow, limitations, and evaluation plan.</p></div><div class="study-list">${projects.map(p=>`<a href="${caseUrl(p)}"><span class="iconbox">${icon(p.icon)}</span><span><small>${esc(p.category)}</small><strong>${esc(p.title)}</strong></span></a>`).join('')}</div></div></section>
<section class="section" id="process"><div class="wrap">${kicker('Our process')}<div class="section-heading"><h2>How we work</h2><p>One clearly defined workflow, from discovery to ongoing improvement.</p></div><ol class="steps">${processSteps.map(([t,d],i)=>`<li><span class="step-index">0${i+1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="section about" id="about"><div class="wrap split"><div>${kicker('About the studio')}<h2>Founder-led<br>AI engineering</h2></div><div><p class="about-lead">${name} works directly with business owners and operators to turn a specific operational problem into a testable solution.</p><p>Our initial focus is customer support and business workflow automation. We start with the tools your team already uses and design around the people responsible for the work.</p></div></div></section>
<section class="section" id="faq"><div class="wrap split"><div>${kicker('FAQ')}<h2>Common questions</h2></div><div class="faq-list">${faqs.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>${inquiry}`;
writeFileSync('index.html',shell(business.name+' | AI Engineering & Automation',business.description,'',home));
mkdirSync('case-studies',{recursive:true});
for (const p of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) throw Error('Invalid project slug');
  const list = (items,tag) => `<${tag}>${items.map(t=>'<li>'+esc(t)+'</li>').join('')}</${tag}>`;
  const sections = [['Business challenge',esc(p.problem)],['Requirements',esc(p.requirements)],['Proposed solution',esc(p.solution)+list(p.features,'ul')],['Workflow',list(p.workflow,'ol')],['Implementation',esc(p.implementation)],['Demonstration',esc(p.demonstration)],['Evaluation results',esc(p.evaluation)],['Limitations',esc(p.limitations)],['Potential next steps',esc(p.next)]];
  const article = `<section class="case-hero"><div class="wrap"><a class="back" href="../#case-studies">All case studies</a>${kicker(esc(p.category))}<h1>${esc(p.title)}</h1><div class="case-meta">${status(p)}<span>Synthetic-data demonstration project</span></div></div></section><div class="wrap case-layout"><nav aria-label="Case study sections"><strong>In this study</strong>${sections.map(([t],i)=>`<a href="#section-${i+1}">${t}</a>`).join('')}</nav><article>${sections.map(([t,d],i)=>`<section id="section-${i+1}"><h2>${t}</h2><div>${d}</div>${t==='Demonstration'?'<div class="project-links">'+demoLinks(p)+'</div>':''}</section>`).join('')}<a class="button primary" href="../#contact">Discuss a similar workflow</a></article></div>`;
  writeFileSync(caseUrl(p),shell(p.title+' | '+business.name,p.solution,caseUrl(p),article));
}
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...projects.map(caseUrl)].map(p=>'  <url><loc>'+esc(base+p)+'</loc></url>').join('\n')+'\n</urlset>\n');
writeFileSync('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'sitemap.xml\n');
