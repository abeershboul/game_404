const libraryResources = [
  {
    id: 'python',
    title: 'Python',
    level: 'Beginner',
    description: 'Start with readable syntax variables loops functions and small automation ideas',
    links: ['Python basics notes', 'Interactive syntax practice', 'Beginner video playlist'],
    resources: ['Variables and data types sheet', 'Loop challenge pack', 'Function mini lab'],
    exercises: ['Build a calculator', 'Create a quiz app', 'Write a number guessing game'],
    projects: ['Homework tracker', 'Simple chatbot rules engine']
  },
  {
    id: 'web-development',
    title: 'Web Development',
    level: 'Beginner',
    description: 'Learn HTML CSS and JavaScript to create modern responsive websites from scratch',
    links: ['HTML structure guide', 'CSS layout cheatsheet', 'JavaScript DOM basics'],
    resources: ['Landing page practice', 'Responsive card templates', 'Form validation examples'],
    exercises: ['Build a club homepage', 'Make a dark mode toggle', 'Animate a stats section'],
    projects: ['Portfolio page', 'Student dashboard mockup']
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    level: 'Intermediate',
    description: 'Explore core security ideas safe beginner labs and hacker mindset problem solving',
    links: ['Cyber safety intro', 'CTF basics notes', 'Web security concepts'],
    resources: ['Password security guide', 'Safe lab checklist', 'HTTP request basics'],
    exercises: ['Spot weak passwords', 'Inspect request headers', 'Decode simple ciphers'],
    projects: ['Security awareness poster site', 'Mini login audit checklist']
  },
  {
    id: 'linux',
    title: 'Linux',
    level: 'Intermediate',
    description: 'Understand the terminal files permissions process basics and shell workflow',
    links: ['Terminal starter sheet', 'File system map', 'Basic shell commands'],
    resources: ['Permissions notes', 'Navigation drills', 'Bash aliases starter kit'],
    exercises: ['Find hidden files', 'Create folders with scripts', 'Use grep and pipes'],
    projects: ['Setup script', 'Command helper cheatsheet page']
  },
  {
    id: 'git-and-github',
    title: 'Git and GitHub',
    level: 'Beginner',
    description: 'Track work save versions and collaborate using Git fundamentals and GitHub workflows',
    links: ['Git commit guide', 'GitHub repo checklist', 'Branch workflow basics'],
    resources: ['Commit message examples', 'Pull request template', 'Conflict resolution notes'],
    exercises: ['Clone and edit a repo', 'Create a new branch', 'Push a project to GitHub'],
    projects: ['Club resource repo', 'Collaborative website update']
  },
  {
    id: 'ai',
    title: 'AI',
    level: 'Advanced',
    description: 'Explore simple AI concepts model thinking data basics and ethical questions for students',
    links: ['What is machine learning', 'Prompt design basics', 'AI ethics for school projects'],
    resources: ['Dataset mini worksheet', 'Model training analogy cards', 'Idea prompt list'],
    exercises: ['Classify sample data', 'Compare prompts', 'Discuss bias cases'],
    projects: ['AI study helper concept', 'Smart recommendation mockup']
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    level: 'Advanced',
    description: 'Practice logic patterns algorithms and coding strategies that improve speed and clarity',
    links: ['Pattern guide', 'Algorithm warmups', 'Pseudocode practice'],
    resources: ['Arrays and loops drills', 'Condition logic pack', 'Complexity intro notes'],
    exercises: ['FizzBuzz variants', 'Sorting practice', 'Grid logic challenge'],
    projects: ['Problem bank page', 'Challenge score tracker']
  }
];

const roadmaps = [
  {
    title: 'Python Roadmap',
    description: 'A clean path for students who want to start coding with Python',
    steps: [
      'Learn syntax variables input output and simple data types',
      'Practice with conditions loops and functions',
      'Solve mini exercises every week',
      'Build small tools like a quiz app or calculator',
      'Move into files modules and automation ideas'
    ]
  },
  {
    title: 'Web Roadmap',
    description: 'A strong route into websites interfaces and browser logic',
    steps: [
      'Start with HTML structure and semantic sections',
      'Learn CSS layout spacing colors and responsive design',
      'Use JavaScript for interactivity and DOM updates',
      'Build forms cards navbars and filtering systems',
      'Create full project pages and polish your UI'
    ]
  },
  {
    title: 'Cyber Security Roadmap',
    description: 'A student friendly security track built around safe learning and analysis',
    steps: [
      'Understand cyber safety and internet basics',
      'Learn Linux command line and browser developer tools',
      'Study HTTP requests authentication and simple web flaws',
      'Practice logic puzzles and beginner CTF style tasks',
      'Build secure habits and document your findings clearly'
    ]
  }
];

const projects = [
  {
    title: 'Club Quest Dashboard',
    description: 'A student dashboard that tracks weekly club tasks progress and challenge points',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    title: 'Neon Notes App',
    description: 'A dark mode notes interface with local storage categories and retro style panels',
    tech: ['JavaScript', 'Local Storage', 'Responsive UI']
  },
  {
    title: 'Terminal Portfolio',
    description: 'A portfolio page with command style navigation and glowing project sections',
    tech: ['HTML', 'CSS', 'Design']
  },
  {
    title: 'Bug Tracker Mini',
    description: 'A simple project board where students log bugs priority and fix status',
    tech: ['JavaScript', 'Forms', 'Filtering']
  },
  {
    title: 'Linux Command Trainer',
    description: 'An interactive guide with fake terminal prompts and command based exercises',
    tech: ['UI Design', 'JavaScript', 'Learning Tool']
  },
  {
    title: 'Study Resource Finder',
    description: 'A searchable resource page for coding links notes and project starter ideas',
    tech: ['Search UI', 'Cards', 'Responsive Layout']
  }
];

const challenges = [
  {
    title: 'Loop Lab',
    difficulty: 'Beginner',
    description: 'Print number patterns and build confidence using loops and conditions'
  },
  {
    title: 'Navbar Rescue',
    difficulty: 'Beginner',
    description: 'Fix a broken mobile navbar menu using JavaScript and CSS classes'
  },
  {
    title: 'Cipher Starter',
    difficulty: 'Intermediate',
    description: 'Decode a message using substitution logic and document your method'
  },
  {
    title: 'Form Guardian',
    difficulty: 'Intermediate',
    description: 'Add real time validation feedback to a signup form with helpful messages'
  },
  {
    title: 'Algorithm Arena',
    difficulty: 'Advanced',
    description: 'Solve a set of array and string tasks with clean logic and clear explanation'
  },
  {
    title: 'Secure Login Review',
    difficulty: 'Advanced',
    description: 'Inspect a login flow and list improvement ideas for security and user feedback'
  }
];

const events = [
  {
    title: 'Kickoff Meeting',
    date: 'Monday 15 September',
    description: 'Club introduction goals semester plan and member onboarding session',
    location: 'Innovation Lab'
  },
  {
    title: 'Python Fundamentals Workshop',
    date: 'Wednesday 24 September',
    description: 'A starter workshop for beginners with coding examples and mini tasks',
    location: 'Computer Room A'
  },
  {
    title: 'Website Build Night',
    date: 'Sunday 5 October',
    description: 'Students form small teams and build creative pages with feedback rounds',
    location: 'Media Studio'
  },
  {
    title: 'Weekly Challenge Results',
    date: 'Thursday 16 October',
    description: 'Winners announced for the debugging sprint and top creative fix explanations',
    location: 'Club Channel'
  },
  {
    title: 'Cyber Safety Talk',
    date: 'Monday 27 October',
    description: 'A student friendly session on passwords phishing safe browsing and digital habits',
    location: 'School Theater'
  }
];
