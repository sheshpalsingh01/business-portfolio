import { icon } from './icons.mjs';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
export function web(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}
export const kicker = label => `<p class="kicker"><span aria-hidden="true"></span>${esc(label)}</p>`;
export const links = pairs => pairs.map(([url,label]) => `<a href="${esc(url)}">${esc(label)}</a>`).join('');
export const button = (url,label) => `<a class="button primary" href="${esc(url)}">${icon('chat')}${esc(label)}</a>`;
const nav = [['Home',''],['Services','services/'],['Solutions','solutions/'],['Case Studies','case-studies/'],['Process','#process'],['Insights','insights/'],['About','about/'],['Contact','contact/']];

export function siteLayout(business) {
  const origin = web(business.siteUrl);
  if (!origin || /[?#]/.test(origin)) throw Error('siteUrl must be an absolute HTTPS site directory');
  const base = origin.replace(/\/?$/, '/');
  const name = esc(business.name);
  const orgId = base+'#organization';
  const contacts = [];
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(business.email)) contacts.push([`mailto:${business.email}`,business.email]);
  for (const [prop,label] of [['bookingUrl','Book a discovery call'],['linkedInUrl','LinkedIn']]) {
    if (web(business[prop])) contacts.push([web(business[prop]),label]);
  }
  const organization = {'@type':'Organization','@id':orgId,name:business.name,url:base,logo:base+'assets/mark.svg'};
  const brand = root => `<a class="brand" href="${root}"><img src="${root}assets/mark.svg" alt="" width="34" height="34">${name}</a>`;
  function navigation(root,path) {
    return nav.map(([label,dest]) => {
      const active = path===dest ? ' aria-current="page"' : dest && path.startsWith(dest) ? ' aria-current="location"' : '';
      return `<a href="${root}${dest}"${dest==='contact/'?' class="nav-contact"':''}${active}>${label}</a>`;
    }).join('');
  }
  function shell({title,description,path,trail=[],schema,type='website',error=false}, body) {
    // The error document is served at arbitrary URL depths on GitHub Pages.
    const root = error ? esc(new URL(base).pathname) : '../'.repeat(path.split('/').length-1) || './';
    const canonical = base+path;
    const crumbs = [['Home',''], ...trail];
    const graph = [organization];
    if (!path) graph.push({'@type':'WebSite','@id':base+'#website',url:base,name:business.name,inLanguage:'en',publisher:{'@id':orgId}});
    if (trail.length) graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([label,route],i)=>({'@type':'ListItem',position:i+1,name:label,item:base+route}))});
    if (schema) graph.push(schema);
    const breadcrumbs = trail.length ? `<nav class="breadcrumbs wrap" aria-label="Breadcrumb"><ol>${crumbs.map(([label,route],i)=>i===crumbs.length-1?`<li aria-current="page">${esc(label)}</li>`:`<li><a href="${root}${route}">${esc(label)}</a></li>`).join('')}</ol></nav>` : '';
    const metadata = error ? '<meta name="robots" content="noindex">' : `
    <link rel="canonical" href="${esc(canonical)}">
    <meta property="og:type" content="${type}">
    <meta property="og:site_name" content="${name}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${esc(canonical)}">
    <meta property="og:image" content="${esc(base)}assets/social.png">
    <meta property="og:image:alt" content="Exploded view of an AI automation system">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${esc(base)}assets/social.png">
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>`;
    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="theme-color" content="#0a1425">
${metadata}
${!path && business.googleSiteVerification?`<meta name="google-site-verification" content="${esc(business.googleSiteVerification)}">`:''}
    <link rel="icon" type="image/svg+xml" href="${root}assets/mark.svg">
    <link rel="stylesheet" href="${root}assets/site.css">
    <script defer src="${root}assets/site.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header id="home"><div class="wrap header-inner">${brand(root)}<button class="menu-button" hidden aria-controls="main-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}${icon('close')}</button><nav id="main-nav" aria-label="Main">${navigation(root,path)}</nav></div></header>
<main id="main">${breadcrumbs}${body}</main>
<footer><div class="wrap"><div class="foot-top">${brand(root)}<nav aria-label="Footer">${navigation(root,path)}</nav></div><div class="foot-bottom"><span>© ${new Date().getUTCFullYear()} ${name}</span><div>${links([...contacts,...(web(business.githubUrl)?[[web(business.githubUrl),'GitHub']]:[])])}</div></div></div></footer>
</body></html>\n`;
  }
  return {base,orgId,name,contacts,shell};
}
