import {useRef,useState} from 'react'
import {sandboxSteps,captures} from './profile.js'

function Sandbox(){
  const [stage,setStage]=useState(0)
  const [slide,setSlide]=useState(0)
  const dialog=useRef(null)
  const [title,file,caption,width,height]=captures[slide]
  return <div className="walk">
    <div className="screens">
      <div className="views" role="group" aria-label="API Sandbox Links screenshots">
        {captures.map(([label],i)=><button key={label} onClick={()=>setSlide(i)} aria-pressed={slide===i}>{label}</button>)}
      </div>
      <figure>
        <button className="capture" onClick={()=>dialog.current.showModal()} aria-label={'Enlarge '+title+' screenshot'}>
          <img src={file} width={width} height={height} alt="" loading="lazy"/><span aria-hidden="true">⤢</span>
        </button>
        <figcaption aria-live="polite">{caption}</figcaption>
      </figure>
      <dialog ref={dialog} aria-label={title+' screenshot'}>
        <button onClick={()=>dialog.current.close()}>Close ×</button>
        <div tabIndex={0} role="region" aria-label="Full-size capture"><img src={file} width={width} height={height} alt={caption} loading="lazy"/></div>
      </dialog>
    </div>
    <div className="workflow">
      <div className="steps" role="group" aria-label="Explore the sandbox workflow">
        {sandboxSteps.map(([label],i)=><button key={label} onClick={()=>setStage(i)} aria-pressed={stage===i}>{label}</button>)}
      </div>
      <p aria-live="polite"><strong>{sandboxSteps[stage][1]}</strong>{sandboxSteps[stage][2]}</p>
    </div>
  </div>
}

function Pipeline(){
  const [cycle,setCycle]=useState(false)
  return <div className="pipeline">
    <div className="codeSample">
      <small>Example pipeline · YAML</small>
      <pre><b>jobs:</b>{'\n  '}lint: {'{}\n  '}test: {cycle?'\n    needs: build':'{}'}{'\n  '}build:{'\n    '}<b>needs:</b> [lint, test]</pre>
    </div>
    <div className="dependency">
      <button aria-pressed={cycle} onClick={()=>setCycle(!cycle)}>{cycle?'Remove cycle':'Add cycle'}</button>
      <span aria-live="polite">{cycle?'Blocked · test needs build, but build needs test.':'Lint and test can run together before build.'}</span>
    </div>
  </div>
}

function Workers(){
  return <svg viewBox="0 0 540 320" role="img" aria-label="Illustration of jobs in a NATS queue being picked up by independent workers">
    <g fill="none" stroke="#555" strokeDasharray="4 7">
      {[0,1,2].map(i=><path key={i} d={`M250 160 C330 160 303 ${74+i*86} 383 ${74+i*86}`}/>)}
    </g>
    <g fill="#ddd" fontFamily="monospace" fontSize="19">
      <text x="44" y="110">NATS queue</text>
      {[0,1,2,3,4].map(i=><rect key={i} x={46+i*40} y="135" width="28" height="50" rx="4" fill={i===4?'white':'#444'} stroke="#aaa"/>)}
      {[0,1,2].map(i=><g key={i} transform={'translate(380 '+(74+i*86)+')'}>
        <circle cx={-25-i*8} cy="0" r="5" fill="white" className="packet"/>
        <rect x="0" y="-26" width="126" height="52" rx="26" stroke="#888" fill="#161616"/>
        <text x="63" y="6" textAnchor="middle">worker {i+1}</text>
      </g>)}
    </g>
  </svg>
}

function MapStudy(){
  return <svg viewBox="0 0 540 320" role="img" aria-label="Illustrative street grid with collection points, not actual monitoring data">
    <rect width="540" height="320" fill="#242424"/>
    <g transform="rotate(-24 270 160)" fill="#393939" stroke="#131313" strokeWidth="7">
      {Array.from({length:70},(_,i)=><rect key={i} x={i%10*80-106} y={Math.floor(i/10)*96-166} width="80" height="96"/>)}
    </g>
    <path d="M-10 330Q105 172 254 164T568 0" fill="none" stroke="#101010" strokeWidth="34"/>
    <path d="M-10 32L540 269M243 0L360 320M-40 244L427 34" fill="none" stroke="#888" strokeWidth="5"/>
    {[[130,180],[300,111],[398,210]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}><circle r="44" fill="#ffffff18" stroke="#bbb"/><circle r="13" fill="#fff" stroke="black" strokeWidth="4"/></g>)}
  </svg>
}

function Forecast(){
  return <svg viewBox="0 0 540 320" role="img" aria-label="Example weather question for WeatherGPT">
    <circle cx="102" cy="95" r="53" fill="none" stroke="#fafafa" strokeWidth="6"/>
    <path d="M106 174a33 33 0 0 1 2-66 53 53 0 0 1 102 9 29 29 0 1 1 1 57Z" stroke="#eee" fill="#141414" strokeWidth="6"/>
    {[112,151,190].map(x=><path key={x} d={`M${x} 196l-10 20`} stroke="#ddd" strokeLinecap="round" strokeWidth="5"/>)}
    <text x="271" y="114" fontSize="19" fontFamily="monospace" fill="#aaa">Example prompt</text>
    <text x="271" y="164" fontSize="41" fontFamily="Georgia,serif" fill="#fff">Will it rain<tspan x="271" dy="46">tomorrow?</tspan></text>
  </svg>
}

function Audio(){
  return <svg viewBox="0 0 540 320" role="img" aria-label="Audio waveform motif showing Pulse AI’s three briefing lengths">
    {Array.from({length:92},(_,i)=>{
      const height=5+Math.abs(Math.sin(i*.42)*Math.cos(i*.16)*Math.sin(i*.084))*86
      return <path key={i} d={`M${41+i*5} ${138-height}v${2*height}`} stroke={i<40?'white':'#777'} strokeWidth="3" strokeLinecap="round"/>
    })}
    <text x="270" y="272" fontSize="21" fontFamily="monospace" fill="#ccc" textAnchor="middle">Short · Medium · Full</text>
  </svg>
}
const visuals={sandbox:Sandbox,yaml:Pipeline,berth:Workers,waste:MapStudy,weather:Forecast,voicenews:Audio}
export default function Blueprint({id}){
  const Visual=visuals[id]
  return <div className="blueprint" data-visual={id}>
    {Visual?<Visual/>:<img src="assets/railway.webp" alt="Indian locomotive concept illustration"/>}
  </div>
}
