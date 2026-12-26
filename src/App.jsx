import About from './About.jsx'
import {useEffect,useState,useLayoutEffect} from 'react'
import {projects,courses} from './content.jsx'
import {email,profiles,education,archive,projectOrder,background,labNotes} from './profile.js'
import Motion from './Motion.jsx'
import Blueprint from './Blueprint.jsx'
import {Introduction,Explore,Skills,Environment,Courses,CoursePage,Education} from './Sections.jsx'

function Symbols(){return <svg className="symbols" xmlns="http://www.w3.org/2000/svg">
<symbol id="arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
<symbol id="git" viewBox="0 0 24 24"><path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.57.1.78-.25.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.15c0 .3.21.66.79.55A11.5 11.5 0 0 0 12 .7"/></symbol></svg> }
const navLinks={projects:'Projects',intro:'About & interests',experiments:'Experiments',background:'Background'}
function Header({section}){
 const [active,setActive]=useState(section)
 useEffect(()=>{
   if(section){setActive(section);return}
   const anchors=Object.keys(navLinks).map(id=>document.getElementById(id))
   function update(){
     const visible=anchors.filter(el=>el && el.getBoundingClientRect().top<=innerHeight*.32)
     setActive(visible.at(-1)?.id || '')
   }
   update()
   window.addEventListener('scroll',update,{passive:true})
   window.addEventListener('resize',update)
   return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[section])
 const [open,setOpen]=useState(false)
 useEffect(()=>{
   function close(e){
     if(e.key==='Escape' && open){setOpen(false);document.getElementById('toggle').focus()}
     if(e.type==='click' && !e.target.closest('#toggle')) setOpen(false)
   }
   document.addEventListener("click",close)
   document.addEventListener("keydown",close)
   return ()=>{document.removeEventListener("click",close);document.removeEventListener("keydown",close)}
 },[open])
 return <header onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}><div className="wrap bar">
<a className="brand" href="#top"><img src="assets/mark.svg" alt=""/>Ayush CN</a>
<button id="toggle" aria-controls="menu" aria-expanded={open} onClick={()=>setOpen(!open)} aria-label="Toggle menu"></button>
<nav id="menu" aria-label="Main" className={open ? "open" : ""}>
  {Object.entries(navLinks).map(([id,label])=><a key={id} aria-current={active===id?'location':undefined} href={'#'+id}>{label}</a>)}
</nav>
<a className="contact" href="#contact">Get in touch <svg><use href="#arrow"/></svg></a>
</div></header>
}

function Hero(){
  return <section className="hero wrap">
    <div className="hello">
      <span className="location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.6"/></svg>{education.location}</span>
      <h1>Hi, I’m Ayush.</h1>
      <p className="lead">I build software, explore Linux, and dig into how systems work.</p>
      <p>I’m a Computer Science and Engineering student specializing in Data Science. I work on backend tools, cloud infrastructure and applied AI.</p>
      <div className="actions">
        <a href="#projects">View projects <svg className="down"><use href="#arrow"/></svg></a>
        <a href={profiles.GitHub}><svg><use href="#git"/></svg>GitHub</a>
      </div>
    </div>
    <a className="workstation" href="#environment" aria-label="Explore my Fedora and KDE Plasma setup">
      <img src="assets/workstation.svg" alt="" fetchPriority="high"/>
      <i/><i/><i/><i/>
      <span>Fedora Linux · KDE Plasma <svg><use href="#arrow"/></svg></span>
    </a>
  </section>
}

function Page({route}){
  const active=Object.hasOwn(background,route)?route:'education'
  return <main>
    <Hero/>
    <section id="projects" className="wrap builder" aria-labelledby="projects-heading">
      <div className="sectionTitle"><h2 id="projects-heading">Selected projects</h2>
        <a className="read" href={profiles.GitHub+'?tab=repositories'}>All repositories ↗</a>
      </div>
      <Gallery/>
    </section>
    <section id="intro" className="explorer">
      <div className="wrap">
        <Introduction/><Explore/><Environment/>
      </div>
    </section>
    <Experiments/>
    <section id="background" className="wrap background">
      <h2>Background</h2>
      <div role="navigation" aria-label="Background sections" className="switcher">
        {Object.entries(background).map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'page':undefined}>{label}</a>)}
      </div>
      <div hidden={active!=='education'}><Education/></div>
      <div hidden={active!=='skills'}><Skills/></div>
      <div hidden={active!=='learning'}><Courses/></div>
    </section>
  </main>
}

function Experiments(){
  const [note,setNote]=useState(0)
  return <section className="wrap experiments" id="experiments">
    <h2>Experiments</h2>
    <Applied/>
    <div className="simulation">
      <figure>
        <img loading="lazy" src="assets/railway.webp" alt="Monochrome illustration of an Indian electric locomotive"/>
        <figcaption>Concept illustration · Indian Railway Simulator</figcaption>
      </figure>
      <div>
        <div className="switcher" role="group" aria-label="Simulation progress">
          {['Implemented','Planned'].map((label,i)=><button key={label} aria-pressed={note===i} onClick={()=>setNote(i)}>{label}</button>)}
        </div>
        <div aria-live="polite" key={note} className="entry"><h3>{labNotes[note][0]}</h3><p>{labNotes[note][1]}</p></div>
        <a className="read" href="#railway">Indian Railway Simulator →</a>
      </div>
    </div>
    <details className="archive"><summary>Interactive 3D sketch</summary><div className="knotLab">
      <div className="sculpture"><Motion/></div>
      <div><small className="kicker">A browser experiment</small>
        <h3>One line, many times over.</h3>
        <p>This knot starts with a single curve in three dimensions. I trace it at slightly different offsets, then project each line onto a flat canvas. Where the lines overlap, the surface looks almost solid.</p>
        <p>Move your pointer over the knot to change the viewing angle.</p>
      </div>
    </div>
    </details>
    <details className="archive">
      <summary>More experiments &amp; coursework</summary>
      <p>My AI Dungeon experiments explore how a language model can keep track of context as players make choices in an interactive story.</p>
      <div className="archiveLinks">{archive.map(([title,repo])=>repo?
        <a key={title} href={profiles.GitHub+'/'+repo}>{title} ↗</a>:<span key={title}>{title}</span>)}</div>
    </details>
  </section>
}

function Footer(){
  return <footer id="contact">
    <span className="badge">Get in touch</span><h2>Let’s connect</h2>
    <a className="email" href={'mailto:'+email}>{email} ↗</a>
    <div className="actions"><a href={profiles.LinkedIn}>LinkedIn ↗</a>
      <a href={profiles.GitHub}><svg><use href="#git"/></svg> GitHub</a></div>
    <a href="#top">Back to top ↑</a>
  </footer>
}

function ProjectText({id}){
  const project=projects[id]
  return <div className="projectText">
    <small className="kicker">{project.area} · {project.status}</small>
    <h3><a href={'#'+id}>{project.name} <svg><use href="#arrow"/></svg></a></h3>
    <p>{id==='sandbox'?project.intro:project.summary}</p>
    {project.role && <p className="role">{project.role}</p>}
    <div className="tech">{project.stack.split(', ').slice(0,id==='sandbox'?6:4).join(' · ')}</div>
    <div className="projectLinks">
      <a className="read" aria-label={'Read case study for '+project.name} href={'#'+id}>Read case study →</a>
      <Source project={project}/>
    </div>
  </div>
}

function Gallery(){
  const [tool,setTool]=useState('yaml')
  return <>
    <article className="flagship">
      <ProjectText id="sandbox"/>
      <Blueprint id="sandbox"/>
    </article>
    <div className="tools">
      <h3>Developer tools</h3>
      <div className="switcher" role="group" aria-label="Developer tools">
        {['yaml','berth'].map(id=><button key={id} onClick={()=>setTool(id)} aria-pressed={id===tool}>{projects[id].name}</button>)}
      </div>
      {['yaml','berth'].map(id=><article key={id} hidden={tool!==id}>
        <Blueprint id={id}/><ProjectText id={id}/>
      </article>)}
    </div>
  </>
}

function Applied(){
  const [application,setApplication]=useState('waste')
  return <div className="applied">
      <h3>Applied AI &amp; data</h3>
      <div className="switcher" role="group" aria-label="Applied AI projects">
        {projectOrder.slice(3,6).map(id=><button key={id} aria-pressed={id===application} onClick={()=>setApplication(id)}>{projects[id].name}</button>)}
      </div>
      {projectOrder.slice(3,6).map(id=><article key={id} hidden={id!==application}>
        <ProjectText id={id}/><a className="visualLink" href={'#'+id} aria-label={'Read about '+projects[id].name}><Blueprint id={id}/></a>
      </article>)}
    </div>
}

function Source({project}){
  if(!project.repo) return null
  return <a className="source" href={project.repo} aria-label={project.name+' repository on GitHub'}>
    <svg aria-hidden="true"><use href="#git"/></svg>GitHub ↗
  </a>
}

function CaseStudy({id}){
  const project=projects[id]
  const {name,area,intro,body,stack,status}=project
  const next=projectOrder[(projectOrder.indexOf(id)+1)%projectOrder.length]
  return <main className="wrap detail">
    <a href={projectOrder.indexOf(id)>=3?'#experiments':'#projects'}>← Back to work</a>
    <div className="caseHead" data-project={id}>
      <div><span className="badge">{area}</span><small className="stage">{status}</small><h1>{name}</h1><p>{intro}</p>
        <div className="actions"><Source project={project}/>
          <a href={'mailto:'+email+'?subject='+encodeURIComponent(name)}>Ask about this project ↗</a>
        </div>
      </div>
      <Blueprint id={id}/>
    </div>
    <div className="caseBody">
      <aside><h2>Technology</h2><div>{stack.split(', ').map(tech=><span key={tech}>{tech}</span>)}</div></aside>
      <article>{body && <>{body}<hr/></>}<a href={'#'+next}>Next project · {projects[next].name} →</a></article>
    </div>
  </main>
}

const currentRoute=()=>window.location.hash.slice(1)
export default function App({initialRoute}){
  const [key,setKey]=useState(()=>initialRoute ?? currentRoute())
  const project=Object.hasOwn(projects,key)
  const about=key==='about'
  const course=Object.hasOwn(courses,key)
  const section=project?(projectOrder.indexOf(key)>=3?'experiments':'projects'):about?'intro':course?'background':null
  useEffect(()=>{
    const update=()=>setKey(currentRoute())
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  useLayoutEffect(()=>{
    const title=project?projects[key].name:about?'About':course?courses[key][0]:''
    document.title=title ? title+' — Ayush CN' : 'Ayush CN — Backend engineering, Linux and applied AI'
    if(!key){window.scrollTo({top:0,behavior:'instant'});return}
    const target=section ? document.querySelector('main') : document.getElementById(Object.hasOwn(background,key)?'background':key)
    if(!target)return
    target.tabIndex=-1
    target.focus({preventScroll:true})
    if(section) window.scrollTo({top:0,behavior:'instant'})
    else target.scrollIntoView()
  },[key,section,project,about,course])
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Symbols/><Header section={section}/>
    {project ? <CaseStudy id={key}/> : about ? <About/> : course ? <CoursePage id={key}/> : <Page route={key}/>}
    <Footer/>
  </>
}
