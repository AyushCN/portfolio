import fs from 'node:fs'
import config from './vite.config.js'
const read=file=>fs.readFileSync('dist/'+file,'utf8')
const embed=(file,type)=>'data:image/'+type+';base64,'+fs.readFileSync('dist/assets/'+file).toString('base64')
const relative=html=>html.replaceAll(config.base,'')
const page=relative(read('index.html'))
  .replace(/<script .*?src="(.+?)"><\/script>/,(_,path)=>'<script type="module">'+read(path).replace(/<\/script/gi,'<\\/script')+'</script>')
  .replace(/<link rel="stylesheet" .*?href="(.+?)">/,(_,path)=>'<style>'+relative(read(path))+'</style>')
  .replace(/assets\/([\w-]+\.(png|svg|webp))/g,(_,file,extension)=>embed(file,extension==='svg'?'svg+xml':extension))
fs.writeFileSync('Portfolio.html',page)
