import { Project, SkillCategory } from './types';

export const PROFILE_BIO = "A computer engineer with a passion for artificial intelligence and automation. With a strong background in software development, I have implemented intelligent solutions and automated workflows. I am looking to leverage my technical skills and strong learning ability within an innovative team to contribute to challenging projects.";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Intelligent Reservation System for Dental Clinic',
    description: 'Developed a complete automation solution with n8n and the Gemini API, managing the entire appointment booking cycle: from the initial patient request to confirmation and reminders, thereby reducing administrative workload.',
    technologies: ['n8n', 'Gemini API', 'Automation', 'Webhooks'],
    category: 'AI Automation',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
    liveDemoUrl: '#'
  },
  {
    id: '2',
    title: 'Expert Conversational Agent (RAG)',
    description: 'Implemented an AI agent based on the RAG (Retrieval-Augmented Generation) architecture to query an internal knowledge base. Used Pinecone for indexing and fast vector search and Cohere to generate precise and contextual answers.',
    technologies: ['Python', 'RAG', 'Pinecone', 'Cohere', 'LLM'],
    category: 'AI Automation',
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '3',
    title: 'AI Content Engine for Social Media',
    description: 'Created an automated workflow with n8n to generate, schedule, and publish content on social media platforms, integrating language models for the creation of relevant text.',
    technologies: ['n8n', 'Generative AI', 'Social Media APIs', 'Automation'],
    category: 'AI Automation',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '4',
    title: 'Multimodal AI Assistant on WhatsApp',
    description: 'Designed a conversational assistant on WhatsApp via n8n, capable of understanding and processing multimodal requests (Audio, text, and images) to automate processes such as customer support or order taking.',
    technologies: ['n8n', 'WhatsApp Business API', 'Audio Processing', 'Computer Vision'],
    category: 'AI Automation',
    imageUrl: 'https://images.unsplash.com/photo-1611746347311-3e9236871c2d?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '5',
    title: 'Healthy Tracker Application with AI',
    description: 'Developed a "Healthy Tracker" application with a robust backend in Java Spring Boot. Integrated a YOLO computer vision model to analyze food photos, identify ingredients, calculate calories, and generate personalized recipes as well as exercise recommendations.',
    technologies: ['Java', 'Spring Boot', 'YOLO', 'Computer Vision'],
    category: 'Web Dev',
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '6',
    title: 'Flutter Food Detection Application',
    description: 'Developed a mobile application in Flutter integrating an image recognition model and an AI chatbot, allowing users to obtain instant nutritional information about their meals.',
    technologies: ['Flutter', 'Dart', 'Image Recognition', 'Mobile AI'],
    category: 'Mobile',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '7',
    title: 'Animal Adoption Platform',
    description: 'Created a complete web application with Django, allowing shelters to manage animal profiles and users to view and apply for adoptions online.',
    technologies: ['Django', 'Python', 'HTML/CSS', 'SQL'],
    category: 'Web Dev',
    imageUrl: 'https://images.unsplash.com/photo-1450778865369-0994ca87d276?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '8',
    title: 'Virtual Study Groups Application',
    description: 'Developed a collaborative platform in Java JEE for students, offering features for document sharing, discussion forums, and study session planning.',
    technologies: ['Java JEE', 'MVC', 'JSP', 'Servlets'],
    category: 'Web Dev',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  },
  {
    id: '9',
    title: 'E-commerce Site in ASP.NET',
    description: 'Built a full-stack e-commerce application with ASP.NET, including product management, user authentication, a shopping cart, and order processing.',
    technologies: ['ASP.NET', 'C#', 'SQL Server', 'Full-Stack'],
    category: 'Web Dev',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80',
    sourceCodeUrl: '#',
  }
];

export const FEATURED_PROJECT_IDS = ['1', '2', '3'];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages & Software Development',
    skills: [
      { name: 'Java', proficiency: 90 },
      { name: 'Python', proficiency: 95 },
      { name: 'JavaScript', proficiency: 85 },
      { name: 'React', proficiency: 90 },
      { name: 'Node.js', proficiency: 85 },
      { name: 'HTML/CSS', proficiency: 95 },
      { name: 'ASP.NET', proficiency: 75 },
      { name: 'Django', proficiency: 80 },
    ]
  },
  {
    category: 'Data Science & Machine Learning',
    skills: [
      { name: 'Data Analysis', proficiency: 85 },
      { name: 'Data Visualization', proficiency: 85 },
      { name: 'Machine Learning', proficiency: 85 },
      { name: 'RAG / LLMs', proficiency: 90 },
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PL/SQL', proficiency: 80 },
      { name: 'T-SQL', proficiency: 80 },
      { name: 'SQLite', proficiency: 85 },
      { name: 'MySQL', proficiency: 90 },
      { name: 'MongoDB', proficiency: 90 },
    ]
  },
  {
    category: 'Operating Systems & Tools',
    skills: [
      { name: 'Linux', proficiency: 85 },
      { name: 'Git', proficiency: 90 },
      { name: 'Postman', proficiency: 90 },
      { name: 'n8n', proficiency: 95 },
    ]
  },
  {
    category: 'Languages',
    skills: [
      { name: 'Arabic (Native)', proficiency: 100 },
      { name: 'French (Good professional proficiency)', proficiency: 85 },
      { name: 'English (Good professional proficiency)', proficiency: 85 },
    ]
  }
];

export const CONTACT_INFO = {
  email: 'fatima.ouali2002@gmail.com',
  phone: '+212 605518251',
  location: 'Casablanca, Morocco',
  linkedin: 'https://www.linkedin.com/in/fatima-ouali/',
  github: '#'
};

export const EXPERIENCE = [
  {
    company: 'Ark-x Talent Solutions',
    role: 'AI Automation Intern',
    duration: 'September 2025 – Present',
    description: [
      'Analyzed business needs and designed custom automation workflows with n8n to optimize internal processes.',
      'Integrated AI models (LLMs) and external APIs to automate complex tasks, from data extraction to report generation.',
      'Developed back-end components to ensure a smooth and robust integration between the company\'s various tools and platforms.'
    ]
  },
  {
    company: 'Suyula (EM300)',
    role: 'Full-Stack Developer Intern',
    duration: 'March 2025 – September 2025',
    description: [
      'Developed and maintained key features on a fintech platform using the MERN stack (MongoDB, Express.js, React, Node.js).',
      'Created interactive user interface components with React and developed secure RESTful APIs for investor data management.',
      'Actively participated in Agile ceremonies (sprints, stand-ups) to ensure continuous delivery of new functionalities and tool improvements.'
    ]
  },
  {
    company: 'MNY Goods & Services',
    role: 'Machine Learning Engineer Intern',
    duration: 'July 2024 – August 2024',
    description: [
      'Specialized in fine-tuning the large language model LLaMA for Java code generation specific to the company\'s needs.',
      'Prepared and processed datasets, and applied NLP and transfer learning techniques to significantly improve model precision.',
      'Evaluated model performance and optimized results to ensure the relevance and quality of the generated code.'
    ]
  },
  {
    company: 'Marsa Maroc',
    role: 'Full-Stack Developer Intern',
    duration: 'August 2023 – September 2023',
    description: [
      'Designed and developed a web application with Django to automate ship assignment and port resource management.',
      'Implemented business logic and database modeling to optimize real-time operations planning.',
      'Used Git for version control in a collaborative development environment following Agile principles.'
    ]
  },
  {
    company: 'DECOD Group',
    role: 'Java Web Developer Intern',
    duration: 'May 2021',
    description: [
      'Developed a complete school management website using Java JEE and respecting the MVC software architecture.',
      'Created a dynamic and responsive user interface, and developed server-side functionalities for student and course management.'
    ]
  }
];

export const EDUCATION = [
  {
    institution: 'Moroccan School of Engineering Sciences (EMSI)',
    degree: 'State Engineering Degree in Computer Science and Networks',
    year: '2022 – 2025',
    location: 'Casablanca, Morocco'
  },
  {
    institution: 'Technical High School Settat',
    degree: "Higher Technician's Certificate (BTS) in Information Systems Development",
    year: '2019 – 2021',
    location: 'Settat, Morocco'
  },
  {
    institution: 'El Fachtali High School',
    degree: "Baccalaureate in Life and Earth Sciences",
    year: '2018 – 2019',
    location: 'Casablanca, Morocco'
  }
];

export const CERTIFICATIONS = [
  'Data Science Program – ALX Africa',
  'Precision Medicine & Cloud Computing with AI/ML in Healthcare – ALX & Stanford University',
  'Python for Everybody – University of Michigan (Coursera)',
  'Java Programming – University of Pennsylvania (Coursera)',
  'Machine Learning – IBM (Coursera)',
  'Generative AI Foundations – Udacity',
  'Big Data with Spark and Hadoop – IBM',
  'AI Fundamentals – IBM SkillsBuild'
];

export const INTERESTS = ['Digital Design', 'Travel', 'Reading'];