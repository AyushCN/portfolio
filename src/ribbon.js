// A closed trefoil swept with a twisting elliptical section.
// Sample the spine once, then move the section and camera independently.
const {sin,cos,PI}=Math
const spine=Array.from({length:361},(_,i)=>{
  const a=i*PI/180
  const x=sin(a)+2*sin(2*a), y=cos(a)-2*cos(2*a), z=-sin(3*a)
  const dx=cos(a)+4*cos(2*a),dy=-sin(a)+4*sin(2*a),dz=-3*cos(3*a)
  const d=Math.hypot(dx,dy), l=Math.hypot(d,dz)
  return {a,x,y,z,nx:-dy/d,ny:dx/d,bx:-dx*dz/(l*d),by:-dy*dz/(l*d),bz:d/l}
})
export function draw(ctx,w,h,time,yaw,pitch){
  const size=Math.min(w/8.6,h/8.65)
  const angle=.25+.09*sin(time*.6)+yaw
  const turn=.36+pitch+.07*cos(time*.7)
  const roll=-.29+.06*sin(time*.44)
  const cy=cos(angle),sy=sin(angle),cx=cos(turn),sx=sin(turn),cr=cos(roll),sr=sin(roll)
  ctx.clearRect(0,0,w,h)
  ctx.globalCompositeOperation='lighter'
  const frames=spine.map(({a,x,y,z,nx,ny,bx,by,bz})=>{
    const t=a*2+.42*sin(a*3+time*.7)+time*.18
    const c=cos(t),s=sin(t)
    return [x,y,z,nx*c+bx*s,ny*c+by*s,bz*s,bx*c-nx*s,by*c-ny*s,bz*c]
  })
  const count=w<400?64:112
  for(let i=0;i<count;i++){
    const t=i/count*PI*2
    const a=.93*cos(t), b=.56*sin(t)
    ctx.beginPath()
    for(const f of frames){
      const x=f[0]+a*f[3]+b*f[6], y=f[1]+a*f[4]+b*f[7], z=f[2]+a*f[5]+b*f[8]
      const u=x*cy+z*sy,v=y*cx-(z*cy-x*sy)*sx
      const perspective=size*17/(17-y*sx-(z*cy-x*sy)*cx)
      ctx.lineTo(w*.48+(u*cr-v*sr)*perspective,h*.5+(v*cr+u*sr)*perspective)
    }
    const shine=(.5+.5*cos(3*t+time*.4))**5
    ctx.strokeStyle='rgba(250,250,250,'+(.115+.43*shine)+')'
    ctx.lineWidth=Math.max(.55,size*.011)
    ctx.stroke()
  }
}
