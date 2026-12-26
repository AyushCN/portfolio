export const email='ayushcn123@gmail.com'
export const profiles={
  GitHub:'https://github.com/AyushCN',
  LinkedIn:'https://www.linkedin.com/in/ayushcn/',
  HackerRank:'https://www.hackerrank.com/profile/ayushcn123'
}
export const education={
  degree:'Bachelor of Engineering',
  discipline:'Computer Science and Engineering',
  focus:'Data Science',
  institute:'Alva’s Institute of Engineering & Technology',
  university:'Visvesvaraya Technological University',
  location:'Karnataka, India',
  subjects:['Data structures and algorithms','Database management','Computer networks','Operating systems','Software engineering','Data analytics','Machine learning','Artificial intelligence','Cloud computing','Parallel computing']
}
export const achievements=[{name:'Hackathons',description:'I’ve participated in hackathons alongside my coursework and personal projects.'}]

export const skills=[
  ['Programming','Go, Python, TypeScript, JavaScript and SQL','C and C++ fundamentals in coursework','sandbox','weather'],
  ['Backend engineering','REST APIs, WebSockets, FastAPI, Flask and Node.js','Django coursework','berth','software'],
  ['Linux & systems','Fedora, terminal workflows and system configuration','Operating systems and networking','environment','systems'],
  ['Cloud & DevOps','Docker, Docker Compose, BuildKit, Traefik and GitHub Actions','CI/CD on Google Cloud','yaml','sandbox'],
  ['Databases','PostgreSQL, Redis, MariaDB and MongoDB','Data modelling and SQL queries','sandbox','weather','voicenews'],
  ['AI & data','Scikit-learn, XGBoost, BART and Coqui TTS','Neural networks, NLP, LLMs and data engineering','waste','voicenews','ai','data'],
  ['Frontend','React, Next.js, HTML, CSS and Tailwind CSS','', 'yaml','waste'],
  ['Simulation','Unreal Engine, C++ and Blueprints for startup logic','Exploring railway signalling and AI traffic','railway']
]
export const interests=[
  ['Linux & open source','Daily use','What starts when I sign in? I like tracing the difference between a desktop preference, a user service and a system-wide setting. With open-source tools, I can keep following that question into the code.','environment'],
  ['Cloud & DevOps','Building','I use Docker, BuildKit and CI/CD pipelines to follow a commit from a build to a running service behind a reverse proxy. I’m especially interested in what needs cleaning up when a deployment fails.','sandbox'],
  ['Backend & systems','Building','What happens if two workers pick up the same job? In Go I explore how APIs hand work to queues, how a database tracks ownership and how WebSockets report progress.','berth'],
  ['AI & machine learning','Building and studying','I like separating what a model predicts from how an application explains it. I’m also studying neural networks, computer vision, language models and how data moves through a pipeline.','weather'],
  ['Networking','Coursework','I’m interested in the trip a request makes from a browser to a container. Following that path connects TCP/IP, packet switching and hostname routing for me.','systems'],
  ['Data engineering','Studying','When two news providers return the same story with different fields, how should an application store it? I’m studying how choices about schemas, transformations and retention affect the answers people get from their data.','data'],
  ['Railway simulation','Exploring','How should a signal respond when a train enters a block? I’m exploring how an Unreal Engine simulation could keep trains, signals and AI traffic in agreement.','railway']
]
export const environment=[
  ['Desktop','Fedora Linux with KDE Plasma. I use the terminal to check processes, inspect settings and troubleshoot changes to my desktop.'],
  ['Development','I write backend services in Go and build interfaces with Next.js and TypeScript. Git and GitHub keep the changes together.'],
  ['Local infrastructure','I use Docker Compose to bring up services and databases together. When a request fails, I follow the logs across containers.'],
  ['Simulation','I switch to Windows for Unreal Engine development, combining C++ with Blueprints.']
]
export const archive=[
  ['Pharmacy DBMS','pharmacy_dbms'],['Dungeons and Dragons','dungeons-and-dragons'],['Car Management','car-management-system'],
  ['Django Autos CRUD'],['Hostel Management'],['Employee Management'],['Attendance and Payroll']
]

export const sandboxSteps=[
  ['Connect','GitHub OAuth','Sign in with GitHub, choose a project, repository and branch, then review the build settings. The Go API records sandbox ownership.'],
  ['Build','BuildKit','In automatic mode, a repository Dockerfile takes priority. Railpack can generate a build plan when one is missing. BuildKit builds the image.'],
  ['Run','Docker','The Go API starts an isolated container. WebSockets stream container logs to the browser. The console uses xterm.js to display deployment output.'],
  ['Preview','Traefik','Traefik passes the preview hostname to a Go gateway that can wake a sleeping sandbox and proxy requests to the app.']
]
export const artifacts=[
  ['My Linux setup',['Distribution  /  Fedora Linux','Desktop       /  KDE Plasma','Workflow      /  Terminal and Git']],
  ['Container builds',['Source → build plan','BuildKit → image','Docker → running container']],
  ['Following a request',['HTTP request → handler','Handler → job queue','Worker → database']],
  ['Pulse AI',['Article → BART summary','Summary → speech synthesis','Audio file → player']],
  ['Preview traffic',['Browser → preview hostname','Traefik → Go gateway','Gateway → sandbox container']],
  ['Data retention in Pulse AI',['Article → MongoDB record','TTL index → 48-hour expiry']],
  ['Unreal Engine startup',['Title → input received','Load assets → ready','Load error → retry']]
]
// Pixel crops of local development captures. See ASSETS.md for provenance.
export const captures=[
  ['Dashboard','assets/dashboard.png','The sandbox dashboard shows build activity and resource monitoring. Captured on a local development instance.',1320,690],
  ['Repositories','assets/repositories.png','The repository tab of a shared project before its first Git repository is linked.',1320,460]
]
export const projectOrder=['sandbox','yaml','berth','waste','weather','voicenews','railway']
export const background={education:'Education',skills:'Skills',learning:'Learning'}
export const labNotes=[
  ['Loading a world','What happens when a player presses a key twice while an asset is loading? In Unreal Engine, I’ve built the startup sequence, including a transition guard and a way to recover from loading failures.'],
  ['Simulating a railway','The next question is how to keep trains and signals in agreement. Routes, AI traffic, changing weather and career progression are plans for the simulator.']
]
