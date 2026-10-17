import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaDatabase, FaRobot, FaSearch, FaShieldAlt, FaShoppingBag, FaNodeJs, FaBrain, FaChartLine } from 'react-icons/fa'
import { SiCodechef, SiCodeforces, SiLeetcode } from 'react-icons/si'

import profileImg from './profile.png'

export const assets = {
  profileImg,
}

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: 'Innovative',
    description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
    color: 'text-purple',
  },
  {
    icon: FaPaintBrush,
    title: 'Design Oriented',
    description: 'Beautiful design and user experience are at the heart of everything I create.',
    color: 'text-pink',
  },
  {
    icon: FaCode,
    title: 'Clean Code',
    description: 'I write maintainable, efficient code following best practices and modern patterns.',
    color: 'text-purple',
  },
]

export const skills = [
  {
    title: 'Machine Learning',
    icon: FaBrain,
    description: 'Building practical ML workflows from clean data and feature engineering to model evaluation.',
    tags: ['Python', 'NumPy', 'pandas', 'scikit-learn', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    title: 'Data Analysis & AI',
    icon: FaChartLine,
    description: 'Exploring data, communicating insights, and applying AI tools to solve real-world problems.',
    tags: ['SQL', 'Matplotlib', 'Seaborn', 'EDA', 'XGBoost', 'Generative AI'],
  },
  {
    title: 'Development & Deployment',
    icon: FaServer,
    description: 'Using a focused full-stack toolkit to package ML projects into accessible applications.',
    tags: ['React.js', 'Node.js', 'REST APIs', 'Streamlit', 'FastAPI', 'Git & GitHub'],
  },
]

export const projects = [
  {
    title: 'Axis AI',
    description: 'AI-powered career guidance platform with ATS resume analysis, personalized roadmaps, real-time AI chat, and mock interviews.',
    image: '/axis.avif',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Clerk', 'Gemini API'],
    icons: [FaRobot, FaReact, FaNodeJs],
    highlights: [
      'Engineered ATS-based resume analysis, roadmap generation, AI chat, and AI-driven mock interview workflows.',
      'Integrated Gemini API with prompt engineering, context-aware responses, and structured JSON parsing.',
      'Built a secure RESTful backend with JWT/Clerk authentication, session management, and MongoDB data handling.',
    ],
    demo: 'https://axis-ai-career.vercel.app/',
    code: 'https://github.com/anjalibind17/Axis-AI',
  },
  {
    title: 'DesiDeal',
    description: 'Scalable full-stack e-commerce platform with secure authentication, optimized product browsing, seller tools, and checkout workflows.',
    image: '/desi.webp',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Clerk', 'Inngest'],
    icons: [FaShoppingBag, FaReact, FaDatabase],
    highlights: [
      'Engineered product browsing, cart, checkout, and authentication flows for a full-stack shopping experience.',
      'Developed a Seller Dashboard for product management, inventory control, dynamic pricing, and order tracking.',
      'Implemented Inngest event workflows for order lifecycle automation, stock synchronization, and email notifications.',
    ],
    demo: 'https://desi-deal.vercel.app',
    code: 'https://github.com/anjalibind17/DesiDeal',
  },
  {
    title: 'Project Management',
    description: 'A project management web app for organizing tasks, tracking progress, and managing team workflows efficiently.',
    image: '/project.jpg',
    tech: ['React.js', 'Redux Toolkit', 'JavaScript', 'Tailwind CSS', 'Routing'],
    icons: [FaReact, FaServer, FaDatabase],
    highlights: [
      'Created task and project workflows for tracking work across different stages.',
      'Designed clean dashboards for project visibility, progress monitoring, and team coordination.',
      'Built reusable frontend and backend structure for scalable project features.',
    ],
    demo: 'https://project-management-dashboard-anjali.vercel.app/',
    code: 'https://github.com/anjalibind17/Project-Management-Dashboard',
  },
  {
    title: 'SearchImage',
    description: 'A simple image search web app using the Unsplash API with image preview, external open, and direct download support.',
    image: '/search.jpg',
    tech: ['HTML', 'CSS', 'JavaScript', 'Unsplash API'],
    icons: [FaSearch, FaRobot, FaReact],
    demo: 'https://search-image-peach.vercel.app',
    code: 'https://github.com/anjalibind17/SearchImage',
  },
  {
    title: 'Portfolio',
    description: 'A responsive personal portfolio website showcasing skills, projects, experience, and contact details with a polished UI.',
    image: '/port.jpg',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
    icons: [FaReact, FaPaintBrush, FaCode],
    highlights: [
      'Built a responsive portfolio layout with hero, skills, projects, experience, and contact sections.',
      'Added smooth animations and modern styling for a polished personal brand presentation.',
      'Structured project data and reusable components for easy future updates.',
    ],
    demo: 'https://anjali-b-portfolio.vercel.app/',
    code: 'https://github.com/anjalibind17/Portfolio',
  },
  {
    title: 'AI-Network-Intrusion-Detection',
    description: 'Cybersecurity project for detecting network intrusion patterns and analyzing malicious traffic with machine learning workflows.',
    image: '/intrusion.jpg',
    tech: ['Python', 'Machine Learning', 'Cybersecurity', 'Data Analysis'],
    icons: [FaShieldAlt, FaDatabase, FaCode],
    highlights: [
      'Built an intrusion detection workflow to classify suspicious network activity and security events.',
      'Processed network traffic data for model-ready features and threat pattern analysis.',
      'Focused on practical cybersecurity monitoring for abnormal connection and attack behavior.',
    ],
    demo: 'https://ai-network-intrusion-detection-vfgvzwebx87mi8g4ktgglq.streamlit.app/',
    code: 'https://github.com/anjalibind17/AI-Network-Intrusion-Detection',
  },
]

export const codingPlatforms = [
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    profile: 'https://leetcode.com/u/bind_anjali17/',
    handle: 'bind_anjali17',
    solved: 188,
    rating: 1640,
    rank: 823993,
    highlight: 'Track DSA problems, streaks, and contest progress.',
    stats: ['Problems Solved', 'Contest Rating', 'Global Rank'],
    color: 'text-yellow-400',
  },
  {
    name: 'CodeChef',
    icon: SiCodechef,
    profile: 'https://www.codechef.com/users/bindanjali98',
    handle: 'bindanjali98',
    solved: 246,
    rating: 1224,
    highestRating: 1503,
    highlight: 'Keep competitive programming ratings and contest records in one place.',
    stats: ['Stars', 'Rating', 'Best Rank'],
    color: 'text-orange-300',
  },
  {
    name: 'Codeforces',
    icon: SiCodeforces,
    profile: 'https://codeforces.com/profile/anjalibind17',
    handle: 'anjalibind17',
    solved: 13,
    rating: 1044,
    maxRating: 1044,
    highlight: 'Show Codeforces handle, rating history, and regular practice growth.',
    stats: ['Current Rating', 'Max Rating', 'Problems Solved'],
    color: 'text-sky-300',
  },
]

export const workData = [
  {
    role: 'Cybersecurity Intern',
    company: 'Vodafone Idea Foundation',
    duration: 'Dec 2025 - Jan 2026',
    location: 'Remote',
    description: 'Worked on network traffic analysis and built an AI-based Network Intrusion Detection System prototype.',
    certificate: 'https://drive.google.com/file/d/1u-UIiDWMtotReoWAz9Wu1hOrJX7Pyj4n/view?usp=drive_link',
    project: 'https://ai-network-intrusion-detection-vfgvzwebx87mi8g4ktgglq.streamlit.app/',
    bullets: [
      'Analyzed network traffic patterns to identify vulnerabilities, suspicious activities, and unauthorized access attempts.',
      'Evaluated existing security protocols and controls to strengthen threat detection and mitigation strategies.',
      'Developed a prototype AI-based Network Intrusion Detection System (NIDS) to automate monitoring and enable early detection of potential threats.',
    ],
    color: 'purple',
  },
  {
    role: 'Open Source Contributor',
    company: 'GirlScript Summer of Code',
    duration: 'Aug 2025 - Oct 2025',
    location: 'Remote',
    description: 'Contributed to open-source projects by improving code, fixing issues, and collaborating through GitHub workflows.',
    certificate: '#',
    project: 'https://github.com/anjalibind17?tab=repositories',
    color: 'pink',
  },
]
