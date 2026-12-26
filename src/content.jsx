const logSubscription = "if (activeTab !== \"logs\") return;\n\nif (!isRunning) {\n  fetchDockerLogs();\n  return;\n}\n\nconst protocol = window.location.protocol === \"https:\" ? \"wss:\" : \"ws:\";\nconst wsUrl = `${protocol}//${window.location.host}/api/sandboxes/${id}/logs/ws`;"

const projects = {
  sandbox: {
    status: 'Active development',
    summary: 'Turn a GitHub repository into an isolated Docker environment with a preview URL and live logs.',
    repo: 'https://github.com/AyushCN/api-sandbox',
    role: 'I worked on Docker provisioning, dependency caching and the lifecycle of each sandbox.',
    name: 'API Sandbox Links', area: 'Backend · Cloud',
    intro: 'Our team built a self-hosted platform for testing GitHub projects in isolated containers. Developers can edit the checkout, follow a build and open a preview URL without installing the project locally.',
    stack: 'Go, Next.js, TypeScript, PostgreSQL, Redis, Docker, Docker Compose, BuildKit, Railpack, Nixpacks, Traefik, WebSockets, xterm.js, Linux',
    body: <>
      <h3>My part in the project</h3>
      <p>On our four-person team, I worked on the infrastructure that builds and runs each project. I used rootless BuildKit with separate package caches so repeated builds can reuse dependencies. In Docker I set memory, CPU and process limits, dropped Linux capabilities and kept the Docker socket out of user containers.</p>
      <h3>From repository to preview</h3>
      <p>Developers sign in with GitHub OAuth and select a repository. The Go API coordinates the build asynchronously. In automatic mode the orchestrator checks for a Dockerfile before using the configured default, usually Railpack. Developers can also select Nixpacks explicitly. Docker runs each sandbox in its own container and Traefik routes requests by hostname.</p>
      <div className="diagram"><span>GitHub</span>→<span>Go API</span>→<span>BuildKit</span>→<span>Docker</span></div><div className="diagram"><span>Preview URL</span>→<span>Traefik</span>→<span>Go gateway</span>→<span>Running container</span></div>
      <p>A preview link has to keep working after the container goes to sleep. A Go gateway resolves the hostname and can wake the sandbox before forwarding traffic. This keeps lifecycle decisions out of the reverse proxy.</p>
      <p>The Next.js workspace has a text editor for the checkout. Saving a file, committing locally and pushing to GitHub are separate operations. Changes that only exist in the sandbox can disappear when it expires.</p>
      <h3>Following a running container</h3>
      <p>The console renders deployment output with xterm.js. When a developer opens the logs of a running sandbox, the client subscribes to the container’s WebSocket stream. The subscription guard keeps the UI from opening a stream for a stopped container.</p>
      <figure className="excerpt">
        <figcaption>Sandbox detail page · TypeScript</figcaption>
        <pre><code>{logSubscription}</code></pre>
      </figure>
      <h3>What owns the state?</h3>
      <p>PostgreSQL records ownership and lifecycle state. Redis handles temporary operations and metrics. Docker shows what is actually running. If a container starts but the database update fails, the two views can disagree. Reconciling them and cleaning up orphaned resources are key hardening tasks.</p>
      <h3>Sandbox lifecycle</h3>
      <div className="diagram"><span>Build</span>→<span>Provision</span>→<span>Run</span>⇄<span>Hibernate</span></div>
      <p>Hibernation lets a sandbox release resources and resume later. Expiration ends its lifetime and triggers cleanup. Concurrent requests to restore and expire the same sandbox are an important edge case.</p>
      <h3>Current work</h3><p>I’m focusing on recovery after failed builds and restores, along with consistent resource and access limits across the sandbox lifecycle.</p><a href="https://github.com/AyushCN/frontendformajor">Related development repository ↗</a></>
  },
  yaml: {
    status: 'Local execution supported',
    summary: 'Catch dependency cycles in YAML pipelines before running them locally with Dagger.',
    repo: 'https://github.com/AyushCN/fusiontech',
    name:'YamlAnchor', area:'CI/CD',
    intro:'A pipeline can look valid in YAML and still describe tasks that can never run. I use a dependency graph to examine those relationships before local execution.',
    stack:'Go, React, YAML, CI/CD, Dagger',
    body: <><h3>From text to a graph</h3><p>Each task becomes a node and each dependency becomes an edge. If a build needs a test that also needs the build, neither task can start. Representing a valid pipeline as a directed acyclic graph makes these constraints explicit.</p><h3>Why check before execution?</h3><p>Take a build that depends on lint and test. Those two checks can run independently. Adding the build as a prerequisite of test would create a cycle. Validating the graph first catches that mistake before Dagger starts a container.</p><h3>One project family</h3><p>YamlAnchor, YamlAnchor-2 and Fusiontech explore pipeline generation, configuration validation, secret scanning and local execution with Dagger.</p></>
  },
  berth: {
    status: 'Experimental',
    summary: 'Move container provisioning out of the API request and into asynchronous workers.',
    repo: 'https://github.com/AyushCN/berth',
    name:'Berth / Harbor', area:'Distributed systems',
    intro:'Provisioning a collaborative development environment can take longer than an HTTP request should stay open. This project explores how to move that work to asynchronous workers.',
    stack:'Go, Next.js, PostgreSQL, NATS, Redis, Docker',
    body: <><h3>Following a job</h3><div className="diagram"><span>API request</span>→<span>NATS</span>→<span>Worker</span>→<span>Docker</span></div><p>Messages separate the API from the worker that provisions a container. Persisting job state gives the frontend a way to follow progress after the initial request returns.</p><h3>Where failures get tricky</h3><p>If a worker creates a container and stops before recording success, a retry could create a duplicate. This is why I care about how job identity, persistent state and the running container relate to each other.</p><h3>Connection to API Sandbox Links</h3><p>Berth focuses on coordination between services. API Sandbox Links takes the developer’s workflow further, from selecting a Git repository to editing and previewing the running application.</p></>
  },
  waste: {
    status: 'Experimental',
    summary: 'Connect waste valuation with location data and IoT monitoring.',
    repo: 'https://github.com/AyushCN/smart-waste',
    name:'SmartWaste', area:'Machine learning · Full stack',
    intro:'SmartWaste combines waste valuation with monitoring data so users can explore estimated value alongside location and collection information.',
    stack:'React, FastAPI, Node.js, PostgreSQL, Scikit-learn, Docker',
    body: <><h3>Connecting the data</h3><p>The React interface uses backend APIs to access waste records in PostgreSQL. The valuation workflow brings data processing and a Scikit-learn model into the application. GIS and IoT monitoring add geographic context and sensor readings to the analysis.</p></>
  },
  weather: {
    status: 'Experimental',
    summary: 'Use XGBoost for the forecast and a conversational layer to explain it.',
    repo:'https://github.com/AyushCN/weathergpt',
    name:'WeatherGPT', area:'Machine learning · Conversational AI',
    intro:'I wanted people to be able to ask a weather question in plain language and get an answer grounded in a predictive model.',
    stack:'Python, FastAPI, XGBoost, Groq, React, MariaDB',
    body: <><h3>Two distinct jobs</h3><p>XGBoost produces a forecast from processed weather data. FastAPI exposes the prediction to the application. The conversational layer uses Groq to present the result in response to a user’s question.</p><p>Keeping prediction and language generation separate means the forecast can be evaluated independently of how the answer is phrased.</p></>
  },
  voicenews: {
    status:'Audio pipeline implemented',
    summary:'Listen to a news story as a quick headline, a one-minute overview or a longer briefing.',
    repo:'https://github.com/AyushCN/voicenews',
    name:'Pulse AI', area:'Natural language processing · Speech synthesis',
    intro:'Sometimes I only have time for the headline. I built Pulse AI so listeners can choose how much of a story to hear, from a few seconds to a detailed audio summary.',
    stack:'Python, BART, Coqui TTS, Flask, MongoDB, XTTS v2, JavaScript',
    body:<>
      <h3>One story, three listening lengths</h3>
      <p>Listeners select technology, science, sports or business, then choose a version of the story. A player at the bottom of the page controls playback.</p>
      <dl className="listening">
        <div><dt>Short headline</dt><dd>10–15 seconds</dd></div>
        <div><dt>Medium overview</dt><dd>1–1½ minutes</dd></div>
        <div><dt>Full briefing</dt><dd>2–3 minutes</dd></div>
      </dl>
      <h3>From article to audio</h3>
      <p>The Python processor collects articles from NewsAPI, NewsData.io, GNews and TheNewsAPI. If a source fails or hits a rate limit, the processor tries the next provider.</p>
      <p>BART produces three summaries for each story. Coqui TTS uses XTTS v2 to turn each summary into speech. The processor writes the audio files to disk and stores the article, summaries and audio paths in MongoDB.</p>
      <h3>Why generate the audio in advance?</h3>
      <p>Separating the processor from the Flask server means selecting a story plays an existing recording. Listeners don’t have to wait for two models to run. The trade-off is that new stories appear only after the next processing run.</p>
      <p>A MongoDB time-to-live index expires article records after 48 hours. The speech model can run on a CPU or use CUDA on a supported NVIDIA GPU.</p>
    </>
  },
  railway: {
    name:'Indian Railway Simulator', area:'Simulation · Game development',
    status:'Startup implemented',
    summary:'A working startup sequence for a planned Indian railway simulation.',
    intro:'I’m building the entry point to a railway simulator in Unreal Engine. The first problem is getting a player from launch to a loaded session, even if an asset fails to load.',
    stack:'Unreal Engine 5.9, C++, Blueprints',
    body:<>
      <h3>Implemented startup flow</h3>
      <p>The studio introduction leads into the title reveal and a press-any-key screen. The flow checks for saved data and settings, supports a returning-player bypass and loads assets asynchronously. A guard prevents repeated inputs from starting a second transition.</p>
      <p>The startup sequence supports ultrawide displays, keyboard and mouse input, simulated controller input and recovery from loading errors.</p>
      <h3>Planned simulation</h3>
      <p>Playable locomotives, signalling, AI traffic, Indian routes, day and night cycles, weather, passenger economics and career progression are longer-term goals.</p>
    </>
  }
}

const courses = {
 cloud:['Google Cloud achievements',[
  ['Implement CI/CD Pipelines on Google Cloud','Dec 10'],
  ['Introduction to Data Engineering on Google Cloud','Oct 9'],
  ['Prompt Design in Agent Platform','Sep 28'],
  ['The Power of Storytelling: How to Visualize Data in the Cloud','Sep 16'],
  ['Put It All Together: Prepare for a Cloud Data Analyst Job','Sep 13'],
  ['Data Transformation in the Cloud','Sep 12'],
  ['Data Management and Storage in the Cloud','Sep 4'],
  ['Introduction to Data Analytics in Google Cloud','Sep 4'],
  ['Responsible AI: Applying AI Principles with Google Cloud','Aug 22'],
  ['Introduction to Large Language Models','Aug 22'],
  ['Introduction to Generative AI','Aug 22']
 ]],
 ai:['AI & machine learning',[
  ['Natural Language Processing Specialization','DeepLearning.AI',['NLP with Classification and Vector Spaces','NLP with Probabilistic Models','NLP with Sequence Models','NLP with Attention Models']],
  ['Neural Networks and Deep Learning','DeepLearning.AI'],
  ['Applied Machine Learning with Python','Edureka'],
  ['Computer Vision Basics','University at Buffalo'],
  ['Prompt Engineering for Generative AI: Build Better AI Prompts','IBM'],
  ['Generative AI Essentials: From Fundamentals to Real-World Applications','IBM']
 ]],
 systems:['Networking & systems',[
  ['Computer Communications Specialization','University of Colorado System',['Fundamentals of Network Communication','Peer-to-Peer Protocols and Local Area Networks','Packet Switching Networks and Algorithms','TCP/IP and Advanced Topics']],
  ['Parallel Computing with MPI','University of Colorado Boulder']
 ]],
 data:['Data engineering & analytics',[
  ['SQL: A Practical Introduction for Querying Databases','IBM'],
  ['Introduction to Big Data with Spark and Hadoop','IBM']
 ]],
 software:['Software development & security',[
  ['Cryptography, Network Security, and Application Security','Packt'],
  ['Django Features and Libraries','University of Michigan'],
  ['Building Web Applications in Django','University of Michigan'],
  ['Web Application Technologies and Django','University of Michigan'],
  ['Software Engineering: Software Design and Project Management','The Hong Kong University of Science and Technology']
 ]],
 general:['Professional skills',[
  ['Job & Exam Aptitude Mastery: Reasoning, DI, Verbal and Quant','Board Infinity',['Verbal Mastery: Grammar, RC, Reasoning for Exams & Job Tests','Quantitative Aptitude Mastery: Exam & Recruitment Prep','Logical & Analytical Reasoning: Exam & Recruitment Prep','Data Interpretation & Insights: Exam & Recruitment Prep']],
  ['Advanced Writing','University of California, Irvine'],
  ['Introduction to Research for Essay Writing','University of California, Irvine'],
  ['AI SEO: Mastering Generative Engine Optimization (GEO)','SkillUp']
 ]]
}


export {projects,courses}
