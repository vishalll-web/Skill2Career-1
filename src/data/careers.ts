export interface Career {
  id: string;
  name: string;
  description: string;
  suitableStream: string[];
  skillsRequired: string[];
  avgSalary: string;
  roadmap: string[];
  icon: string;
  category: string;
}

export const careers: Career[] = [
  // Technology Careers
  {
    id: "1",
    name: "Software Engineer",
    description: "Design, develop, and maintain software applications and systems. Work with various programming languages and frameworks to build scalable solutions.",
    suitableStream: ["Science", "Computer Science"],
    skillsRequired: ["Programming", "Problem Solving", "Data Structures", "Algorithms", "Git"],
    avgSalary: "₹6-25 LPA",
    roadmap: [
      "Complete B.Tech/BCA in Computer Science",
      "Learn programming languages (Python, Java, JavaScript)",
      "Build personal projects and contribute to open source",
      "Practice DSA and system design",
      "Apply for internships and entry-level positions"
    ],
    icon: "💻",
    category: "Technology"
  },
  {
    id: "2",
    name: "Data Scientist",
    description: "Analyze complex data to help organizations make better decisions. Use machine learning and statistical methods to extract insights from data.",
    suitableStream: ["Science", "Mathematics", "Statistics"],
    skillsRequired: ["Python", "Machine Learning", "Statistics", "SQL", "Data Visualization"],
    avgSalary: "₹8-30 LPA",
    roadmap: [
      "Complete degree in Mathematics/Statistics/CS",
      "Learn Python and R programming",
      "Master machine learning algorithms",
      "Work on Kaggle competitions",
      "Build data science portfolio"
    ],
    icon: "📊",
    category: "Technology"
  },
  {
    id: "3",
    name: "Full Stack Developer",
    description: "Build both frontend and backend of web applications. Handle everything from database design to user interface development.",
    suitableStream: ["Science", "Computer Science"],
    skillsRequired: ["JavaScript", "React", "Node.js", "MongoDB", "REST APIs"],
    avgSalary: "₹6-28 LPA",
    roadmap: [
      "Learn HTML, CSS, and JavaScript fundamentals",
      "Master frontend frameworks (React/Vue/Angular)",
      "Learn backend technologies (Node.js/Python)",
      "Understand databases (SQL and NoSQL)",
      "Build full-stack projects for portfolio"
    ],
    icon: "🌐",
    category: "Technology"
  },
  {
    id: "4",
    name: "DevOps Engineer",
    description: "Bridge development and operations teams. Automate deployment pipelines and ensure reliable, scalable infrastructure.",
    suitableStream: ["Science", "Computer Science"],
    skillsRequired: ["Linux", "Docker", "Kubernetes", "CI/CD", "Cloud Platforms"],
    avgSalary: "₹8-32 LPA",
    roadmap: [
      "Learn Linux system administration",
      "Master containerization (Docker, Kubernetes)",
      "Learn cloud platforms (AWS/Azure/GCP)",
      "Understand CI/CD pipelines",
      "Get certified in cloud technologies"
    ],
    icon: "⚙️",
    category: "Technology"
  },
  {
    id: "5",
    name: "Cybersecurity Analyst",
    description: "Protect organizations from cyber threats and security breaches. Monitor systems, identify vulnerabilities, and implement security measures.",
    suitableStream: ["Science", "Computer Science"],
    skillsRequired: ["Network Security", "Ethical Hacking", "Cryptography", "SIEM", "Risk Assessment"],
    avgSalary: "₹7-25 LPA",
    roadmap: [
      "Complete degree in CS or IT",
      "Learn networking fundamentals",
      "Get certifications (CEH, CompTIA Security+)",
      "Practice on platforms like HackTheBox",
      "Gain experience through internships"
    ],
    icon: "🔐",
    category: "Technology"
  },
  {
    id: "6",
    name: "AI/ML Engineer",
    description: "Develop artificial intelligence and machine learning solutions. Build models that can learn, predict, and make decisions.",
    suitableStream: ["Science", "Mathematics", "Computer Science"],
    skillsRequired: ["Python", "TensorFlow", "Deep Learning", "NLP", "Computer Vision"],
    avgSalary: "₹10-40 LPA",
    roadmap: [
      "Complete degree in CS/Mathematics",
      "Master Python and linear algebra",
      "Learn ML frameworks (TensorFlow, PyTorch)",
      "Work on AI projects and research papers",
      "Contribute to open-source AI projects"
    ],
    icon: "🤖",
    category: "Technology"
  },
  // Design Careers
  {
    id: "7",
    name: "UI/UX Designer",
    description: "Create user-friendly interfaces and experiences for digital products. Combine creativity with user research to design intuitive applications.",
    suitableStream: ["Arts", "Design", "Any"],
    skillsRequired: ["Figma", "Adobe XD", "User Research", "Prototyping", "Visual Design"],
    avgSalary: "₹5-20 LPA",
    roadmap: [
      "Learn design fundamentals and principles",
      "Master design tools (Figma, Adobe XD)",
      "Study user research methods",
      "Build design portfolio with case studies",
      "Take on freelance projects or internships"
    ],
    icon: "🎨",
    category: "Design"
  },
  {
    id: "8",
    name: "Graphic Designer",
    description: "Create visual content for brands, marketing, and media. Design logos, brochures, social media graphics, and more.",
    suitableStream: ["Arts", "Design"],
    skillsRequired: ["Photoshop", "Illustrator", "Typography", "Color Theory", "Branding"],
    avgSalary: "₹3-12 LPA",
    roadmap: [
      "Learn design principles and color theory",
      "Master Adobe Creative Suite",
      "Build portfolio with diverse projects",
      "Learn branding and identity design",
      "Freelance or join design agencies"
    ],
    icon: "🖌️",
    category: "Design"
  },
  {
    id: "9",
    name: "Product Designer",
    description: "Design end-to-end product experiences from concept to launch. Collaborate with engineering and business teams.",
    suitableStream: ["Arts", "Design", "Any"],
    skillsRequired: ["Design Thinking", "Prototyping", "User Research", "Wireframing", "Design Systems"],
    avgSalary: "₹8-30 LPA",
    roadmap: [
      "Learn UX fundamentals and design thinking",
      "Master prototyping tools",
      "Understand product development lifecycle",
      "Build case studies showing impact",
      "Join product teams at startups/tech companies"
    ],
    icon: "📐",
    category: "Design"
  },
  // Finance Careers
  {
    id: "10",
    name: "Chartered Accountant",
    description: "Handle financial reporting, auditing, taxation, and business advisory. Help organizations maintain financial health and compliance.",
    suitableStream: ["Commerce", "Accounting"],
    skillsRequired: ["Accounting", "Taxation", "Auditing", "Financial Analysis", "Excel"],
    avgSalary: "₹7-25 LPA",
    roadmap: [
      "Complete B.Com or equivalent",
      "Clear CA Foundation exam",
      "Complete CA Intermediate",
      "3 years of articleship training",
      "Clear CA Final examination"
    ],
    icon: "📈",
    category: "Finance"
  },
  {
    id: "11",
    name: "Investment Banker",
    description: "Advise companies on mergers, acquisitions, and capital raising. Work on high-value financial transactions and deals.",
    suitableStream: ["Commerce", "Economics", "MBA"],
    skillsRequired: ["Financial Modeling", "Valuation", "Excel", "Presentation", "Deal Structuring"],
    avgSalary: "₹12-50 LPA",
    roadmap: [
      "Complete B.Com/Economics degree",
      "Pursue MBA from top B-school",
      "Learn financial modeling and valuation",
      "Intern at investment banks",
      "Develop strong networking skills"
    ],
    icon: "💰",
    category: "Finance"
  },
  {
    id: "12",
    name: "Financial Analyst",
    description: "Analyze financial data and market trends to guide investment decisions. Create financial reports and forecasts.",
    suitableStream: ["Commerce", "Economics", "Mathematics"],
    skillsRequired: ["Financial Analysis", "Excel", "SQL", "Power BI", "Research"],
    avgSalary: "₹5-18 LPA",
    roadmap: [
      "Complete degree in Finance/Economics",
      "Learn financial modeling in Excel",
      "Get CFA certification",
      "Master data analysis tools",
      "Gain experience at financial firms"
    ],
    icon: "📉",
    category: "Finance"
  },
  // Healthcare Careers
  {
    id: "13",
    name: "Doctor (MBBS)",
    description: "Diagnose and treat patients, prescribe medications, and promote health. Specialize in various medical fields to help people lead healthier lives.",
    suitableStream: ["Science", "Biology"],
    skillsRequired: ["Biology", "Chemistry", "Communication", "Empathy", "Problem Solving"],
    avgSalary: "₹8-40 LPA",
    roadmap: [
      "Complete 12th with PCB",
      "Clear NEET entrance exam",
      "Complete 5.5 years MBBS program",
      "Complete 1 year internship",
      "Pursue specialization (MD/MS) if desired"
    ],
    icon: "🩺",
    category: "Healthcare"
  },
  {
    id: "14",
    name: "Pharmacist",
    description: "Dispense medications and advise patients on drug use. Work in hospitals, retail pharmacies, or pharmaceutical companies.",
    suitableStream: ["Science", "Biology", "Chemistry"],
    skillsRequired: ["Pharmacology", "Chemistry", "Patient Care", "Attention to Detail", "Communication"],
    avgSalary: "₹3-10 LPA",
    roadmap: [
      "Complete 12th with PCB/PCM",
      "Complete B.Pharm or D.Pharm",
      "Register with state pharmacy council",
      "Gain experience in pharmacy setting",
      "Consider M.Pharm for specialization"
    ],
    icon: "💊",
    category: "Healthcare"
  },
  {
    id: "15",
    name: "Physiotherapist",
    description: "Help patients recover from injuries and improve mobility through exercises and treatments. Work in hospitals, clinics, or sports facilities.",
    suitableStream: ["Science", "Biology"],
    skillsRequired: ["Anatomy", "Exercise Therapy", "Manual Therapy", "Patient Assessment", "Communication"],
    avgSalary: "₹3-12 LPA",
    roadmap: [
      "Complete 12th with PCB",
      "Complete BPT (Bachelor of Physiotherapy)",
      "Complete internship training",
      "Register with IAP",
      "Consider MPT for specialization"
    ],
    icon: "🏃",
    category: "Healthcare"
  },
  // Marketing Careers
  {
    id: "16",
    name: "Digital Marketing Manager",
    description: "Plan and execute marketing campaigns across digital channels. Drive brand awareness, engagement, and conversions through data-driven strategies.",
    suitableStream: ["Commerce", "Arts", "Any"],
    skillsRequired: ["SEO", "Social Media", "Analytics", "Content Marketing", "PPC"],
    avgSalary: "₹5-18 LPA",
    roadmap: [
      "Learn digital marketing fundamentals",
      "Get certified in Google Ads and Analytics",
      "Master social media platforms",
      "Build campaigns and measure results",
      "Develop portfolio with case studies"
    ],
    icon: "📱",
    category: "Marketing"
  },
  {
    id: "17",
    name: "Content Marketing Specialist",
    description: "Create and distribute valuable content to attract and engage audiences. Develop content strategies that drive brand growth.",
    suitableStream: ["Arts", "Journalism", "Any"],
    skillsRequired: ["Content Writing", "SEO", "Strategy", "Analytics", "Storytelling"],
    avgSalary: "₹4-15 LPA",
    roadmap: [
      "Develop strong writing skills",
      "Learn SEO and content optimization",
      "Build portfolio with published content",
      "Understand content strategy frameworks",
      "Master content management systems"
    ],
    icon: "✍️",
    category: "Marketing"
  },
  {
    id: "18",
    name: "Brand Manager",
    description: "Develop and manage brand identity and positioning. Create strategies to increase brand value and market presence.",
    suitableStream: ["Commerce", "MBA", "Any"],
    skillsRequired: ["Brand Strategy", "Market Research", "Communication", "Creativity", "Analytics"],
    avgSalary: "₹8-25 LPA",
    roadmap: [
      "Complete MBA in Marketing",
      "Gain experience in FMCG/consumer brands",
      "Learn market research methods",
      "Develop strategic thinking skills",
      "Build track record of brand growth"
    ],
    icon: "🏷️",
    category: "Marketing"
  },
  // Engineering Careers
  {
    id: "19",
    name: "Civil Engineer",
    description: "Design and oversee construction of infrastructure like buildings, roads, and bridges. Ensure structural integrity and safety of projects.",
    suitableStream: ["Science", "Engineering"],
    skillsRequired: ["AutoCAD", "Structural Analysis", "Project Management", "Mathematics", "Physics"],
    avgSalary: "₹4-15 LPA",
    roadmap: [
      "Complete B.Tech in Civil Engineering",
      "Learn CAD software and structural analysis",
      "Gain site experience through internships",
      "Get licensed as a professional engineer",
      "Specialize in structural/environmental/transportation"
    ],
    icon: "🏗️",
    category: "Engineering"
  },
  {
    id: "20",
    name: "Mechanical Engineer",
    description: "Design and develop mechanical systems and machinery. Work in manufacturing, automotive, aerospace, and energy sectors.",
    suitableStream: ["Science", "Engineering"],
    skillsRequired: ["CAD/CAM", "Thermodynamics", "Materials Science", "Manufacturing", "Problem Solving"],
    avgSalary: "₹4-18 LPA",
    roadmap: [
      "Complete B.Tech in Mechanical Engineering",
      "Learn CAD software (SolidWorks, AutoCAD)",
      "Gain hands-on experience with machinery",
      "Specialize in automotive/aerospace/energy",
      "Consider M.Tech for advanced roles"
    ],
    icon: "🔧",
    category: "Engineering"
  },
  {
    id: "21",
    name: "Electrical Engineer",
    description: "Design and develop electrical systems and equipment. Work on power generation, electronics, and telecommunications.",
    suitableStream: ["Science", "Engineering"],
    skillsRequired: ["Circuit Design", "Power Systems", "Electronics", "MATLAB", "PLC"],
    avgSalary: "₹4-16 LPA",
    roadmap: [
      "Complete B.Tech in Electrical Engineering",
      "Learn circuit design and simulation tools",
      "Gain experience in power/electronics sector",
      "Get certified in relevant technologies",
      "Specialize in power/control/electronics"
    ],
    icon: "⚡",
    category: "Engineering"
  },
  // Law Careers
  {
    id: "22",
    name: "Corporate Lawyer",
    description: "Handle legal matters for businesses including contracts, compliance, and transactions. Advise companies on legal risks and regulations.",
    suitableStream: ["Arts", "Commerce", "Any"],
    skillsRequired: ["Contract Law", "Negotiation", "Due Diligence", "Corporate Governance", "Communication"],
    avgSalary: "₹8-35 LPA",
    roadmap: [
      "Clear CLAT or other law entrance exams",
      "Complete 5-year LLB program",
      "Specialize in corporate law",
      "Intern at corporate law firms",
      "Build expertise in M&A/securities"
    ],
    icon: "⚖️",
    category: "Law"
  },
  {
    id: "23",
    name: "Criminal Lawyer",
    description: "Represent clients in criminal cases. Defend accused individuals or prosecute on behalf of the state.",
    suitableStream: ["Arts", "Any"],
    skillsRequired: ["Criminal Law", "Litigation", "Research", "Argumentation", "Ethics"],
    avgSalary: "₹4-20 LPA",
    roadmap: [
      "Complete LLB program",
      "Intern with criminal lawyers",
      "Register with Bar Council",
      "Gain courtroom experience",
      "Build reputation through cases"
    ],
    icon: "🔨",
    category: "Law"
  },
  // Government Careers
  {
    id: "24",
    name: "IAS Officer",
    description: "Work as a senior government administrator. Handle policy implementation, district administration, and public service delivery.",
    suitableStream: ["Any"],
    skillsRequired: ["General Knowledge", "Current Affairs", "Administration", "Leadership", "Communication"],
    avgSalary: "₹10-25 LPA + Benefits",
    roadmap: [
      "Complete any graduation degree",
      "Prepare for UPSC CSE exam",
      "Clear Prelims, Mains, and Interview",
      "Complete training at LBSNAA",
      "Get posted as SDM/ADM"
    ],
    icon: "🏛️",
    category: "Government"
  },
  {
    id: "25",
    name: "Bank PO",
    description: "Work as a probationary officer in public sector banks. Handle banking operations, customer service, and branch management.",
    suitableStream: ["Commerce", "Any"],
    skillsRequired: ["Banking Knowledge", "Quantitative Aptitude", "English", "Computer Skills", "Customer Service"],
    avgSalary: "₹6-12 LPA",
    roadmap: [
      "Complete graduation in any stream",
      "Prepare for IBPS PO exam",
      "Clear Prelims and Mains",
      "Complete interview and selection",
      "Join bank as probationary officer"
    ],
    icon: "🏦",
    category: "Government"
  },
  {
    id: "26",
    name: "SSC CGL Officer",
    description: "Work in various central government departments. Handle administrative duties in ministries and government offices.",
    suitableStream: ["Any"],
    skillsRequired: ["Quantitative Aptitude", "English", "General Awareness", "Computer Skills", "Reasoning"],
    avgSalary: "₹4-10 LPA",
    roadmap: [
      "Complete graduation in any stream",
      "Prepare for SSC CGL exam",
      "Clear Tier 1, 2, 3, and 4",
      "Document verification",
      "Join selected department"
    ],
    icon: "📋",
    category: "Government"
  },
  // Education Careers
  {
    id: "27",
    name: "School Teacher",
    description: "Educate students at primary or secondary level. Develop lesson plans, assess student progress, and foster learning.",
    suitableStream: ["Any"],
    skillsRequired: ["Subject Expertise", "Communication", "Patience", "Classroom Management", "Creativity"],
    avgSalary: "₹3-8 LPA",
    roadmap: [
      "Complete graduation in relevant subject",
      "Pursue B.Ed degree",
      "Clear TET/CTET examination",
      "Apply for teaching positions",
      "Consider NET for higher education"
    ],
    icon: "📚",
    category: "Education"
  },
  {
    id: "28",
    name: "College Professor",
    description: "Teach at university level and conduct research. Mentor students and contribute to academic knowledge.",
    suitableStream: ["Any"],
    skillsRequired: ["Subject Expertise", "Research", "Communication", "Writing", "Critical Thinking"],
    avgSalary: "₹8-25 LPA",
    roadmap: [
      "Complete postgraduate degree",
      "Pursue PhD in your field",
      "Clear NET/SET examination",
      "Publish research papers",
      "Apply for faculty positions"
    ],
    icon: "🎓",
    category: "Education"
  },
  // Media & Entertainment
  {
    id: "29",
    name: "Journalist",
    description: "Report news and stories across print, digital, or broadcast media. Investigate, interview, and communicate information to the public.",
    suitableStream: ["Arts", "Journalism"],
    skillsRequired: ["Writing", "Research", "Interview Skills", "Critical Thinking", "Multimedia"],
    avgSalary: "₹3-12 LPA",
    roadmap: [
      "Complete degree in Journalism/Mass Comm",
      "Build portfolio with published work",
      "Intern at media organizations",
      "Develop beat expertise",
      "Network with industry professionals"
    ],
    icon: "📰",
    category: "Media"
  },
  {
    id: "30",
    name: "Video Editor",
    description: "Edit and produce video content for films, TV, social media, and corporate projects. Create compelling visual narratives.",
    suitableStream: ["Arts", "Any"],
    skillsRequired: ["Premiere Pro", "After Effects", "Storytelling", "Color Grading", "Sound Design"],
    avgSalary: "₹3-15 LPA",
    roadmap: [
      "Learn video editing software",
      "Understand storytelling principles",
      "Build portfolio with personal projects",
      "Freelance or intern at production houses",
      "Specialize in specific content types"
    ],
    icon: "🎬",
    category: "Media"
  },
  // Hospitality & Travel
  {
    id: "31",
    name: "Hotel Manager",
    description: "Oversee hotel operations including guest services, staff management, and revenue. Ensure excellent hospitality experiences.",
    suitableStream: ["Hospitality", "Commerce", "Any"],
    skillsRequired: ["Hotel Operations", "Customer Service", "Leadership", "Communication", "Problem Solving"],
    avgSalary: "₹5-20 LPA",
    roadmap: [
      "Complete degree in Hotel Management",
      "Gain experience in various hotel departments",
      "Develop leadership and management skills",
      "Work towards management trainee programs",
      "Progress through department head roles"
    ],
    icon: "🏨",
    category: "Hospitality"
  },
  {
    id: "32",
    name: "Chef",
    description: "Create and prepare culinary dishes in restaurants, hotels, or catering. Lead kitchen operations and menu development.",
    suitableStream: ["Culinary Arts", "Hospitality"],
    skillsRequired: ["Cooking Techniques", "Menu Planning", "Food Safety", "Creativity", "Kitchen Management"],
    avgSalary: "₹3-15 LPA",
    roadmap: [
      "Complete culinary arts diploma/degree",
      "Train under experienced chefs",
      "Gain experience in professional kitchens",
      "Develop specialty cuisines",
      "Progress to head chef/executive chef"
    ],
    icon: "👨‍🍳",
    category: "Hospitality"
  }
];

export const categories = [...new Set(careers.map(c => c.category))];
