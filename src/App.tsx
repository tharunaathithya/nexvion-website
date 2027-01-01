import {useEffect,useState,type ReactNode,type FormEvent} from 'react'
import {Link,NavLink,Route,Routes,useLocation,useParams} from 'react-router-dom'
import {AnimatePresence,MotionConfig,motion} from 'framer-motion'
import {Menu,X} from 'lucide-react'
import {projects,areas,type Project} from './data'

const nav=[['/','Home'],['/about','About'],['/projects','Projects'],['/research','Research'],['/products','Products'],['/contact','Contact']]
const Logo=()=><span className="flex items-center gap-2 text-xl font-extrabold text-slate-500"><img src="/logo-mark.jpg" alt="" width="240" height="127" className="h-11 w-auto rounded-md"/><span>nexvion<span className="text-blue">.labs</span></span></span>

function Page({title,lead,children}:{title:string,lead:string,children?:ReactNode}){
 useEffect(()=>{document.title=`${title} | nexvion.labs`;document.querySelector('meta[name=description]')?.setAttribute('content',lead)},[title,lead])
 return <div className="wrap"><h1 className="text-4xl md:text-5xl mb-4">{title}</h1><p className="lead mb-10">{lead}</p>{children}</div>}
const Card=({p}:{p:Project})=><Link className="card" to={`/projects/${p.slug}`}><h3 className="text-xl">{p.name}</h3><p className="text-blue font-semibold text-sm my-2">{p.status}</p><p>{p.summary}</p></Link>
const Tiles=({items}:{items:[string,string][]})=><div className="grid3">{items.map(([h,t])=><div className="card" key={h}><h3 className="text-lg mb-2">{h}</h3><p>{t}</p></div>)}</div>
const Cta=()=><section className="card mt-16 text-center"><h2>Have an idea worth building?</h2><p className="mb-5">Talk to us about business or collaboration.</p><Link className="btn" to="/contact">Contact nexvion.labs</Link></section>

function Home(){
 useEffect(()=>{document.title='nexvion.labs | We build what comes next'},[])
 return <div className="wrap">
 <section className="grid md:grid-cols-2 gap-8 items-center">
  <div><h1 className="text-5xl md:text-6xl mb-6">We Build What Comes Next.</h1><p className="lead mb-8">From intelligent software to emerging technologies, we turn ambitious ideas into meaningful digital experiences.</p>
  <div className="flex flex-wrap gap-3"><Link className="btn" to="/projects">Explore Our Projects</Link><Link className="btn alt" to="/about">Discover nexvion.labs</Link></div></div>
  <svg viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="#b7c1cf" className="w-full max-w-md mx-auto">
   {[70,120,175].map(r=><circle key={r} cx="200" cy="200" r={r}/>)}<path d="M200 10V390M10 200H390" strokeDasharray="2 7"/>
   <g className="orbit"><ellipse cx="200" cy="200" rx="175" ry="65" stroke="#0a63ff" strokeWidth="2"/><circle cx="375" cy="200" r="8" fill="#0a63ff"/></g>
   <path d="M200 150l43 25v50l-43 25-43-25v-50zM157 175l43 25 43-25M200 200v50" stroke="#0d1b33" strokeWidth="2"/></svg>
 </section>
 <section className="mt-20"><h2>An independent engineering studio</h2><p className="lead">nexvion.labs works across software, artificial intelligence, robotics and automation, taking ideas from experiment towards practical tools.</p></section>
 <section className="mt-16"><h2>Featured projects</h2><div className="grid3">{projects.slice(0,3).map(p=><Card key={p.slug} p={p}/>)}</div></section>
 <section className="mt-16"><h2>What we work on</h2><div className="flex flex-wrap gap-2">{areas.map(([a])=><Link key={a} className="btn alt" to="/research">{a}</Link>)}</div></section>
 <section className="mt-16"><h2>How we think</h2><Tiles items={[['Innovate','Start with a real question.'],['Build','Turn the answer into working engineering.'],['Beyond','Test it, learn and push further.']]}/></section>
 <section className="mt-16"><h2>In focus: MECHATRON</h2><p className="lead mb-5">20 AI agents, one intelligent system. Currently in development.</p><Link className="btn" to="/projects/mechatron">Read about MECHATRON</Link></section>
 <Cta/></div>}

const About=()=><Page title="About us" lead="An independent technology and engineering company focused on software, AI, robotics, automation and emerging technologies.">
 <h2>Our story</h2><p className="lead mb-10">nexvion.labs exists to turn curiosity into things that work. Our projects range from developer tools to engineering experiments.</p>
 <Tiles items={[['Mission','To transform creative ideas into practical technological solutions through engineering, experimentation and innovation.'],['Vision','To explore emerging technologies and develop meaningful solutions that contribute to a smarter and more connected future.']]}/>
 <h2 className="mt-14">Core values</h2><Tiles items={[['Honesty','We say what is finished and what is not.'],['Curiosity','We experiment to learn.'],['Craft','Details decide whether something is useful.']]}/>
 <h2 className="mt-14">Engineering approach</h2><ol className="lead list-decimal pl-5"><li>Define the problem.</li><li>Prototype the riskiest part.</li><li>Test, then build in small steps.</li></ol></Page>

function Projects(){const [f,setF]=useState('All')
 return <Page title="Projects" lead="Each project shows its real development status."><div className="flex flex-wrap gap-2 mb-6">{['All',...new Set(projects.map(p=>p.category))].map(c=><button key={c} aria-pressed={f===c} onClick={()=>setF(c)} className={f===c?'btn':'btn alt'}>{c}</button>)}</div>
 <div className="grid3">{projects.filter(p=>f==='All'||p.category===f).map(p=><Card key={p.slug} p={p}/>)}</div></Page>}

function Detail(){const {slug}=useParams();const p=projects.find(x=>x.slug===slug);if(!p)return <NotFound/>
 return <Page title={p.name} lead={p.summary}><p className="mb-8 font-semibold text-blue">Status: {p.status}</p><h2>Objective</h2><p className="lead mb-8">{p.objective}</p><h2>Features and capabilities</h2><ul className="lead list-disc pl-5 mb-8">{p.features.map(x=><li key={x}>{x}</li>)}</ul>
 <h2>Technologies</h2><p className="lead mb-8">{p.tech.join(', ')||'Details to be published.'}</p><h2>Images and video</h2><p className="lead mb-8">Media will be added when available.</p><Link className="btn alt" to="/projects">All projects</Link></Page>}

const Research=()=><Page title="Research & innovation" lead="Areas we are interested in and exploring. Interest in a field does not mean a finished product in it."><Tiles items={areas}/><h2 className="mt-14">Experiments</h2><div className="grid3">{projects.filter(p=>!p.product).map(p=><Card key={p.slug} p={p}/>)}</div></Page>

const Products=()=><Page title="Products" lead="Software we are developing. None is offered for download yet.">{projects.filter(p=>p.product).map(p=><section key={p.slug} className="card mb-4"><h2>{p.name}</h2><p className="text-blue font-semibold">{p.status}</p><p className="my-3">{p.summary}</p><ul className="list-disc pl-5 mb-4">{p.features.map(x=><li key={x}>{x}</li>)}</ul><Link className="btn alt" to={`/projects/${p.slug}`}>About {p.name}</Link></section>)}<p className="lead mt-8">Future products will be listed here once announced.</p></Page>

function Contact(){const [msg,setMsg]=useState('')
 async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=e.currentTarget;setMsg('Sending…')
  try{const r=await fetch('/api/contact',{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw 0;form.reset();setMsg('Message sent.')}catch{setMsg('Message not sent. Please try again.')}}
 const box="block w-full mt-1 mb-4 border border-silver rounded-lg p-3"
 return <Page title="Contact" lead="Business enquiries and collaboration enquiries are both welcome."><form onSubmit={send} className="max-w-xl">
 <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"/><label>Name<input name="name" maxLength={100} required className={box}/></label><label>Email<input name="email" type="email" required className={box}/></label>
 <label>Enquiry type<select name="type" className={box}><option>Business</option><option>Collaboration</option></select></label>
 <label>Subject<input name="subject" maxLength={150} required className={box}/></label><label>Message<textarea name="message" maxLength={5000} required rows={5} className={box}/></label>
 <button className="btn">Send message</button><p role="status" className="mt-3">{msg}</p><p className="text-sm mt-3">We use these details only to answer your enquiry. They are delivered to us by email through Resend.</p></form></Page>}

const NotFound=()=><Page title="Page not found" lead="This address does not match any page."><Link className="btn" to="/">Go to home</Link></Page>

export default function App(){const {pathname}=useLocation();const [open,setOpen]=useState(false)
 useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[pathname])
 const links=nav.map(([to,t])=><NavLink key={to} to={to} className={({isActive})=>`py-2 font-semibold ${isActive?'text-blue':''}`}>{t}</NavLink>)
 return <MotionConfig reducedMotion="user">
 <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
 <header className="sticky top-0 z-10 bg-white/85 backdrop-blur border-b border-silver"><div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between"><Link to="/"><Logo/></Link>
 <nav className="hidden md:flex gap-6">{links}</nav><button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 {open&&<nav className="md:hidden flex flex-col px-5 pb-3">{links}</nav>}</header>
 <AnimatePresence mode="wait" initial={false}><motion.main id="main" key={pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.18}}>
 <Routes location={pathname}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<Detail/>}/><Route path="/research" element={<Research/>}/><Route path="/products" element={<Products/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence>
 <footer className="border-t border-silver bg-mist"><div className="max-w-6xl mx-auto px-5 py-10"><img src="/logo-full.jpg" alt="nexvion.labs logo" width="1200" height="675" loading="lazy" className="w-full max-w-sm h-auto rounded-xl mb-4"/><p className="my-2 font-semibold">INNOVATE • BUILD • BEYOND</p><nav className="flex flex-wrap gap-4">{links}</nav></div></footer></MotionConfig>}
