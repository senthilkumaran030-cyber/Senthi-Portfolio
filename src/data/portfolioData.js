export const PROFILE = {
  name: 'Senthil Kumaran M',
  initials: 'SK',
  subtitle: 'Aspiring Software Developer | AI Enthusiast | 3D Designer',
  tagline: 'Turning Ideas into Digital Reality.',
  description:
    'I transform creative ideas into innovative digital experiences through technology, design, and artificial intelligence.',
  profileImage: '/images/profile.jpg',
  resumeUrl: '/Senthil_Kumaran_M_Resume.pdf',
  resumeFileName: 'Senthil_Kumaran_M_Resume.pdf',
  email: 'senthilkumaranpradhi030@gmail.com',
  linkedin: 'https://www.linkedin.com/in/senthil-kumaran-m-715a0a41a',
  github: 'https://github.com/senthilkumaran030-cyber',
  location: 'Coimbatore, Tamil Nadu, India',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_INTERESTS = [
  {
    title: 'Software Development',
    description:
      'Building reliable, cleanly structured software applications while strengthening foundations in Python, Java, and C.',
    icon: 'Code2',
    accent: 'from-violet-500/20 to-indigo-500/10',
  },
  {
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring intelligent systems, predictive modeling, and unsupervised clustering to solve real-world problems.',
    icon: 'BrainCircuit',
    accent: 'from-cyan-500/20 to-violet-500/10',
  },
  {
    title: 'Web Development',
    description:
      'Crafting responsive, futuristic web interfaces using HTML, CSS, JavaScript, React, and modern UI patterns.',
    icon: 'Globe',
    accent: 'from-fuchsia-500/20 to-purple-500/10',
  },
  {
    title: 'Data Analytics',
    description:
      'Transforming raw datasets into meaningful insights and visual patterns using Pandas and analytical workflows.',
    icon: 'BarChart3',
    accent: 'from-sky-500/20 to-blue-500/10',
  },
  {
    title: '3D Design & Visualization',
    description:
      'Sculpting, shading, and lighting immersive 3D scenes, hard-surface concepts, and AR/VR visuals in Blender.',
    icon: 'Box',
    accent: 'from-purple-500/20 to-cyan-500/10',
  },
  {
    title: 'Video Editor',
    description:
      'Producing dynamic visual edits, motion graphics, and seamless pacing using Alight Motion and CapCut.',
    icon: 'Clapperboard',
    accent: 'from-blue-500/20 to-fuchsia-500/10',
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core algorithmic & language foundations',
    skills: [
      { name: 'Python', levelLabel: 'Basic', percent: 68, tag: 'Scripting & AI' },
      { name: 'Java', levelLabel: 'Basic', percent: 60, tag: 'OOP Foundations' },
      { name: 'C', levelLabel: 'Basic', percent: 62, tag: 'Core Logic' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    description: 'Modern responsive frontend interfaces',
    skills: [
      { name: 'HTML', levelLabel: 'Proficient', percent: 85, tag: 'Semantic Markup' },
      { name: 'CSS', levelLabel: 'Basic', percent: 72, tag: 'Responsive Styling' },
      { name: 'JavaScript', levelLabel: 'Basic', percent: 65, tag: 'ES6+ Interactivity' },
      { name: 'React', levelLabel: 'Basic', percent: 64, tag: 'Component UI' },
    ],
  },
  {
    id: 'ai-data',
    label: 'AI & Data',
    description: 'Intelligent models & analytical insight',
    skills: [
      { name: 'Artificial Intelligence', levelLabel: 'Enthusiast', percent: 78, tag: 'GenAI & Vision' },
      { name: 'Machine Learning', levelLabel: 'Intermediate', percent: 74, tag: 'Clustering & Models' },
      { name: 'Data Analytics', levelLabel: 'Intermediate', percent: 76, tag: 'Pattern Discovery' },
      { name: 'Pandas', levelLabel: 'Intermediate', percent: 75, tag: 'Data Manipulation' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Development, cloud & creative suite',
    skills: [
      { name: 'VS Code', levelLabel: 'Daily Driver', percent: 88, tag: 'IDE' },
      { name: 'Git', levelLabel: 'Proficient', percent: 75, tag: 'Version Control' },
      { name: 'GitHub', levelLabel: 'Proficient', percent: 78, tag: 'Collaboration' },
      { name: 'Firebase', levelLabel: 'Intermediate', percent: 72, tag: 'Auth & Cloud DB' },
      { name: 'Antigravity', levelLabel: 'Active User', percent: 82, tag: 'AI Dev Workflow' },
      { name: 'Blender', levelLabel: 'Creative Tool', percent: 80, tag: '3D Modeling & Render' },
      { name: 'Alight Motion', levelLabel: 'Creative Tool', percent: 84, tag: 'Motion Graphics' },
      { name: 'CapCut', levelLabel: 'Creative Tool', percent: 86, tag: 'Video Editing' },
    ],
  },
  {
    id: 'creative',
    label: 'Creative Skills',
    description: 'Visual storytelling & spatial design',
    skills: [
      { name: '3D Design', levelLabel: 'Blender & AR/VR', percent: 82, tag: 'Modeling & Lighting' },
      { name: 'UI/UX Design', levelLabel: 'Modern Dark UI', percent: 78, tag: 'Wireframes & Glass UI' },
      { name: 'Video Editing', levelLabel: 'Motion & Cuts', percent: 85, tag: 'Reels & Showcases' },
    ],
  },
]

export const PROJECTS = [
  {
    id: 'vault-iq',
    title: 'VAULT IQ',
    subtitle: 'Personal Finance Tracker',
    description:
      'A smart personal finance tracker designed to help users monitor expenses, categorize budgets, visualize spending trends, and build disciplined saving habits through an intuitive dark-mode interface.',
    highlights: [
      'Real-time expense categorization and monthly budget tracking',
      'Clean visual analytics for cash flow and savings goals',
      'Cloud-ready data persistence with responsive UI',
    ],
    image: '/images/projects/vault-iq.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Firebase'],
    githubUrl: 'https://github.com/senthilkumaran030-cyber',
    category: 'Web & FinTech',
  },
  {
    id: 'attend-ai',
    title: 'ATTEND AI',
    subtitle: 'Attendance Verification',
    description:
      'An AI-assisted attendance verification system built to streamline classroom and organization check-ins with automated identity verification, reducing manual proxy errors and saving administrative time.',
    highlights: [
      'Automated biometric/AI verification pipeline for accurate check-ins',
      'Structured attendance logs with quick verification status',
      'Designed for scalable campus and team workflows',
    ],
    image: '/images/projects/attend-ai.jpg',
    technologies: ['Python', 'Artificial Intelligence', 'Machine Learning', 'Data Analytics'],
    githubUrl: 'https://github.com/senthilkumaran030-cyber',
    category: 'AI & Computer Vision',
  },
]

export const CERTIFICATIONS = [
  {
    id: 1,
    title: 'AWS Cloud Virtual Internship',
    issuer: 'EduSkills',
    category: 'Cloud & Security',
    type: 'Virtual Internship',
    description:
      'Hands-on cloud architecture fundamentals, core AWS services, deployment workflows, and cloud security principles.',
  },
  {
    id: 2,
    title: 'AI-ML Virtual Internship',
    issuer: 'EduSkills',
    category: 'AI & Data',
    type: 'Virtual Internship',
    description:
      'Practical machine learning lifecycle training covering supervised/unsupervised modeling and AI pipeline workflows.',
  },
  {
    id: 3,
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    category: 'AI & Data',
    type: 'Certification',
    description:
      'Applied Generative AI workflows, prompt engineering strategies, and productivity-focused AI system building.',
  },
  {
    id: 4,
    title: 'Information Security Analyst',
    issuer: 'Skill India',
    category: 'Cloud & Security',
    type: 'Skill Certification',
    description:
      'Foundational cybersecurity principles, threat assessment, data protection, and information security best practices.',
  },
  {
    id: 5,
    title: 'Industrial Metaverse using AR/VR',
    issuer: 'Naan Mudhalvan (Government)',
    category: '3D & Emerging Tech',
    type: 'Government Program',
    description:
      'Immersive 3D visualization, spatial design concepts, and industrial AR/VR metaverse applications.',
  },
  {
    id: 6,
    title: 'Technomind (National Level Technical Project Exhibition)',
    issuer: 'Karpagam Institute of Technology',
    category: 'Competitions & Workshops',
    type: 'National Exhibition',
    description:
      'Presented innovative technical project work at a national-level intercollegiate engineering exhibition.',
  },
  {
    id: 7,
    title: 'JavaScript ES6 with AI',
    issuer: 'Unstop',
    category: 'AI & Data',
    type: 'Technical Certification',
    description:
      'Modern ES6+ JavaScript fundamentals paired with AI-assisted development and interactive web logic.',
  },
  {
    id: 8,
    title: 'Prompt2Poster',
    issuer: 'Unstop',
    category: 'Competitions & Workshops',
    type: 'Challenge',
    description:
      'Creative AI prompting and visual composition challenge combining generative concepts with clean graphic design.',
  },
  {
    id: 9,
    title: "India's Biggest Cloud Quiz",
    issuer: 'Cloud Junction',
    category: 'Cloud & Security',
    type: 'Competition',
    description:
      'Tested cloud computing concepts, virtualization, and distributed infrastructure knowledge at national scale.',
  },
  {
    id: 10,
    title: 'Advanced Techniques Smart Phone',
    issuer: 'Sankara Polytechnic College',
    category: 'Competitions & Workshops',
    type: 'Technical Workshop',
    description:
      'Specialized hardware diagnostics, mobile architecture, and smartphone servicing techniques workshop.',
  },
  {
    id: 11,
    title: 'IoT Workshop',
    issuer: 'Ranganathar College',
    category: '3D & Emerging Tech',
    type: 'Hands-on Workshop',
    description:
      'Explored microcontroller interfacing, sensor data acquisition, and connected Internet of Things prototypes.',
  },
  {
    id: 12,
    title: 'PC Hardware and Networking',
    issuer: 'Government Directorate of Technical Education',
    category: 'Cloud & Security',
    type: 'Certification',
    description:
      'Computer hardware assembly, system troubleshooting, LAN configuration, and core networking protocols.',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'cyber-core',
    title: 'Obsidian Neural Core',
    category: '3D Design · Blender',
    image: '/images/gallery/cyber-core-3d.jpg',
    description:
      'Hard-surface & procedural lighting study exploring subsurface scattering, brushed titanium shaders, and volumetric neon filaments.',
    tools: ['Blender', 'Cycles Render', 'Color Grading'],
  },
  {
    id: 'metaverse-pavilion',
    title: 'Industrial Metaverse Portal',
    category: 'AR/VR Spatial Concept',
    image: '/images/gallery/metaverse-portal.jpg',
    description:
      'Architectural 3D visualization inspired by Industrial Metaverse AR/VR environments with holographic grids and atmospheric rim lights.',
    tools: ['Blender', 'Spatial UI', 'Lighting'],
  },
  {
    id: 'neural-prism',
    title: 'Chromatic Dispersion Prism',
    category: 'Motion & Visual Art',
    image: '/images/gallery/neural-prism.jpg',
    description:
      'Raytraced glassmorphism light-dispersion study blending electric purple and neon blue caustics for dark-mode visual storytelling.',
    tools: ['3D Shading', 'Alight Motion', 'CapCut'],
  },
]

// Easily editable Education entries — update details, CGPA, or highlights anytime.
export const EDUCATION = [
  {
    id: 'btech-ai-ds',
    year: '2025 – 2028',
    status: 'Pursuing',
    college: 'Adithya Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    department: 'Engineering — Artificial Intelligence and Data Science',
    highlights: [
      'Focusing on Artificial Intelligence, Machine Learning, Data Analytics, and Software Engineering.',
      'Building real-world AI & full-stack projects alongside creative 3D visualization.',
    ],
  },
  {
    id: 'diploma-cse',
    year: '2021 – 2024',
    status: 'Completed',
    college: 'Sankara Polytechnic College',
    degree: 'Diploma',
    department: 'Computer Science Engineering',
    highlights: [
      'Built strong foundations in C, Java, Python, web technologies, PC hardware, and networking.',
      'Completed technical workshops including IoT and Advanced Smartphone Techniques.',
    ],
  },
]
