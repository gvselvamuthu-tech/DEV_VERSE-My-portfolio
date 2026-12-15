// Edit everything here. Empty strings = not provided yet (UI shows placeholders / disables buttons).
const img = (f) => `/images/certificates/${f}.webp`
const pdf = (f) => `/certificates-pdf/${f}.pdf`

export const projects = [
  {
    id: 'mart-grocery-store',
    name: 'Mart Grocery Store System',
    category: 'Web Application',
    short: 'A web-based grocery management application designed to manage products, inventory, suppliers, and customer orders.',
    overview: 'A web-based grocery management application designed to manage products, inventory, suppliers, and customer orders.',
    problem: '',
    solution: '',
    features: [
      'Product and inventory management',
      'Low-stock alerts',
      'Product expiry alerts',
      'Customer shopping and order management',
    ],
    tech: ['Python', 'Flask', 'Bootstrap 5', 'MySQL'],
    github: '',
    demo: '',
    image: '/images/projects/mart-grocery-store.png',
  },
  {
    id: 'smart-medicine-ocr',
    name: 'Smart Medicine Identification System Using OCR and Multilingual Support',
    category: 'AI / ML',
    short: 'A web-based medicine identification application designed to extract information from medicine package images using OCR technology.',
    overview: 'A web-based medicine identification application designed to extract information from medicine package images using OCR technology.',
    problem: '',
    solution: '',
    features: [
      'Medicine image upload and scanning',
      'OCR-based text extraction',
      'Barcode recognition',
      'Multilingual support',
      'Medicine information identification',
    ],
    tech: ['Python', 'OpenCV', 'Tesseract OCR', 'MySQL'],
    github: '',
    demo: 'https://smart-medicine-identification.vercel.app/',
    image: '/images/projects/smart-medicine-ocr.png',
  },
  {
    id: 'excel-event-hub',
    name: 'Excel Event Hub',
    category: 'Web Application',
    short: 'A college event management website designed to simplify event discovery and student registration.',
    overview: 'A college event management website designed to simplify event discovery and student registration.',
    problem: '',
    solution: '',
    features: [
      'Technical and non-technical event listings',
      'Event registration',
      'QR-based entry',
      'Payment workflow',
      'Admin event management',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '',
    demo: 'https://excel-event-hub.vercel.app/',
    image: '/images/projects/excel-event-hub.png',
  },
  {
    id: '26hrs-hackathon-website',
    name: '26 HRS HACKATHON – NEXUS',
    category: 'Web Application',
    short: 'A hackathon website for Excel Engineering College (Autonomous) – Department of IT & Binary Brains Club, designed to support team registration and event-related workflows.',
    overview: 'A hackathon website for Excel Engineering College (Autonomous) – Department of IT & Binary Brains Club, designed to support team registration and event-related workflows.',
    problem: '',
    solution: '',
    features: [
      'Team registration',
      'Team member management',
      'Payment workflow',
      'Admin management',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB'],
    github: '',
    demo: 'https://26hrs-hackathon.vercel.app/',
    image: '/images/projects/26hrs-hackathon-website.png',
  },
]

export const certificates = [
  { id: 'second-prize-technical-web-developing', category: 'Awards & Achievements', title: 'Second Prize – Technical Web Developing', issuer: 'Excel Engineering College (Department of Information Technology)', date: '08 Aug 2026', status: '2nd Prize', description: 'Secured 2nd Prize in the Web Designing event "Technical Web Developing".', certId: '', image: img('second-prize-technical-web-developing'), pdf: pdf('second-prize-technical-web-developing') },
  { id: 'internship-python-full-stack', category: 'Internships', title: 'Python Full Stack Development Internship', issuer: 'Tech Vedhu', date: '06 Aug 2026 – 07 Sep 2026', status: 'Successfully Completed', description: 'Internship training in Python Full Stack Development. Certificate issued 26 Nov 2026.', certId: 'TV-20261126-2301', image: img('internship-python-full-stack'), pdf: pdf('internship-python-full-stack') },
  { id: 'workshop-cloud-computing', category: 'Workshops & Certifications', title: 'Cloud Computing in Practice: From Architecture to Deployment', issuer: 'Inovate Solution Technology', date: '08 Aug 2026', status: 'Participation', description: 'Workshop participation certificate.', certId: 'IST-WS-2026-855513', image: img('workshop-cloud-computing'), pdf: pdf('workshop-cloud-computing') },
  { id: 'ashtra-2k26-paper-presentation', category: 'Paper Presentations', title: 'ASHTRA 2K26 – Paper Presentation', issuer: 'Karpagam Institute of Technology', date: '09 Apr 2026', status: 'Participation', description: 'Participated in Paper Presentation at ASHTRA 2K26, a National Level Symposium and Cultural Fest.', certId: '', image: img('ashtra-2k26-paper-presentation'), pdf: pdf('ashtra-2k26-paper-presentation') },
  { id: 'workshop-dive-into-ai', category: 'Workshops & Certifications', title: 'Dive into AI – Workshop (RGF 2026)', issuer: 'Rathinam Group of Institutions, Coimbatore', date: '03–07 Mar 2026', status: 'Participation', description: 'Actively participated in the "Dive into AI" workshop at Rathinam Grand Fest (RGF), India\'s Mega Techno-Cultural Fest.', certId: '', image: img('workshop-dive-into-ai'), pdf: '' },
  { id: 'ramanujan-level-1-chapter', category: 'Academic Competitions', title: 'Srinivasa Ramanujan Mathematical Competitions 2025–26 – Level 1 (Chapter Level)', issuer: 'Indian Society for Technical Education (ISTE), Tamilnadu Section', date: '24–25 Jan 2026', status: 'Participation', description: 'National Level competition, Level 1 (Chapter Level).', certId: '', image: img('ramanujan-level-1-chapter'), pdf: pdf('ramanujan-level-1-and-2') },
  { id: 'ramanujan-level-2-state', category: 'Academic Competitions', title: 'Srinivasa Ramanujan Mathematical Competitions 2025–26 – Level 2 (State Level)', issuer: 'Indian Society for Technical Education (ISTE), Tamilnadu Section', date: '14–15 Feb 2026', status: 'Participation', description: 'National Level competition, Level 2 (State Level).', certId: '', image: img('ramanujan-level-2-state'), pdf: pdf('ramanujan-level-1-and-2') },
]

export const hackathons = [
  { id: 'hacxlerate-2026-round-1', name: 'HacXLerate 2026 – Round 1', organizer: 'byteXL', date: '', venue: '', team: 'Hack Masters', problemStatement: 'AI-Powered Student Analytics and Success Platform', project: '', status: 'Participation (national-level hackathon)', certId: '', image: img('hacxlerate-2026-round-1'), pdf: pdf('hacxlerate-2026-round-1') },
  { id: 'xird-innovation-challenges-2026', name: 'Second National-Level Hackathon – Innovation Challenges 2026', organizer: 'Xavier Institute for Research and Development (XIRD)', date: '18–19 Apr 2026', venue: '', team: '', problemStatement: '', idea: 'AI Development', project: '', status: 'Participation (presented an idea)', certId: 'XIRD-2603-H0042-1', image: img('xird-innovation-challenges-2026'), pdf: pdf('xird-innovation-challenges-2026') },
  { id: 'quantexa-24h-hackathon', name: 'Quantexa – 24 Hours Hackathon', organizer: 'HackHere', date: '19–20 Sep 2026', venue: 'SNS Innovation Hub, Coimbatore', team: '', problemStatement: '', project: '', status: 'Participant', certId: '', image: img('quantexa-24h-hackathon'), pdf: pdf('quantexa-24h-hackathon') },
]

export const config = {
  name: 'Selvamuthu V',
  role: 'Aspiring Full Stack Developer',
  tagline: 'B.Tech IT Student | Aspiring Full Stack Developer | Fast Learner | Always Ready to Learn & Build',
  intro: 'Turning ideas into innovative digital experiences with code, creativity and passion.',
  about:
    "I'm Selvamuthu V, a B.Tech Information Technology student at Excel Engineering College with a strong interest in Full Stack Development. I have basic knowledge of Java, Python, and web technologies. I enjoy building practical projects, exploring new technologies, and continuously improving my development skills. My goal is to become a Full Stack Developer and gain practical industry experience.",
  photo: '/images/profile.png',
  resume: '/resume/Selvamuthu_V_Resume.pdf', // put your PDF in public/resume/ with this name
  education: {
    degree: 'Bachelor of Technology (B.Tech), Information Technology',
    school: 'Excel Engineering College',
    years: 'First Year CGPA: 8.1',
    place: 'Komarapalayam, Tamil Nadu, India',
  },
  email: 'gvselvamuthu@gmail.com',
  phone: '',
  location: 'Near Kanchipuram, Tamil Nadu, India',
  languages: ['Tamil', 'English'],
  socials: {
    github: 'https://github.com/gvselvamuthu-tech',
    linkedin: 'https://www.linkedin.com/in/gvselvamuthu-it',
    youtube: '',
    x: '',
    instagram: '',
  },
  stats: [
    { value: projects.length, label: 'Projects' },
    { value: certificates.length, label: 'Certificates' },
    { value: hackathons.length, label: 'Hackathons' },
  ],
  features: [
    ['code', 'Clean Code', 'Write better, build better'],
    ['rocket', 'Innovative Solutions', 'Turn ideas into reality'],
    ['trophy', 'Continuous Learner', 'Always learning, always growing'],
    ['heart', 'Passionate Developer', 'Code with heart'],
  ],
  // Level: Basic / Beginner for all (existing UI renders skill names as tags without percentages).
  skills: {
    'Programming Languages': [{ n: 'Java', level: 'Basic / Beginner' }, { n: 'Python', level: 'Basic / Beginner' }],
    'Frontend Development': [{ n: 'HTML', level: 'Basic / Beginner' }, { n: 'CSS', level: 'Basic / Beginner' }, { n: 'JavaScript', level: 'Basic / Beginner' }, { n: 'Bootstrap', level: 'Basic / Beginner' }],
    'Backend Development': [{ n: 'Java Spring Boot', level: 'Basic / Beginner' }, { n: 'Python Flask', level: 'Basic / Beginner' }, { n: 'Node.js', level: 'Basic / Beginner' }, { n: 'Express.js', level: 'Basic / Beginner' }],
    Database: [{ n: 'MySQL', level: 'Basic / Beginner' }, { n: 'MongoDB', level: 'Basic / Beginner' }],
    'AI & Machine Learning': [{ n: 'Scikit-learn (Basic)', level: 'Basic / Beginner' }, { n: 'OpenCV', level: 'Basic / Beginner' }, { n: 'Tesseract OCR', level: 'Basic / Beginner' }],
    'Development Tools': [{ n: 'Visual Studio Code', level: 'Basic / Beginner' }, { n: 'Git', level: 'Basic / Beginner' }, { n: 'GitHub', level: 'Basic / Beginner' }, { n: 'Antigravity', level: 'Basic / Beginner' }],
  },
  projects,
  certificates,
  hackathons,
}
