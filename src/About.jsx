import {education,profiles} from './profile.js'
const interests = [
  {
    heading: 'Linux and open source',
    text: 'I like having control over my development environment. Switching distributions or trying a new desktop often sends me into the terminal to find out which configuration changed, what a process is doing, or why something stopped working. That’s part of the appeal of open source for me. I can follow the problem all the way down to the code.',
    link: '#skills', label: 'My development tools'
  },
  {
    heading: 'From code to a running service',
    text: 'When I push a change, I want to know what happens between that commit and a working URL. That question led me into backend engineering, cloud infrastructure and DevOps. I’ve explored Docker, networking, CI/CD pipelines and distributed workers by building tools that run other people’s code in isolated environments.',
    link: '#sandbox', label: 'API Sandbox Links'
  },
  {
    heading: 'Data science and AI',
    text: 'I enjoy taking a dataset through preprocessing, exploring what a model learns and figuring out how to make its predictions useful. I’m studying neural networks and natural language processing, and I’m interested in how generative AI can help people interact with a model. In WeatherGPT, I kept the forecasting and conversational parts separate so I could reason about each one.',
    link: '#weather', label: 'WeatherGPT'
  },
  {
    heading: 'Networks and distributed systems',
    text: 'I like tracing how a request moves between services and how they coordinate work. In Berth, I explored what happens when an API hands a long-running job to a worker. I also enjoy learning how parallel computing and databases handle many tasks at once.',
    link: '#berth', label: 'Berth / Harbor'
  }
]

export default function About(){
  return <main className="wrap detail">
    <a href="#intro">← Back to introduction</a>
    <section className="bio">
      <div>
        <span className="badge">About me</span>
        <h1>I’m Ayush CN</h1>
        <p>I’m a Computer Science and Engineering student specializing in Data Science at {education.institute} in {education.location}.</p>
        <p>I learn by building things, breaking them and following the clues until I understand what happened. Sometimes that means tracing a network request. Other times it means figuring out how Linux decides which process gets memory.</p>
        <div className="actions"><a href={profiles.GitHub}><svg><use href="#git"/></svg>GitHub</a><a href="#projects">View projects ↓</a></div>
      </div>
      <div>{interests.map(({heading,text,link,label})=>
        <section key={heading}><h2>{heading}</h2><p>{text}</p><a href={link}>{label} ↗</a></section>)}
        <section><h2>Beyond web applications</h2><p>I’m learning Unreal Engine by working on a railway simulator. I like how a simple question about train movement turns into a problem of timing, resource sharing and coordination.</p><a href="#railway">Railway simulator ↗</a></section><section><h2>How I learn</h2><p>When I’m debugging, I try to explain why a fix works and where it might fail. What happens if two requests arrive together? What if a worker stops halfway through a job? Questions like these keep me exploring databases, parallel computing and the trade-offs between performance, reliability and complexity.</p></section>
      </div>
    </section>
  </main>
}
