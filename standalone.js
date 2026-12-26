import fs from 'node:fs'
const read=file=>fs.readFileSync('dist/'+file,'utf8')
const embed=(file,type)=>'data:image/'+type+';base64,'+fs.readFileSync('dist/assets/'+file).toString('base64')
const page=read('index.html')
  .replace(/<script .*?src="(.+?)"><\/script>/,(_,path)=>'<script type="module">'+read(path).replace(/<\/script/gi,'<\\/script')+'</script>')
  .replace(/<link rel="stylesheet" .*?href="(.+?)">/,(_,path)=>'<style>'+read(path).replaceAll('../assets/light.svg',embed('light.svg','svg+xml'))+'</style>')
  .replace(/assets\/([\w-]+\.(png|svg|webp))/g,(_,file,extension)=>embed(file,extension==='svg'?'svg+xml':extension))
fs.writeFileSync('Portfolio.html',page)
