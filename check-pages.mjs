import {build} from 'vite'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import assert from 'node:assert/strict'
import {draw} from './src/ribbon.js'

await build({build:{ssr:'src/App.jsx',outDir:'.test-build'}})
const {default:App}=await import('./.test-build/App.js')
const render=initialRoute=>renderToStaticMarkup(createElement(App,{initialRoute}))
const home=render('')
const about=render('about')
const projectIds=['sandbox','yaml','berth','waste','weather','voicenews','railway']
const courses={cloud:11,ai:6,data:2,systems:2,software:5,general:4}
const pages={'':home,about}
const anchors=['projects','intro','explore','environment','experiments','background','education','skills','learning','contact']
let prev=-1
for(const id of anchors){
  const index=home.indexOf('id="'+id+'"')
  assert.ok(index>prev,id)
  prev=index
}
assert.ok(about.includes('Linux and open source'))
assert.ok(home.includes('mailto:ayushcn123@gmail.com'))
assert.equal((home.match(/class="source"/g)||[]).length,6)
for(const id of projectIds){
  const page=pages[id]=render(id)
  assert.ok(home.includes('href="#'+id+'"'))
  assert.ok(page.includes('class="caseHead"'))
  assert.ok(page.includes('class="blueprint"'))
  assert.ok(page.includes('data-visual="'+id+'"'))
  if(id!=='railway') assert.equal(home.split('data-visual="'+id+'"').length,2)
  if(id==='voicenews'){
    for(const phrase of ['Pulse AI','BART','Coqui TTS','MongoDB','Flask','48 hours','https://github.com/AyushCN/voicenews']) assert.ok(page.includes(phrase),phrase)
    assert.equal(page.match(/<dt>/g).length,3)
  }
  if(id==='railway'){
    assert.ok(page.includes('Planned simulation') && page.includes('Implemented startup flow'))
  }else{
    const url=page.match(/class="source" href="(.*?)"/)[1]
    assert.match(url,/^https:\/\/github\.com\/AyushCN\/[a-z-]+$/)
    assert.ok(home.includes('class="source" href="'+url+'"'))
  }
}
for(const [id,count] of Object.entries(courses)){
  const page=pages[id]=render(id)
  assert.equal(page.match(/class="course"/g).length,count)
  if(['ai','systems','general'].includes(id))assert.equal(page.match(/<li>/g).length,4)
}
const destinations=new Set(['top',...Object.keys(pages),...Array.from(home.matchAll(/ id="([^"]+)"/g),m=>m[1])])
for(const [key,html] of Object.entries(pages)){
  assert.equal(html.match(/<h1[ >]/g).length,1)
  const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1])
  assert.equal(new Set(ids).size,ids.length,key)
  for(const [,link] of html.matchAll(/<a [^>]*href="#([^"]+)"/g))assert.ok(destinations.has(link),key+': '+link)
  for(const [,ref] of html.matchAll(/url\(#(.*?)\)/g))assert.ok(ids.includes(ref),ref)
  assert.doesNotMatch(html,/undefined|NaN|leetcode.com\/progress/)
}
for(const [w,h] of [[320,570],[390,620],[768,600],[1024,590],[1440,600],[2560,710]]){
  let count=0
  const ctx={clearRect(){},beginPath(){},stroke(){},lineTo(x,y){assert.ok(Number.isFinite(x+y));count++}}
  for(const time of [0,3,6])draw(ctx,w,h,time,.1,-.14)
  assert.ok(count>1000)
}
console.log('Passed 15 rendered routes, all section targets, six repository mappings, 30 learning entries and six canvas sizes.')
assert.ok(home.includes('Example pipeline · YAML'))
assert.ok(home.includes('Explore the sandbox workflow'))
assert.equal((home.match(/aria-controls="note"/g)||[]).length,7)
for(const width of [320,375,390,430,600,760,768,820,940,960,1024,1280,1440,1920,2560]){
  const wrap=Math.min(1320,width*(width<=760 ? .89 : width<=1120 ? .91 : .88))
  const w=width<=760 ? wrap : wrap/(width<=940 ? 2.2 : 2.08)
  const h=width<=760 ? Math.min(300,Math.max(210,width*.55)) : width<=940 ? w : w/1.12
  let edge=1
  const ctx={clearRect(){},beginPath(){},stroke(){},lineTo(x,y){edge=Math.min(edge,x/w,y/h,1-x/w,1-y/h)}}
  for(let i=0;i<40;i++)draw(ctx,w,h,i,Math.cos(i)*.13,Math.sin(i)*.17)
  assert.ok(edge>0,'Artwork clipped at '+width)
}
console.log('Checked artwork bounds across 15 viewport sizes and distinct visuals for all seven projects.')

assert.ok(home.includes('assets/dashboard.png'))
assert.doesNotMatch(home,/summit|systemctl|The Explorer/)
for(const id of ['education','skills','learning']){
  const page=render(id)
  assert.ok(page.includes('href="#'+id+'" aria-current="page"'))
  assert.ok(page.includes('<div><section id="'+id+'">'))
}
assert.ok(home.includes('src="assets/workstation.svg"'))
assert.ok(home.includes('src="assets/railway.webp"'))
assert.ok(home.includes('aria-label="Simulation progress"'))
console.log('Gallery controls, background deep links and illustration references passed.')
const {captures,interests,artifacts}=await import('./src/profile.js')
const {readFileSync}=await import('node:fs')
assert.equal(interests.length,artifacts.length)
for(const [,path,,width,height] of captures){
  const bytes=readFileSync('public/'+path)
  assert.equal(bytes.subarray(1,4).toString(),'PNG')
  assert.equal(bytes.readUInt32BE(16),width)
  assert.equal(bytes.readUInt32BE(20),height)
}
console.log('Verified screenshot formats and dimensions.')

// Check the complete markup, including hidden tabs and collapsed content.
const identityCheck=/\ba[l]ex|me[i]ly|portf[o]lite|lorem\s+ipsum|testimonia[l]|demo\s+data|example\.com|monaco editor|browser terminal/i
for(const route of new Set([...Object.keys(pages),...anchors,'top'])){
  const markup=render(route)
  assert.ok(markup.includes('Ayush CN'),route)
  assert.doesNotMatch(markup,identityCheck,route)
}
assert.doesNotMatch(readFileSync('index.html','utf8'),identityCheck)
assert.match(pages.sandbox,/fetchDockerLogs/)
console.log('Verified identity in page metadata, full pages and all section routes.')
