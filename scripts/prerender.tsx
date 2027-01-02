import React from 'react'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {renderToString} from 'react-dom/server'
import {StaticRouter} from 'react-router-dom'
import App from '../src/App'
import {projects} from '../src/data'
const site=(process.env.SITE_URL||'https://nexvion-website.tharunaathithya16.workers.dev').replace(/\/$/,'')
const pages:[string,string][]=[['/','We build what comes next'],['/about','About us'],['/projects','Projects'],['/research','Research & innovation'],['/products','Products'],['/contact','Contact'],...projects.map(p=>['/projects/'+p.slug,p.name] as [string,string]),['/404','Page not found']]
const base=readFileSync('dist/index.html','utf8')
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')
for(const [path,name] of pages){
 const body=renderToString(<StaticRouter location={path}><App/></StaticRouter>)
 const title=esc(`${name} | nexvion.labs`)
 const desc=body.match(/<p class="lead[^"]*">(.*?)<\/p>/)?.[1]||'nexvion.labs: software, AI, robotics and automation.'
 let head=''
 if(path==='/404')head='<meta name="robots" content="noindex">'
 else if(site){const url=site+path;head=`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${site}/logo-full.jpg"><meta name="twitter:card" content="summary_large_image">`
  if(path==='/')head+=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'nexvion.labs',url:site,logo:site+'/logo-full.jpg',slogan:'INNOVATE • BUILD • BEYOND'})}</script>`}
 const html=base.replace(/<title>.*?<\/title>/,`<title>${title}</title>`).replace(/(name="description" content=")[^"]*/,`$1${desc}`).replace(/(property="og:title" content=")[^"]*/,`$1${title}`).replace(/(property="og:description" content=")[^"]*/,`$1${desc}`).replace('</head>',head+'</head>').replace('<div id="root"></div>',`<div id="root">${body}</div>`)
 const file=path==='/'?'dist/index.html':path==='/404'?'dist/404.html':`dist${path}.html`
 mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true});writeFileSync(file,html)}
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n${site?`Sitemap: ${site}/sitemap.xml\n`:''}`)
if(site)writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>p[0]!=='/404').map(p=>`<url><loc>${site}${p[0]}</loc></url>`).join('')}</urlset>`)
else console.warn('SITE_URL not set: canonical tags and sitemap.xml skipped')
