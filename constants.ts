
import { User, Gig, Solution, UserRole, DiscussionPost } from './types';

// Generators for realistic data
const FIRST_NAMES = [
  "Aarav", "Vihaan", "Aditya", "Sai", "Arjun", "Rohan", "Priya", "Neha", "Ananya", "Diya", 
  "Isha", "Riya", "Kavya", "Saanvi", "Meera", "Zara", "Kabir", "Vivaan", "Reyansh", "Aryan", 
  "Ishaan", "Dhruv", "Vikram", "Anil", "Suresh", "Ramesh", "Sunita", "Anita", "Deepak", "Sanjay",
  "Manish", "Rahul", "Pooja", "Swati", "Nikhil", "Karan", "Simran", "Varun", "Siddharth", "Pranav"
];

const LAST_NAMES = [
  "Sharma", "Patel", "Verma", "Singh", "Kumar", "Gupta", "Malhotra", "Bhatia", "Saxena", "Reddy", 
  "Nair", "Iyer", "Chatterjee", "Sen", "Joshi", "Mehta", "Shah", "Agarwal", "Chopra", "Desai",
  "Kulkarni", "Rao", "Mishra", "Tiwari", "Das", "Mukherjee", "Banerjee", "Dutta", "Bose", "Ghosh"
];

const NICHES = [
  'NLP & Chatbots', 
  'Computer Vision', 
  'Voice AI', 
  'Generative Art', 
  'Fintech AI', 
  'Healthcare AI', 
  'Marketing Auto', 
  'Data Science'
];

const SKILL_SETS: Record<string, string[]> = {
  'NLP & Chatbots': ['Python', 'Dialogflow', 'LangChain', 'OpenAI', 'RAG'],
  'Computer Vision': ['PyTorch', 'YOLO', 'OpenCV', 'TensorFlow'],
  'Voice AI': ['VAPI', 'Twilio', 'Whisper', 'TTS', 'Python'],
  'Generative Art': ['Midjourney', 'Stable Diffusion', 'ComfyUI', 'Photoshop'],
  'Fintech AI': ['Predictive Modeling', 'Python', 'SQL', 'Fraud Detection'],
  'Healthcare AI': ['BioBERT', 'Medical Imaging', 'Compliance', 'Python'],
  'Marketing Auto': ['Zapier', 'Copy.ai', 'Make.com', 'HubSpot'],
  'Data Science': ['Pandas', 'Scikit-learn', 'Tableau', 'BigQuery']
};

const TOOLS_POOL = [
  'GPT-4 API', 'Midjourney V6', 'GitHub Copilot', 'Claude 3 Opus', 'Hugging Face Pro', 
  'Runway Gen-2', 'Vercel Pro', 'AWS Sagemaker', 'Google Vertex AI', 'Zapier Premium',
  'Notion AI', 'Adobe Firefly', 'Make.com Enterprise', 'ElevenLabs Pro'
];

const generateUsers = (count: number): User[] => {
  const users: User[] = [];

  // Hand-crafted top users (Indices 0-4 matching original mock data somewhat)
  const manualUsers: User[] = [
    {
      id: 'u1',
      name: 'Aarav Sharma',
      handle: '@aarav_ai',
      role: UserRole.FREELANCER,
      avatar: 'https://picsum.photos/seed/aarav/200/200',
      skills: ['Python', 'NLP', 'Chatbots', 'Dialogflow'],
      niche: 'NLP & Chatbots',
      rating: 4.98,
      completedJobs: 420,
      badge: 'Gold',
      hourlyRate: 1500,
      bio: 'Specializing in conversational AI, customer support automation, and Hindi/English NLP models.',
      tools: ['GPT-4 API', 'LangChain', 'Hugging Face Pro'],
      connectedClients: 85
    },
    {
      id: 'u2',
      name: 'TechFlow India',
      handle: '@techflow_in',
      role: UserRole.COMPANY,
      avatar: 'https://picsum.photos/seed/techflow/200/200',
      skills: ['Enterprise AI', 'Voice Agents', 'Salesforce'],
      niche: 'Voice AI',
      rating: 4.85,
      completedJobs: 156,
      badge: 'Silver',
      bio: 'Bangalore-based AI automation agency helping Indian SMEs scale with AI.',
      tools: ['VAPI', 'Twilio Enterprise', 'AWS Sagemaker'],
      connectedClients: 42
    },
    {
      id: 'u3',
      name: 'Priya Patel',
      handle: '@priya_prompts',
      role: UserRole.FREELANCER,
      avatar: 'https://picsum.photos/seed/priya/200/200',
      skills: ['Midjourney', 'Copywriting', 'Marketing Auto'],
      niche: 'Generative Art',
      rating: 4.92,
      completedJobs: 89,
      badge: 'Rising Star',
      hourlyRate: 1200,
      bio: 'Creative AI specialist. I build marketing bots and generate brand assets that convert.',
      tools: ['Midjourney V6', 'Runway Gen-2', 'Adobe Firefly'],
      connectedClients: 28
    },
    {
      id: 'u4',
      name: 'Vikram Singh',
      handle: '@vikram_ml',
      role: UserRole.FREELANCER,
      avatar: 'https://picsum.photos/seed/vikram/200/200',
      skills: ['TensorFlow', 'Fintech', 'OCR'],
      niche: 'Fintech AI',
      rating: 5.0,
      completedJobs: 210,
      badge: 'Gold',
      hourlyRate: 2500,
      bio: 'Ex-fintech engineer building robust financial AI agents for invoice processing and KYC.',
      tools: ['Google Vertex AI', 'Python', 'Tesseract OCR'],
      connectedClients: 60
    },
    {
      id: 'u5',
      name: 'Rohan Mehta',
      handle: '@rohan_voice',
      role: UserRole.FREELANCER,
      avatar: 'https://picsum.photos/seed/rohan/200/200',
      skills: ['Voice AI', 'VAPI', 'Twilio'],
      niche: 'Voice AI',
      rating: 4.75,
      completedJobs: 33,
      badge: 'Silver',
      hourlyRate: 1800,
      bio: 'Expert in IVR and outbound sales calling bots.',
      tools: ['ElevenLabs Pro', 'Twilio'],
      connectedClients: 15
    }
  ];

  users.push(...manualUsers);

  for (let i = 5; i < count; i++) {
    const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const name = `${firstName} ${lastName}`;
    const niche = NICHES[Math.floor(Math.random() * NICHES.length)];
    const rating = parseFloat((3.5 + Math.random() * 1.5).toFixed(2)); // 3.5 to 5.0
    const jobs = Math.floor(Math.random() * 300);
    const hourlyRate = 500 + Math.floor(Math.random() * 45) * 100; // 500 to 5000 in steps of 100
    
    let badge: User['badge'] = undefined;
    if (rating > 4.8 && jobs > 100) badge = 'Gold';
    else if (rating > 4.5 && jobs > 50) badge = 'Silver';
    else if (rating > 4.5 && jobs < 50) badge = 'Rising Star';
    else if (jobs > 50) badge = 'Bronze';

    // Pick 2-4 random tools
    const numTools = 2 + Math.floor(Math.random() * 3);
    const userTools = [];
    for(let t=0; t<numTools; t++) {
        userTools.push(TOOLS_POOL[Math.floor(Math.random() * TOOLS_POOL.length)]);
    }

    users.push({
      id: `u${i + 1}`,
      name,
      handle: `@${firstName.toLowerCase()}_${niche.split(' ')[0].toLowerCase()}${Math.floor(Math.random() * 99)}`,
      role: Math.random() > 0.8 ? UserRole.COMPANY : UserRole.FREELANCER,
      avatar: `https://picsum.photos/seed/${i}/200/200`,
      skills: SKILL_SETS[niche],
      niche,
      rating,
      completedJobs: jobs,
      badge,
      hourlyRate,
      bio: `Professional AI developer specializing in ${niche}. Ready to help you build scalable solutions.`,
      tools: [...new Set(userTools)], // Unique tools
      connectedClients: Math.floor(jobs * 0.3) + 1 // Rough estimate based on jobs
    });
  }

  return users;
};

export const MOCK_USERS: User[] = generateUsers(300);

// Special User for Quent Now
const QUENT_NOW_USER: User = {
  id: 'quent_now',
  name: 'Quent Now',
  handle: '@quentnow',
  role: UserRole.COMPANY,
  avatar: 'https://ui-avatars.com/api/?name=Quent+Now&background=000&color=fff',
  skills: ['AI Strategy', 'Privacy', 'Local LLMs'],
  niche: 'AI Strategy',
  rating: 5.0,
  completedJobs: 100,
  bio: 'Building the future of secure AI.',
  connectedClients: 500,
  badge: 'Gold'
};

// Helper to find a user by ID or get a random one for relations
const getRandomUser = () => MOCK_USERS[Math.floor(Math.random() * 50)]; // Pick from top 50 for quality

const RAW_GIGS_DATA: Partial<Gig>[] = [
  // New Requested Gig
  {
    title: 'n8n Automation Expert for SEO Workflows',
    description: 'Looking for an n8n specialist to automate our programmatic SEO pipeline. Must connect OpenAI API, Wordpress, and Google Sheets to generate 100+ articles daily.',
    budget: 85000,
    budgetType: 'Fixed',
    tags: ['n8n', 'Automation', 'SEO', 'Workflow'],
    difficulty: 'Expert'
  },
  // Original 3
  {
    title: 'Hindi/English Mix Customer Support Bot',
    description: 'Need a developer to fine-tune a model that can handle "Hinglish" customer queries for an e-commerce platform. Must integrate with WhatsApp API.',
    budget: 50000,
    budgetType: 'Fixed',
    tags: ['NLP', 'WhatsApp API', 'Fine-tuning'],
    difficulty: 'Expert'
  },
  {
    title: 'Generate Marketing Videos for Diwali Campaign',
    description: 'Looking for a video generation specialist to create 10 short (15s) social media clips using Veo or Runway. Cultural context is important.',
    budget: 15000,
    budgetType: 'Fixed',
    tags: ['Video Gen', 'Veo', 'Creative'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Integrate Gemini API into React Dashboard',
    description: 'We have a sales dashboard and want to add an "Ask AI" feature that summarizes sales trends using the Gemini API. React + Node.js stack.',
    budget: 1200,
    budgetType: 'Hourly',
    tags: ['React', 'Gemini API', 'Full Stack'],
    difficulty: 'Beginner'
  },
  // Finance & Crypto
  {
    title: 'Crypto Trading Bot with Sentiment Analysis',
    description: 'Build a bot that trades ETH based on Twitter sentiment and news headlines using OpenAI API and Python.',
    budget: 80000,
    budgetType: 'Fixed',
    tags: ['Crypto', 'Python', 'Trading', 'NLP'],
    difficulty: 'Expert'
  },
  {
    title: 'AI Tax Assistant for Freelancers',
    description: 'Create an RAG-based chatbot that answers questions about Indian tax laws (GST, TDS) using official government documents.',
    budget: 45000,
    budgetType: 'Fixed',
    tags: ['RAG', 'Legal', 'LangChain'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Stock Market Pattern Recognition Model',
    description: 'Train a model to identify specific candlestick patterns in historical stock data for the NSE market.',
    budget: 60000,
    budgetType: 'Fixed',
    tags: ['Computer Vision', 'Finance', 'PyTorch'],
    difficulty: 'Expert'
  },
  // Legal & HR
  {
    title: 'Automated NDA Reviewer',
    description: 'Develop a system that parses PDF contracts and flags risky clauses using LLMs.',
    budget: 35000,
    budgetType: 'Fixed',
    tags: ['Legal Tech', 'PDF Parsing', 'NLP'],
    difficulty: 'Intermediate'
  },
  {
    title: 'AI Resume Screener & Ranker',
    description: 'Tool to parse 500+ resumes and rank them based on job description similarity score.',
    budget: 25000,
    budgetType: 'Fixed',
    tags: ['HR Tech', 'Embeddings', 'Python'],
    difficulty: 'Intermediate'
  },
  // Healthcare
  {
    title: 'Dermatology Skin Condition Classifier',
    description: 'Build a computer vision model (CNN) to classify skin rashes from user-uploaded photos.',
    budget: 120000,
    budgetType: 'Fixed',
    tags: ['Healthcare', 'Computer Vision', 'TensorFlow'],
    difficulty: 'Expert'
  },
  {
    title: 'Medical Transcription Clean-up Tool',
    description: 'Post-processor for Whisper outputs to correct medical terminology in doctor notes.',
    budget: 20000,
    budgetType: 'Fixed',
    tags: ['NLP', 'Whisper', 'Fine-tuning'],
    difficulty: 'Beginner'
  },
  // E-commerce & Retail
  {
    title: 'Shopify Product Description Generator',
    description: 'App that generates SEO-friendly descriptions from product images using multimodal AI.',
    budget: 30000,
    budgetType: 'Fixed',
    tags: ['E-commerce', 'Gemini Pro Vision', 'SEO'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Virtual Try-On Solution',
    description: 'Implement a stable diffusion pipeline to overlay clothing on user photos for a fashion brand.',
    budget: 90000,
    budgetType: 'Fixed',
    tags: ['Stable Diffusion', 'Fashion', 'Image Gen'],
    difficulty: 'Expert'
  },
  {
    title: 'Dynamic Pricing Algorithm',
    description: 'Reinforcement learning model to adjust prices based on demand and competitor scraping.',
    budget: 2500,
    budgetType: 'Hourly',
    tags: ['RL', 'Pricing', 'Data Science'],
    difficulty: 'Expert'
  },
  // Gaming
  {
    title: 'NPC Dialogue Generation System',
    description: 'Unity plugin that uses LLMs to generate dynamic, non-repetitive dialogue for RPG characters.',
    budget: 40000,
    budgetType: 'Fixed',
    tags: ['Game Dev', 'Unity', 'C#', 'LLM'],
    difficulty: 'Intermediate'
  },
  {
    title: 'AI Asset Generator for Indie Game',
    description: 'Generate 200+ 2D pixel art assets for a fantasy game using Midjourney or similar tools.',
    budget: 15000,
    budgetType: 'Fixed',
    tags: ['Generative Art', 'Game Assets', 'Creative'],
    difficulty: 'Beginner'
  },
  // Education
  {
    title: 'AI Tutor for IELTS Preparation',
    description: 'Voice-enabled bot that conducts mock speaking tests and gives pronunciation feedback.',
    budget: 55000,
    budgetType: 'Fixed',
    tags: ['EdTech', 'Voice AI', 'Education'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Personalized Learning Path Generator',
    description: 'Algorithm that analyzes student quiz performance to recommend the next best study topics.',
    budget: 20000,
    budgetType: 'Fixed',
    tags: ['Algorithms', 'Python', 'Education'],
    difficulty: 'Beginner'
  },
  // Content & Media
  {
    title: 'YouTube Thumbnail A/B Tester',
    description: 'Predict click-through rate (CTR) of thumbnails using a vision model trained on viral videos.',
    budget: 30000,
    budgetType: 'Fixed',
    tags: ['YouTube', 'Computer Vision', 'Marketing'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Podcast Summarizer & Clip Generator',
    description: 'Pipeline to transcribe podcasts, summarize key points, and identify viral clips.',
    budget: 25000,
    budgetType: 'Fixed',
    tags: ['Audio Processing', 'Summarization', 'Content'],
    difficulty: 'Intermediate'
  },
  // Automation
  {
    title: 'Make.com Workflow Expert needed',
    description: 'Connect our CRM (HubSpot) to AI lead qualification and Slack alerts.',
    budget: 1000,
    budgetType: 'Hourly',
    tags: ['Make.com', 'No-Code', 'Automation'],
    difficulty: 'Beginner'
  },
  {
    title: 'Zapier Automation for Real Estate',
    description: 'Automate contract generation and email follow-ups when a deal stage changes.',
    budget: 5000,
    budgetType: 'Fixed',
    tags: ['Zapier', 'Real Estate', 'Automation'],
    difficulty: 'Beginner'
  },
  // Security
  {
    title: 'Phishing Detection API',
    description: 'API that scans incoming emails and URLs to detect malicious intent using ML.',
    budget: 65000,
    budgetType: 'Fixed',
    tags: ['Cybersecurity', 'API', 'ML'],
    difficulty: 'Expert'
  },
  {
    title: 'Deepfake Detection Tool',
    description: 'Research and implement a model to detect AI-generated voices in audio files.',
    budget: 100000,
    budgetType: 'Fixed',
    tags: ['Audio Security', 'Research', 'Python'],
    difficulty: 'Expert'
  },
  // Architecture & Engineering
  {
    title: 'Generative Floor Plan Creator',
    description: 'Tool for architects to generate optimized floor plans based on plot constraints.',
    budget: 85000,
    budgetType: 'Fixed',
    tags: ['Architecture', 'Generative Design', 'Python'],
    difficulty: 'Expert'
  },
  // Consulting
  {
    title: 'AI Strategy Consultant for Logistics Firm',
    description: 'Advise us on how to implement AI for route optimization and fleet management.',
    budget: 5000,
    budgetType: 'Hourly',
    tags: ['Consulting', 'Logistics', 'Strategy'],
    difficulty: 'Expert'
  },
  {
    title: 'LLM Benchmarking Expert',
    description: 'Run comprehensive tests to compare Llama 3 vs Mistral for our specific use case.',
    budget: 10000,
    budgetType: 'Fixed',
    tags: ['Research', 'LLM', 'Benchmarking'],
    difficulty: 'Intermediate'
  },
  // Data Science
  {
    title: 'Customer Churn Prediction Model',
    description: 'Analyze 2 years of SaaS subscription data to predict cancellations.',
    budget: 35000,
    budgetType: 'Fixed',
    tags: ['Data Science', 'SaaS', 'Prediction'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Tableau Dashboard for Marketing ROI',
    description: 'Visualize cross-channel ad spend and attribute conversions using AI attribution models.',
    budget: 20000,
    budgetType: 'Fixed',
    tags: ['Tableau', 'Analytics', 'Marketing'],
    difficulty: 'Beginner'
  },
  // Voice
  {
    title: 'Fine-tune TTS for Indian Accent',
    description: 'Fine-tune a text-to-speech model to sound like a natural Indian English speaker.',
    budget: 45000,
    budgetType: 'Fixed',
    tags: ['TTS', 'Voice AI', 'Audio'],
    difficulty: 'Expert'
  },
  {
    title: 'Voice-Activated Smart Home Controller',
    description: 'Build a local voice assistant using Raspberry Pi and Whisper to control lights.',
    budget: 15000,
    budgetType: 'Fixed',
    tags: ['IoT', 'Voice AI', 'Edge Computing'],
    difficulty: 'Intermediate'
  },
  // Niche / Other
  {
    title: 'AI for Agriculture - Crop Disease Detection',
    description: 'Mobile app backend to detect diseases in rice crops from leaf images.',
    budget: 55000,
    budgetType: 'Fixed',
    tags: ['AgriTech', 'Computer Vision', 'Mobile'],
    difficulty: 'Expert'
  },
  {
    title: 'Astrology Chatbot',
    description: 'Chatbot that generates horoscopes based on birth chart data.',
    budget: 12000,
    budgetType: 'Fixed',
    tags: ['Entertainment', 'Chatbot', 'Creative'],
    difficulty: 'Beginner'
  },
  {
    title: 'Prompt Engineer for Legal Drafting',
    description: 'Create a library of optimized prompts for Claude 3 to draft legal briefs.',
    budget: 1500,
    budgetType: 'Hourly',
    tags: ['Prompt Engineering', 'Legal', 'Claude'],
    difficulty: 'Intermediate'
  },
  {
    title: 'AI Music Generator for Meditation App',
    description: 'Generate 50 hours of ambient, non-copyright music using AI tools.',
    budget: 20000,
    budgetType: 'Fixed',
    tags: ['Music Gen', 'Creative', 'Audio'],
    difficulty: 'Beginner'
  },
  {
    title: 'Sports Highlights Auto-Clipper',
    description: 'Identify goals and wickets in cricket matches and auto-create highlight reels.',
    budget: 70000,
    budgetType: 'Fixed',
    tags: ['Sports', 'Computer Vision', 'Video'],
    difficulty: 'Expert'
  },
  {
    title: 'Recipe Generator from Fridge Photos',
    description: 'App that identifies ingredients in a fridge photo and suggests recipes.',
    budget: 40000,
    budgetType: 'Fixed',
    tags: ['FoodTech', 'Computer Vision', 'RAG'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Language Learning Partner (Spanish)',
    description: 'Conversational bot that corrects grammar in real-time for Spanish learners.',
    budget: 25000,
    budgetType: 'Fixed',
    tags: ['EdTech', 'NLP', 'Language'],
    difficulty: 'Beginner'
  },
  {
    title: 'Supply Chain Demand Forecasting',
    description: 'Predict inventory needs for a retail chain using time-series forecasting.',
    budget: 60000,
    budgetType: 'Fixed',
    tags: ['Supply Chain', 'Forecasting', 'Data Science'],
    difficulty: 'Expert'
  },
  {
    title: 'Sentiment Analysis for Brand Reputation',
    description: 'Monitor Reddit and Twitter for mentions of our brand and classify sentiment.',
    budget: 18000,
    budgetType: 'Fixed',
    tags: ['Social Media', 'NLP', 'Monitoring'],
    difficulty: 'Beginner'
  },
  {
    title: 'Code Refactoring Agent',
    description: 'Build an agent that takes legacy Java code and suggests modern refactorings.',
    budget: 45000,
    budgetType: 'Fixed',
    tags: ['Coding', 'Java', 'LLM'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Personal Stylist Bot',
    description: 'Recommend outfits based on user body type, weather, and occasion.',
    budget: 30000,
    budgetType: 'Fixed',
    tags: ['Fashion', 'Recommendation', 'AI'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Fake News Detector Chrome Extension',
    description: 'Browser extension that flags potential misinformation on news sites.',
    budget: 25000,
    budgetType: 'Fixed',
    tags: ['Chrome Extension', 'NLP', 'Fact Checking'],
    difficulty: 'Intermediate'
  },
  {
    title: 'AI-Powered Travel Itinerary Planner',
    description: 'Generate detailed day-by-day travel plans based on user budget and interests.',
    budget: 22000,
    budgetType: 'Fixed',
    tags: ['Travel', 'Planning', 'RAG'],
    difficulty: 'Beginner'
  },
  {
    title: 'Document OCR and Data Extraction',
    description: 'Extract handwritten text from scanned forms with high accuracy.',
    budget: 35000,
    budgetType: 'Fixed',
    tags: ['OCR', 'Document Processing', 'Vision'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Speech Emotion Recognition',
    description: 'Detect anger or frustration in call center audio recordings.',
    budget: 50000,
    budgetType: 'Fixed',
    tags: ['Audio', 'Emotion AI', 'Customer Service'],
    difficulty: 'Expert'
  },
  {
    title: '3D Avatar Creator from Selfie',
    description: 'Create a 3D mesh head from a single 2D selfie for a metaverse app.',
    budget: 80000,
    budgetType: 'Fixed',
    tags: ['3D', 'Computer Vision', 'Metaverse'],
    difficulty: 'Expert'
  },
  {
    title: 'Email Sorting and Categorization',
    description: 'Auto-tag incoming support emails (Billing, Tech Support, Sales) using NLP.',
    budget: 15000,
    budgetType: 'Fixed',
    tags: ['NLP', 'Automation', 'Productivity'],
    difficulty: 'Beginner'
  },
  {
    title: 'AI QA Tester for Web App',
    description: 'Write an agent that autonomously navigates our website and reports UI bugs.',
    budget: 40000,
    budgetType: 'Fixed',
    tags: ['QA', 'Testing', 'Automation'],
    difficulty: 'Intermediate'
  },
  {
    title: 'Grant Writing Assistant',
    description: 'Tool to help NGOs draft grant proposals by matching their work to donor criteria.',
    budget: 20000,
    budgetType: 'Fixed',
    tags: ['Non-Profit', 'Writing', 'Fine-tuning'],
    difficulty: 'Beginner'
  },
  {
    title: 'Real-time Translation App for Tourists',
    description: 'Mobile app for voice-to-voice translation in offline mode.',
    budget: 90000,
    budgetType: 'Fixed',
    tags: ['Translation', 'Mobile', 'Offline AI'],
    difficulty: 'Expert'
  }
];

export const MOCK_GIGS: Gig[] = RAW_GIGS_DATA.map((gig, index) => ({
  id: `g${index + 1}`,
  title: gig.title!,
  description: gig.description!,
  budget: gig.budget!,
  budgetType: gig.budgetType!,
  postedBy: getRandomUser(),
  postedAt: `${Math.floor(Math.random() * 23) + 1}h ago`,
  tags: gig.tags!,
  difficulty: gig.difficulty!,
  proposalsCount: Math.floor(Math.random() * 50) + 2
}));

export const MOCK_SOLUTIONS: Solution[] = [];

// Mock Discussions for the "Discuss" page
export const MOCK_DISCUSSIONS: DiscussionPost[] = [
  // Quent Now Post
  {
    id: 'd_quent',
    title: 'Offline-First AI Relationship Manager',
    description: 'A secure, offline-first AI relationship manager that turns digital noise into a meaningful directory of life using local encryption and Gemini AI.',
    author: QUENT_NOW_USER,
    bidCount: 5000,
    status: 'Ideation',
    createdAt: '1 hour ago',
    tags: ['Privacy', 'Local AI', 'Gemini'],
    comments: []
  },
  {
    id: 'd1',
    title: 'Dream Recorder App',
    description: 'An app that uses EEG headbands (like Muse) to capture brainwaves during REM sleep and then uses Generative AI to visualize your dreams as a video in the morning.',
    author: MOCK_USERS[2],
    bidCount: 450,
    status: 'Ideation',
    createdAt: '2 days ago',
    tags: ['Neurotech', 'Generative Video', 'Mobile App'],
    comments: [
      { id: 'c1', author: MOCK_USERS[0], text: 'This is sci-fi territory but theoretically possible with stable diffusion image-to-video.', createdAt: '1 day ago' }
    ]
  },
  {
    id: 'd2',
    title: 'Universal Pet Translator',
    description: 'Record your dog or cat sounds, and use an AI model trained on animal vocalizations to translate it into human speech with the pet\'s "personality".',
    author: MOCK_USERS[1],
    bidCount: 1200,
    status: 'Looking for Devs',
    createdAt: '5 days ago',
    tags: ['Audio AI', 'Fun', 'Consumer'],
    comments: [],
    discountPrice: 499
  },
  {
    id: 'd3',
    title: 'AI Sous-Chef with AR Glasses',
    description: 'Wear AR glasses while cooking. The AI sees your ingredients and projects instructions, timers, and "cut here" lines directly onto the food.',
    author: MOCK_USERS[4],
    bidCount: 89,
    status: 'Ideation',
    createdAt: '1 week ago',
    tags: ['AR/VR', 'Computer Vision', 'Cooking'],
    comments: []
  },
  {
    id: 'd4',
    title: 'Nostalgia Chatbot (Grandparent preserver)',
    description: 'Interview your grandparents for hours. The AI builds a persona. Years later, great-grandkids can chat with them and hear their stories in their voice.',
    author: MOCK_USERS[0],
    bidCount: 3200,
    status: 'In Progress',
    createdAt: '2 weeks ago',
    tags: ['Voice AI', 'Legacy', 'Chatbot'],
    comments: [],
    discountPrice: 1999
  },
  {
    id: 'd5',
    title: 'Anti-Procrastination "Annoying" AI',
    description: 'An AI that monitors your screen. If you go on social media during work hours, it starts singing annoying songs or shrinking your browser window until you stop.',
    author: MOCK_USERS[3],
    bidCount: 65,
    status: 'Launched',
    createdAt: '1 month ago',
    tags: ['Productivity', 'Chrome Extension', 'Funny'],
    comments: [],
    discountPrice: 99
  }
];
