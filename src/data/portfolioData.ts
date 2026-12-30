export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  techTags: string[];
  githubUrl: string;
  isGithubPlaceholder: boolean;
  liveDemoUrl: string;
  isDemoPlaceholder: boolean;
  thumbnailType:
    | 'healthcare-dashboard'
    | 'velocity-sports'
    | 'sales-warehouse'
    | 'jarvis-assistant';
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  duration: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroupItem {
  category: string;
  iconKey: 'code' | 'globe' | 'chart' | 'database' | 'wrench';
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  type: 'degree' | 'intermediate' | 'school';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  certificateImageUrl: string;
  verificationUrl: string;
  isPlaceholder: boolean;
}

export const PORTFOLIO_DATA = {
  profile: {
    brandMark: 'AK.',
    fullName: 'Adithya Kuppannagari',
    greeting: "HELLO, I'M",
    headline: 'AI & Data Science Student | Aspiring Data Analyst | Machine Learning Enthusiast',
    animatedFocus: ['Data Analytics', 'Machine Learning', 'Python Development'],
    description:
      'Computer Science Engineering student specializing in Artificial Intelligence and Data Science, passionate about transforming raw data into meaningful insights and developing intelligent technology solutions.',
    resumeUrl: '/Adithya_Kuppannagari_Resume.pdf',
    resumeFileName: 'Adithya_Kuppannagari_Resume.pdf',
    // Optional: place a portrait at public/profile.jpg and set profileImageUrl to '/profile.jpg'
    profileImageUrl: '' as string,
    email: 'adithyakgkm@gmail.com',
    phone: '+91 88856 07150',
    location: 'Chennai, Tamil Nadu, India',
    socials: {
      linkedin: {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/kuppannagari-adithya-507103319',
        isPlaceholder: false,
      },
      github: {
        label: 'GitHub',
        url: 'https://github.com/kuppanagariadithya-boop',
        isPlaceholder: false,
      },
      leetcode: {
        label: 'LeetCode',
        // Editable placeholder: replace with your LeetCode profile URL (e.g., https://leetcode.com/u/your-handle/)
        url: 'https://leetcode.com/',
        isPlaceholder: true,
      },
    },
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      "I'm Adithya Kuppannagari, an Artificial Intelligence and Data Science engineering student at Dhanalakshmi College of Engineering, Chennai.",
      'I have hands-on experience in Python, SQL, MS Excel, Data Analysis, and Machine Learning through internships and academic projects.',
      "I enjoy exploring data, identifying meaningful patterns, developing analytical solutions, and building practical applications. I'm continuously improving my technical and problem-solving skills to contribute to real-world technology projects.",
    ],
    keyInterests: [
      'Exploratory Data Analysis',
      'Data Visualization',
      'Business Insights',
      'Machine Learning',
      'SQL & Data Modeling',
      'Practical Application Building',
    ],
  },

  experience: [
    {
      id: 'skillinfy-tech',
      position: 'Data Analytics Intern',
      company: 'Skillinfy Tech IT Solutions',
      duration: 'March 2026 – April 2026',
      bullets: [
        'Worked on data collection, cleaning, and preprocessing using Python and MS Excel.',
        'Performed exploratory data analysis to extract insights and support business decision-making.',
        'Created visualizations and reports to present key findings to stakeholders.',
      ],
      tags: ['Python', 'MS Excel', 'Exploratory Data Analysis', 'Data Visualization'],
    },
    {
      id: 'cognifyz-technology',
      position: 'Machine Learning Intern',
      company: 'Cognifyz Technology',
      duration: 'January 2026 – February 2026',
      bullets: [
        'Gained practical exposure to machine learning concepts and industry-standard tools.',
        'Performed data preprocessing, feature engineering, and model training.',
        'Evaluated model performance using appropriate metrics and visualized results.',
      ],
      tags: ['Machine Learning', 'Data Preprocessing', 'Feature Engineering', 'Model Evaluation'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: 'healthcare-analytics-dashboard',
      number: '01',
      title: 'Healthcare Analytics Dashboard',
      category: 'Data Analytics',
      description:
        'Developed an interactive dashboard to analyze and visualize healthcare data such as patient records and hospital trends.',
      features: [
        'Interactive data filters.',
        'Key performance charts.',
        'Healthcare insights.',
        'Data-driven decision support.',
      ],
      techTags: ['Data Analytics', 'Data Visualization', 'Business Insights'],
      // Editable placeholder: add specific project repository URL when published
      githubUrl: '',
      isGithubPlaceholder: true,
      liveDemoUrl: '',
      isDemoPlaceholder: true,
      thumbnailType: 'healthcare-dashboard',
    },
    {
      id: 'velocity-sports-gears',
      number: '02',
      title: 'Velocity Sports & Gears',
      category: 'Web Development',
      description:
        'Developed a responsive sports e-commerce website with product categories, brand filters, pricing, ratings, and size options.',
      features: [
        'Product categories.',
        'Brand filtering.',
        'Product details.',
        'Add to Cart functionality.',
      ],
      techTags: ['HTML', 'CSS', 'Responsive Design'],
      // Editable placeholder: add specific project repository URL when published
      githubUrl: '',
      isGithubPlaceholder: true,
      liveDemoUrl: '',
      isDemoPlaceholder: true,
      thumbnailType: 'velocity-sports',
    },
    {
      id: 'sales-data-warehouse',
      number: '03',
      title: 'Sales Data Warehouse',
      category: 'Data Modeling & SQL',
      description:
        'Built a star schema with one fact table and three dimension tables (customer, product, date) from raw sales data.',
      features: [
        'Data cleaning.',
        'Duplicate removal.',
        'Text standardization.',
        'Missing-value record logging.',
        'Star schema architecture.',
      ],
      techTags: ['SQL', 'Star Schema', 'Data Cleaning'],
      // Editable placeholder: add specific project repository URL when published
      githubUrl: '',
      isGithubPlaceholder: true,
      liveDemoUrl: '',
      isDemoPlaceholder: true,
      thumbnailType: 'sales-warehouse',
    },
    {
      id: 'jarvis-ai-assistance',
      number: '04',
      title: 'Jarvis AI Assistance',
      category: 'AI & NLP',
      description:
        'Built an intelligent assistant capable of answering queries using Natural Language Processing (NLP).',
      features: [
        'Intelligent query answering.',
        'Python implementation.',
        'AI and NLP libraries.',
        'Automation libraries.',
      ],
      techTags: ['Python', 'NLP', 'AI Libraries', 'Automation'],
      // Editable placeholder: add specific project repository URL when published
      githubUrl: '',
      isGithubPlaceholder: true,
      liveDemoUrl: '',
      isDemoPlaceholder: true,
      thumbnailType: 'jarvis-assistant',
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      category: 'Programming Languages',
      iconKey: 'code',
      subtitle: 'Core languages for analytical scripting and application logic.',
      skills: ['Python', 'Java'],
    },
    {
      category: 'Web Development',
      iconKey: 'globe',
      subtitle: 'Clean, structured, responsive front-end page foundations.',
      skills: ['HTML', 'CSS'],
    },
    {
      category: 'Data & Analytics',
      iconKey: 'chart',
      subtitle: 'Turning raw datasets into structured trends and clear findings.',
      skills: ['Exploratory Data Analysis', 'Data Visualization', 'Business Insights'],
    },
    {
      category: 'Databases',
      iconKey: 'database',
      subtitle: 'Querying, structuring, and organizing relational data.',
      skills: ['SQL'],
    },
    {
      category: 'Tools & Platforms',
      iconKey: 'wrench',
      subtitle: 'Development, version control, reporting, and design tools.',
      skills: ['Git', 'GitHub', 'Visual Studio Code', 'Canva', 'MS Excel', 'Power BI'],
    },
  ] satisfies SkillGroupItem[],

  education: [
    {
      id: 'btech-dce',
      degree: 'B.Tech Artificial Intelligence and Data Science',
      institution: 'Dhanalakshmi College of Engineering, Chennai',
      duration: '2023 – Present',
      type: 'degree',
    },
    {
      id: 'intermediate-vowel',
      degree: 'Intermediate (MPC)',
      institution: 'Vowel Junior College, Nellore',
      duration: '2021 – 2023',
      type: 'intermediate',
    },
    {
      id: 'ssc-vowel',
      degree: 'SSC',
      institution: 'Vowel English Medium High School, Nellore',
      duration: '2020 – 2021',
      type: 'school',
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: 'cert-mongodb',
      title: 'MongoDB',
      issuer: 'Udemy',
      // Editable placeholder: add certificate image path (e.g. '/certs/mongodb.png') or verification URL
      certificateImageUrl: '',
      verificationUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'cert-data-analytics',
      title: 'Data Analytics',
      issuer: 'SkillInfyTech IT Solutions',
      certificateImageUrl: '',
      verificationUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'cert-ibm-sql',
      title: 'SQL and Relational Database 101',
      issuer: 'IBM Developer Skills Network',
      certificateImageUrl: '',
      verificationUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'cert-snowflake',
      title: 'Introduction to Data Modeling',
      issuer: 'Snowflake',
      certificateImageUrl: '',
      verificationUrl: '',
      isPlaceholder: true,
    },
  ] satisfies CertificationItem[],

  contact: {
    heading: "Let's Connect & Build Something Great",
    description:
      "I'm always interested in learning, collaborating, and exploring new opportunities in technology.",
  },
};
