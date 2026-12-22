
export const profile = {
  name: 'Vikas Nanasaheb Lagad',
  initials: 'VNL',
  role: 'Software Engineer',
  email: 'vikasilagad451@gmail.com',
  phone: '+91-93223-48215',
  githubUsername: 'VikasL-2004',
  linkedinName: 'Vikas Lagad',
  linkedinUrl: '',
  location: 'Maharashtra, India',
  graduationYear: '2026',
  status: 'Fresher',
  portrait: '',
  summary: 'I’m an early-career software engineer with a background in Computer Science and Design Engineering and an interest in building responsive web applications.',
  bio: 'I enjoy turning an idea into something people can use, from the first layout to the last keyboard interaction. My focus is on fast, accessible interfaces with a little personality.',
resumePdf: `${import.meta.env.BASE_URL}Vikas_Resume.pdf`,}

export const profileFacts = [
  { label: 'Location', value: profile.location },
  { label: 'Graduation year', value: profile.graduationYear },
  { label: 'Professional status', value: profile.status },
]

export const skills = [
  'React',
  'JavaScript',
  'HTML & CSS',
  'Tailwind CSS',
  'Responsive Design',
  'Git',
]

export const education = [
  {
    id: 'engineering',
    title: 'Bachelor of Engineering',
    specialization: 'Computer Science and Design Engineering',
    institution: 'New Horizon Institute of Technology and Management, Thane',
    period: '2022–2026',
    resultLabel: 'CGPA',
    result: '7.58',
  },
  {
    id: 'class-xii',
    title: 'Class XII',
    institution: 'Maharashtra State Board',
    medium: 'English Medium',
    period: '2022',
    resultLabel: 'Percentage',
    result: '65.5%',
  },
  {
    id: 'class-x',
    title: 'Class X',
    institution: 'Maharashtra State Board',
    medium: 'English Medium',
    period: '2020',
    resultLabel: 'Percentage',
    result: '85.4%',
  },
]

export const certifications = [
  {
    title: 'Introduction to Software Engineering Job Simulation',
    issuer: 'Commonwealth Bank · Forage',
    link: 'https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/wJMjCSKFhuj97x6F3_2sNmYuurxgpFYawco_hSr4ypLeSe3b59Mro_1791192811402_completion_certificate.pdf',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Developer Professional',
    issuer: 'Oracle',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=C2CDAB497B655FA3DC86D5D8B05D940D8A683EEFEF9144137D107BC6BC02B7F0',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
    issuer: 'Oracle',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=87BE79BAA20341136A0A39853FC7B67D6C3B321C3F3FCBC04FD9A2CC8C02512D',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Application Integration Professional',
    issuer: 'Oracle',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=D92BC1FE7F6216CDDA214425E427E0F7C3016D6A94D32A317ABAE0A7E583CCC2',
  },
  {
    title: 'SQL and Relational Databases 101',
    issuer: 'IBM SkillsBuild',
    link: 'https://courses.skillsbuild.skillsnetwork.site/certificates/424b928f27144058bfa269ab7cec6404',
  },
  {
    title: 'Software Test Engineer',
    issuer: 'Skill India (N.S.D.C.)',
    link: '',
  },
]

export const recognitions = [
  {
    title: 'Winner — First Place',
    issuer: 'Innovate X Hackathon 2025',
  },
  {
    title: 'Finalist',
    issuer: 'SPIT College Frontend Hackathon 2024',
  },
  {
    title: 'StudyVerse: An AI-Powered Learning and Study Companion',
    issuer: 'IRE Journals · Vol. 9, Issue 9 · Pages 3266–3268 · Published April 3, 2026',
    link: 'https://www.irejournals.com/paper-details/1715798',
  },
]

export const projects = [
  {
    id: 'orbit',
    name: 'Study-Verse',
    category: 'Web Apps',
    accent: '#6438ac',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    description: 'StudyVerse is a premium, AI-driven educational platform designed to help students master any topic in minutes.',
    detail: 'specialized archetypes, interactive tools, and automated study paths, its the only tool you need to ace your exams. StudyVerse is designed to be intuitive and user-friendly, making it easy for students to navigate and find the resources they need.',
  },
  /*{
    id: 'studio',
    name: 'Studio North',
    category: 'UI Concepts',
    accent: '#91462c',
    tags: ['React', 'CSS', 'Responsive UI'],
    description: 'An editorial landing page concept for an independent design studio with a bold point of view.',
    detail: 'Studio North pairs warm colors, oversized typography, and simple graphic shapes. The responsive layout lets the studio’s message take center stage without clutter.',
  },*/
  {
    id: 'focus',
    name: 'PDF Summarizer',
    category: 'Web Apps',
    accent: '#26664b',
    tags: ['React', 'JavaScript', 'CSS'],
    description: 'A chatbot that allows you to upload multiple PDF files and interact with them by asking questions.',
    detail: 'The system is built using RAG (Retrieval-Augmented Generation) with LangChain, FAISS as the vector database, and a simple Streamlit interface.',
    link: 'https://github.com/VikasL-2004/ChatBot-with-Multiple-PDFs',
  },
  {
  id: 'ledger',
  name: 'TextUtil',
  category: 'Web Apps',
  accent: '#22558d',
  tags: ['Text Editor', 'Text Preview', 'Text Manipulation'],
  description: 'A personal finance dashboard template for tracking spending and monthly budgets.',
  detail: ' It offers features like uppercase/lowercase conversion, extra space removal, text copying, word and character counting, and reading time estimation. Includes a responsive interface with dark/light mode and customizable themes for a smooth user experience.',
  link: 'https://vikasl-2004.github.io/React-TextUtil/',
},
  {
    id: 'haven',
    name: 'MY-Portfolio',
    category: 'UI Concepts',
    accent: '#864320',
    tags: ['React', 'JavaScript', 'Responsive UI'],
    description: 'A passionate Software Engineer and 2026 Computer Science graduate skilled in Java, React.js, and JavaScript.',
    detail: 'I build responsive web applications and practical solutions using modern technologies.Explore my projects, technical skills, certifications, and achievements.',
    //link: 'https://vikasl-2004.github.io/React-TextUtil/'
  },
  {
    id: 'skillpath',
    name: 'Code Hub',
    category: 'Web Apps',
    accent: '#6540a1',
    tags: ['Learning UI', 'Progress', 'Course Cards'],
    description: 'Code Hub is an advanced, AI-powered interactive learning and coding platform designed to help developers master programming languages through a hands-on, guided experience.',
    detail: 'A powerful online coding platform that supports 20+ programming languages with instant code execution and a Monaco-based editor.AI-powered assistant for debugging, code explanations, and suggestions, along with real-time output and error handling.',
    link: 'https://github.com/VikasL-2004/code-hub',
  },
  /*{
    id: 'trail',
    name: 'Trail Atlas',
    category: 'UI Concepts',
    accent: '#2b624d',
    tags: ['Travel UI', 'Maps', 'Editorial Layout'],
    description: 'A trail discovery template for comparing routes before a weekend hike.',
    detail: 'The preview pairs a stylized route map with a short route summary. Distance, duration, and difficulty sit near the map so visitors can compare options quickly.',
  }*/,
  {
    id: 'sprint',
    name: 'Habit-Tracker',
    category: 'Web Apps',
    accent: '#983a60',
    tags: ['Kanban', 'Task Management', 'Dashboard'],
    description: 'Build lasting habits, track your progress, and unlock your potential with intelligent insights and gamification.',
    detail: 'It combines a beautiful UI with powerful features like streak tracking, analytics, badges, weekly reports, and a calendar view — all wrapped in a responsive, dark-mode-ready design.',
    link: 'https://github.com/VikasL-2004/Habit-Tracker',


  },
]
