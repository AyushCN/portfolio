import {useRef,useState} from 'react'
import {projects,courses} from './content.jsx'
import {education,interests,artifacts,skills,environment,achievements,profiles} from './profile.js'

function Evidence({id}){
  const name=projects[id]?.name ?? courses[id]?.[0] ?? 'My setup'
  return <a className="evidence" href={'#'+id}>{name} ↗</a>
}

export function Introduction(){
  return <div className="personal">
    <h2>Behind the code</h2>
    <p className="opening">I use Fedora with KDE Plasma. I enjoy configuring my desktop almost as much as I enjoy writing software on it.</p>
    <p>Trying a different Linux distribution makes familiar things interesting again. Which packages come with the desktop? What runs in the background? When something stops working, I like opening a terminal and figuring out which process or setting is responsible. That same curiosity draws me to self-hosting, where a single request can pass through a proxy and a container before it reaches my code.</p>
    <a className="read" href="#about">More about me →</a>
  </div>
}

export function Explore(){
  const [selected,setSelected]=useState(0)
  const buttons=useRef([])
  const [title,mode,text,id]=interests[selected]
  const [caption,lines]=artifacts[selected]
  function navigate(event,index){
    const keys={ArrowDown:index+1,ArrowRight:index+1,ArrowUp:index-1,ArrowLeft:index-1,Home:0,End:interests.length-1}
    if(!Object.hasOwn(keys,event.key))return
    event.preventDefault()
    const next=(keys[event.key]+interests.length)%interests.length
    setSelected(next)
    buttons.current[next].focus()
  }
  return <section id="explore" className="notes">
    <h3>What I explore</h3>
    <div className="journal">
      <div className="subjects" role="group" aria-label="Choose an interest">
        {interests.map(([name],i)=><button key={name} ref={el=>{buttons.current[i]=el}}
          onKeyDown={e=>navigate(e,i)} aria-pressed={selected===i} aria-controls="note" onClick={()=>setSelected(i)}>
          <small>0{i+1}</small>{name}<span aria-hidden="true">→</span>
        </button>)}
      </div>
      <div id="note" aria-live="polite" aria-atomic="true">
        <div key={selected} className="entry">
          <small className="kicker">{title} · {mode}</small>
          <p>{text}</p>
          <figure><figcaption>{caption}</figcaption>
            {lines.map(line=><code key={line}>{line}</code>)}
          </figure>
          <Evidence id={id}/>
        </div>
      </div>
    </div>
  </section>
}

export function Skills(){
  return <section id="skills">
    <h2>Technical skills</h2>
    <div className="skills">{skills.map(([name,tools,study,...links])=>
      <section className="skill" key={name}>
        <h3>{name}</h3><p>{tools}</p>
        {study && <p className="study">{study}</p>}
        <div>{links.map(id=><Evidence key={id} id={id}/>)}</div>
      </section>)}
    </div>
  </section>
}

export function Environment(){
  return <section id="environment">
    <h3>At my desk</h3>
    <p>{environment[0][1]} {environment[1][1]}</p>
    <p>{environment[2][1]} {environment[3][1]}</p>
  </section>
}

const groups=['cloud','ai','data','systems','software','general']
export function Courses(){
  return <section id="learning">
    <h2>Learning &amp; credentials</h2>
    <p>{courses.cloud[1].length} Google Cloud achievements and {groups.slice(1).reduce((n,id)=>n+courses[id][1].length,0)} courses and specializations.</p>
    <div className="credentials">{groups.map(id=>{
      const [title,list]=courses[id]
      const providers=id==='cloud'?'Google Cloud':[...new Set(list.map(item=>item[1]))].join(' · ')
      const highlight=list.find(item=>item[2]) ?? list[0]
      return <a key={id} href={'#'+id} className="credential">
        <div><strong>{title}</strong><span className="count">{list.length} ↗</span></div>
        <span>{highlight[0]}</span><small>{providers}</small>
      </a>
    })}</div>
  </section>
}

export function CoursePage({id}){
  const [title,list]=courses[id]
  return <main className="wrap detail">
    <a href="#learning">← Learning &amp; credentials</a>
    <h1>{title}</h1>
    {list.map(([name,provider,parts])=>
      <section key={name} className="course">
        <h2>{name}</h2>
        <small>{id==='cloud'?'Google Cloud · Learning achievement · '+provider+', 2025':
          provider+' · '+(parts?'Specialization':'Course')}</small>
        {parts && <ol>{parts.map(part=><li key={part}>{part}</li>)}</ol>}
      </section>)}
    <a className="evidence" href="#learning">All categories ↗</a>
  </main>
}

export function Education(){
  return <section id="education">
    <h2>Education &amp; activities</h2>
    <div className="academics">
    <div><small className="kicker">{education.degree}</small>
      <h3>{education.discipline}</h3><p>{education.focus} specialization</p>
      <p>{education.institute}<br/>{education.university}<br/>{education.location}</p>
    </div>
    <div><h3>Academic interests</h3>
      <ul>{education.subjects.map(name=><li key={name}>{name}</li>)}</ul>
    </div>
    <div>
      {achievements.map(({name,description,url})=><div key={name}><h3>{name}</h3><p>{description}</p>{url&&<a href={url}>Event details ↗</a>}</div>)}
      <hr/><h3>Coding profiles</h3>
      {Object.entries(profiles).filter(([name])=>name!=='LinkedIn').map(([name,url])=><a key={name} className="evidence" href={url}>{name} ↗</a>)}
    </div>
  </div>
  </section>
}
