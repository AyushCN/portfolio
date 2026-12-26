import {useRef,useState,useEffect} from 'react'
import {draw} from './ribbon.js'

export default function Motion(){
  const surface=useRef(null)
  const camera=useRef({time:0,x:0,y:0})
  const [paused,setPaused]=useState(()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setPaused(preference.matches)
    preference.addEventListener('change',change)
    return ()=>preference.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    const canvas=surface.current
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    const hero=canvas.parentElement
    let {time,x,y}=camera.current
    let w,h,targetX=0,targetY=0,frame,last=0,visible=true
    function paint(){draw(ctx,w,h,time,x,y)}
    function resize(){
      const ratio=Math.min(devicePixelRatio,1.75,2400/Math.max(1,canvas.clientWidth))
      w=canvas.clientWidth
      h=canvas.clientHeight
      canvas.width=w*ratio
      canvas.height=h*ratio
      ctx.setTransform(ratio,0,0,ratio,0,0)
      paint()
    }
    function tick(now){
      if(now-last>=1000/30-1){
        time+=Math.min(65,now-last)*.00032
        last=now
        x+=(targetX-x)*.065
        y+=(targetY-y)*.065
        paint()
      }
      frame=requestAnimationFrame(tick)
    }
    function move(e){
      const rect=hero.getBoundingClientRect()
      targetX=((e.clientX-rect.left)/w-.5)* .26
      targetY=((e.clientY-rect.top)/h-.5)* .34
    }
    function reset(){targetX=targetY=0}
    function schedule(){
      cancelAnimationFrame(frame)
      if(visible && !document.hidden && !paused) frame=requestAnimationFrame(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      schedule()
    })
    observer.observe(canvas)
    const size=new ResizeObserver(resize)
    size.observe(canvas)
    resize()
    hero.addEventListener('pointermove',move)
    hero.addEventListener('pointerleave',reset)
    document.addEventListener('visibilitychange',schedule)
    return ()=>{
      camera.current={time,x,y}
      size.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove',move)
      hero.removeEventListener('pointerleave',reset)
      document.removeEventListener('visibilitychange',schedule)
    }
  },[paused])
  return <>
    <canvas ref={surface} aria-hidden="true"/>
    <button className="play" onClick={()=>setPaused(!paused)} aria-label={paused?'Play 3D motion':'Pause 3D motion'}>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d={paused?'M6 4L20 12L6 20Z':'M6 5H10V19H6ZM14 5H18V19H14Z'}/></svg>
    </button>
  </>
}
