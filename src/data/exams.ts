export interface Exam {
  id: string;
  name: string;
  fullName: string;
  description: string;
  category: string;
  eligibility: string[];
  examPattern: string[];
  importantDates: string;
  preparationRoadmap: string[];
  topResources: string[];
  avgAttempts: string;
  difficultyLevel: string;
  icon: string;
}

export const exams: Exam[] = [
  // Engineering Exams
  {
    id: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination Main",
    description: "National level engineering entrance exam for admission to NITs, IIITs, and other centrally funded institutions.",
    category: "Engineering",
    eligibility: [
      "Passed 12th with Physics, Chemistry, and Mathematics",
      "Minimum 75% marks (65% for reserved categories)",
      "Age limit: No upper age limit",
      "Maximum 3 consecutive attempts"
    ],
    examPattern: [
      "Computer Based Test (CBT)",
      "Physics: 25 questions (100 marks)",
      "Chemistry: 25 questions (100 marks)",
      "Mathematics: 25 questions (100 marks)",
      "Duration: 3 hours",
      "Negative marking: -1 for wrong answers"
    ],
    importantDates: "January & April sessions annually",
    preparationRoadmap: [
      "Start preparation in Class 11",
      "Complete NCERT thoroughly for all subjects",
      "Practice previous year papers (10+ years)",
      "Take mock tests regularly",
      "Focus on time management",
      "Revise formulas and concepts daily"
    ],
    topResources: [
      "NCERT Textbooks",
      "HC Verma for Physics",
      "RD Sharma for Mathematics",
      "Allen/FIITJEE Study Materials",
      "NTA Official Mock Tests"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate to High",
    icon: "🔧"
  },
  {
    id: "jee-advanced",
    name: "JEE Advanced",
    fullName: "Joint Entrance Examination Advanced",
    description: "Highly competitive exam for admission to Indian Institutes of Technology (IITs).",
    category: "Engineering",
    eligibility: [
      "Qualify JEE Main (Top 2,50,000 candidates)",
      "Passed 12th with minimum 75% marks",
      "Born on or after October 1, 2000",
      "Maximum 2 consecutive attempts"
    ],
    examPattern: [
      "Two papers: Paper 1 and Paper 2",
      "Each paper: 3 hours duration",
      "Physics, Chemistry, Mathematics",
      "Multiple choice and numerical questions",
      "Negative marking varies by question type"
    ],
    importantDates: "June annually (after JEE Main)",
    preparationRoadmap: [
      "Master JEE Main level concepts first",
      "Focus on conceptual understanding",
      "Solve IIT JEE past papers (20+ years)",
      "Practice numerical and subjective problems",
      "Join test series from coaching institutes",
      "Work on problem-solving speed and accuracy"
    ],
    topResources: [
      "Irodov for Physics",
      "MS Chauhan for Organic Chemistry",
      "Arihant Publications",
      "Past year IIT-JEE papers",
      "Coaching institute materials"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Very High",
    icon: "🏛️"
  },
  {
    id: "bitsat",
    name: "BITSAT",
    fullName: "Birla Institute of Technology and Science Admission Test",
    description: "Computer-based entrance exam for admission to BITS Pilani, Goa, and Hyderabad campuses.",
    category: "Engineering",
    eligibility: [
      "Passed 12th with Physics, Chemistry, and Mathematics",
      "Minimum 75% aggregate in PCM",
      "First attempt in 12th board exams",
      "No age limit"
    ],
    examPattern: [
      "Computer Based Test",
      "Physics: 40 questions",
      "Chemistry: 40 questions",
      "English: 15 questions",
      "Logical Reasoning: 10 questions",
      "Mathematics: 45 questions",
      "Duration: 3 hours, No negative marking"
    ],
    importantDates: "May-June annually",
    preparationRoadmap: [
      "Strong foundation in NCERT",
      "Focus on speed and accuracy",
      "Practice English and Logical Reasoning",
      "Solve BITSAT previous papers",
      "Take online mock tests"
    ],
    topResources: [
      "NCERT Textbooks",
      "Arihant BITSAT Guide",
      "Online BITSAT mock tests",
      "Word Power Made Easy for English"
    ],
    avgAttempts: "1 attempt",
    difficultyLevel: "Moderate",
    icon: "💡"
  },
  // Medical Exams
  {
    id: "neet-ug",
    name: "NEET UG",
    fullName: "National Eligibility cum Entrance Test (Undergraduate)",
    description: "Single national level entrance exam for MBBS, BDS, AYUSH, and nursing courses across India.",
    category: "Medical",
    eligibility: [
      "Passed 12th with Physics, Chemistry, and Biology",
      "Minimum 50% marks (40% for reserved categories)",
      "Age: 17-25 years (relaxation for reserved)",
      "No limit on attempts"
    ],
    examPattern: [
      "Pen and Paper Based (OMR)",
      "Physics: 45 questions (180 marks)",
      "Chemistry: 45 questions (180 marks)",
      "Biology: 90 questions (360 marks)",
      "Duration: 3 hours 20 minutes",
      "Negative marking: -1 for wrong answers"
    ],
    importantDates: "May annually",
    preparationRoadmap: [
      "Complete NCERT Biology thoroughly (most important)",
      "Focus on NCERT Chemistry and Physics",
      "Practice MCQs daily (minimum 100)",
      "Solve previous year papers",
      "Take regular mock tests",
      "Focus on Biology as it carries 50% weightage"
    ],
    topResources: [
      "NCERT Biology (Class 11 & 12)",
      "MTG NCERT at Fingertips",
      "Trueman's Biology",
      "DC Pandey for Physics",
      "AAKASH/Allen Study Materials"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "High",
    icon: "🩺"
  },
  {
    id: "neet-pg",
    name: "NEET PG",
    fullName: "National Eligibility cum Entrance Test (Postgraduate)",
    description: "Entrance exam for MD, MS, and PG Diploma courses in medical colleges across India.",
    category: "Medical",
    eligibility: [
      "MBBS degree from recognized institution",
      "Completed internship",
      "Valid registration with MCI/State Medical Council",
      "No age limit"
    ],
    examPattern: [
      "Computer Based Test",
      "200 Multiple Choice Questions",
      "Duration: 3 hours 30 minutes",
      "All subjects of MBBS curriculum",
      "No negative marking"
    ],
    importantDates: "January annually",
    preparationRoadmap: [
      "Start preparation during internship",
      "Focus on high-yield subjects",
      "Use standard textbooks and MCQ banks",
      "Join online test series",
      "Revise clinical subjects thoroughly"
    ],
    topResources: [
      "Marrow/PrepLadder",
      "DAMS Notes",
      "Mudit Khanna MCQ Books",
      "Standard medical textbooks"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Very High",
    icon: "💊"
  },
  {
    id: "aiims-ini-cet",
    name: "INI-CET",
    fullName: "Institute of National Importance Combined Entrance Test",
    description: "Common entrance exam for PG medical courses at AIIMS, JIPMER, PGIMER, and other INIs.",
    category: "Medical",
    eligibility: [
      "MBBS degree recognized by NMC",
      "Completed 12 months internship",
      "Valid MCI/NMC registration"
    ],
    examPattern: [
      "Computer Based Test",
      "200 MCQs from all MBBS subjects",
      "Duration: 3 hours",
      "Different pattern for each session"
    ],
    importantDates: "January and July sessions",
    preparationRoadmap: [
      "Focus on conceptual understanding",
      "Practice image-based questions",
      "Study standard textbooks",
      "Take regular mock tests"
    ],
    topResources: [
      "Standard medical textbooks",
      "Online question banks",
      "Previous INI-CET papers"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Very High",
    icon: "🏥"
  },
  // Civil Services Exams
  {
    id: "upsc-cse",
    name: "UPSC CSE",
    fullName: "Union Public Service Commission Civil Services Examination",
    description: "India's most prestigious exam for recruitment to IAS, IPS, IFS, and other All India Services.",
    category: "Civil Services",
    eligibility: [
      "Indian citizen (for IAS/IPS)",
      "Bachelor's degree from recognized university",
      "Age: 21-32 years (relaxation for reserved)",
      "General: 6 attempts, OBC: 9, SC/ST: Unlimited"
    ],
    examPattern: [
      "Prelims: 2 papers (Objective) - Qualifying",
      "Mains: 9 papers (Descriptive) - 1750 marks",
      "Interview: 275 marks",
      "Total duration: 10-12 months process"
    ],
    importantDates: "Prelims: May, Mains: September, Interview: Feb-April",
    preparationRoadmap: [
      "Complete NCERT books (Class 6-12)",
      "Read standard reference books for each subject",
      "Follow daily current affairs (newspapers + magazines)",
      "Practice answer writing for Mains",
      "Take mock tests for Prelims and Mains",
      "Prepare optional subject thoroughly",
      "Work on personality development for interview"
    ],
    topResources: [
      "NCERT Books (All subjects)",
      "Laxmikanth for Polity",
      "Spectrum for Modern History",
      "The Hindu / Indian Express",
      "Yojana & Kurukshetra magazines",
      "Vision IAS / Insights materials"
    ],
    avgAttempts: "2-4 attempts",
    difficultyLevel: "Extremely High",
    icon: "🏛️"
  },
  {
    id: "upsc-capf",
    name: "UPSC CAPF",
    fullName: "Central Armed Police Forces Assistant Commandant",
    description: "Exam for recruitment as Assistant Commandant in CRPF, BSF, ITBP, CISF, and SSB.",
    category: "Civil Services",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 20-25 years",
      "Physical standards as per requirements"
    ],
    examPattern: [
      "Paper 1: General Ability and Intelligence (250 marks)",
      "Paper 2: General Studies, Essay, Comprehension (200 marks)",
      "Physical Standards/Tests",
      "Interview: 150 marks"
    ],
    importantDates: "August annually",
    preparationRoadmap: [
      "Prepare general studies thoroughly",
      "Practice essay and comprehension writing",
      "Focus on physical fitness",
      "Study current affairs"
    ],
    topResources: [
      "NCERT Books",
      "Previous year papers",
      "Physical training guidance"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "High",
    icon: "🎖️"
  },
  // Banking Exams
  {
    id: "ibps-po",
    name: "IBPS PO",
    fullName: "Institute of Banking Personnel Selection Probationary Officer",
    description: "Common recruitment exam for Probationary Officers in public sector banks.",
    category: "Banking",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 20-30 years (relaxation for reserved)",
      "Computer literacy required"
    ],
    examPattern: [
      "Prelims: English, Quant, Reasoning (100 marks, 1 hour)",
      "Mains: Reasoning, English, Quant, General Awareness, Computer (200 marks, 3 hours)",
      "Interview: 100 marks",
      "Negative marking: 0.25 marks"
    ],
    importantDates: "Prelims: October, Mains: November, Interview: January",
    preparationRoadmap: [
      "Build strong foundation in Quantitative Aptitude",
      "Practice Reasoning puzzles daily",
      "Improve English vocabulary and grammar",
      "Follow banking and financial news",
      "Take sectional and full-length mock tests"
    ],
    topResources: [
      "RS Aggarwal for Quant and Reasoning",
      "Arihant Banking Awareness",
      "Oliveboard/Testbook mock tests",
      "The Hindu for English improvement"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "Moderate",
    icon: "🏦"
  },
  {
    id: "sbi-po",
    name: "SBI PO",
    fullName: "State Bank of India Probationary Officer",
    description: "Recruitment exam for Probationary Officers in State Bank of India.",
    category: "Banking",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree with minimum 60% marks",
      "Age: 21-30 years (relaxation for reserved)",
      "Computer proficiency"
    ],
    examPattern: [
      "Prelims: English, Quant, Reasoning (100 marks, 1 hour)",
      "Mains: Reasoning, Data Analysis, General Awareness, English (200 marks, 3 hours)",
      "Descriptive: Letter and Essay writing",
      "Interview and Group Exercise"
    ],
    importantDates: "Prelims: December, Mains: January",
    preparationRoadmap: [
      "Master Data Interpretation and Analysis",
      "Practice high-level reasoning",
      "Focus on descriptive writing skills",
      "Prepare for group discussion",
      "Stay updated with banking sector news"
    ],
    topResources: [
      "Arun Sharma for Quant",
      "Verbal and Non-Verbal Reasoning by RS Aggarwal",
      "SBI PO previous papers",
      "Online mock test series"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "High",
    icon: "💳"
  },
  {
    id: "rbi-grade-b",
    name: "RBI Grade B",
    fullName: "Reserve Bank of India Grade B Officer",
    description: "Prestigious exam for officer-level positions in the Reserve Bank of India.",
    category: "Banking",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree with minimum 60%",
      "Age: 21-30 years",
      "Relaxation for experienced candidates"
    ],
    examPattern: [
      "Phase 1: General Awareness, English, Quant, Reasoning (200 marks)",
      "Phase 2: Economic & Social Issues, English Writing, Finance & Management",
      "Interview: 75 marks"
    ],
    importantDates: "Phase 1: February, Phase 2: March",
    preparationRoadmap: [
      "Strong foundation in Economics and Finance",
      "Read Economic Survey and RBI publications",
      "Practice descriptive answer writing",
      "Follow monetary policy updates",
      "Take mock interviews"
    ],
    topResources: [
      "Economic Survey of India",
      "RBI Annual Reports",
      "Mrunal Economy lectures",
      "The Economist magazine"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "Very High",
    icon: "🏛️"
  },
  // SSC Exams
  {
    id: "ssc-cgl",
    name: "SSC CGL",
    fullName: "Staff Selection Commission Combined Graduate Level",
    description: "Recruitment exam for various Group B and C posts in central government ministries.",
    category: "Government",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 18-32 years (varies by post)",
      "No percentage requirement"
    ],
    examPattern: [
      "Tier 1: General Intelligence, General Awareness, Quant, English (200 marks, 1 hour)",
      "Tier 2: Quant, English, Statistics, General Studies (Based on post)",
      "Tier 3: Descriptive Paper (For specific posts)"
    ],
    importantDates: "Tier 1: April, Tier 2: August",
    preparationRoadmap: [
      "Master Quantitative Aptitude basics",
      "Practice Reasoning shortcuts",
      "Build vocabulary for English section",
      "Study General Awareness regularly",
      "Solve previous year papers"
    ],
    topResources: [
      "Kiran Prakashan for SSC",
      "Paramount Reasoning",
      "Lucent GK",
      "SSC CGI previous papers"
    ],
    avgAttempts: "2-4 attempts",
    difficultyLevel: "Moderate",
    icon: "📋"
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL",
    fullName: "Staff Selection Commission Combined Higher Secondary Level",
    description: "Exam for recruitment to LDC, DEO, and other clerical posts in government departments.",
    category: "Government",
    eligibility: [
      "Indian citizen",
      "12th pass from recognized board",
      "Age: 18-27 years (varies by post)"
    ],
    examPattern: [
      "Tier 1: General Intelligence, English, Quant, General Awareness (200 marks)",
      "Tier 2: Descriptive Paper - Essay and Letter",
      "Tier 3: Skill Test/Typing Test"
    ],
    importantDates: "Tier 1: March, Tier 2: May",
    preparationRoadmap: [
      "Focus on basics of all subjects",
      "Practice typing regularly",
      "Improve essay and letter writing",
      "Solve mock tests daily"
    ],
    topResources: [
      "Kiran SSC CHSL",
      "Typing practice software",
      "Previous year papers"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Easy to Moderate",
    icon: "✏️"
  },
  // Management Exams
  {
    id: "cat",
    name: "CAT",
    fullName: "Common Admission Test",
    description: "Premier management entrance exam for admission to IIMs and other top B-schools in India.",
    category: "Management",
    eligibility: [
      "Bachelor's degree with minimum 50% marks",
      "Final year students can also apply",
      "No age limit",
      "No limit on attempts"
    ],
    examPattern: [
      "Computer Based Test",
      "Verbal Ability and Reading Comprehension (26 questions)",
      "Data Interpretation and Logical Reasoning (26 questions)",
      "Quantitative Ability (26 questions)",
      "Duration: 2 hours",
      "Negative marking: -1 for wrong MCQs"
    ],
    importantDates: "Last Sunday of November",
    preparationRoadmap: [
      "Start 6-12 months before exam",
      "Build strong basics in Quant and Verbal",
      "Practice Reading Comprehension daily",
      "Master Data Interpretation techniques",
      "Take 50+ mock tests",
      "Analyze and work on weak areas"
    ],
    topResources: [
      "Arun Sharma for Quant and DI",
      "Nishit Sinha for Verbal",
      "TIME/IMS/Career Launcher materials",
      "CAT previous year papers"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "Very High",
    icon: "📊"
  },
  {
    id: "xat",
    name: "XAT",
    fullName: "Xavier Aptitude Test",
    description: "Management entrance exam conducted by XLRI for admission to XLRI and 160+ B-schools.",
    category: "Management",
    eligibility: [
      "Bachelor's degree from recognized university",
      "Final year students eligible",
      "No minimum percentage required"
    ],
    examPattern: [
      "Verbal and Logical Ability",
      "Decision Making",
      "Quantitative Ability and Data Interpretation",
      "General Knowledge",
      "Essay Writing",
      "Duration: 3 hours"
    ],
    importantDates: "First Sunday of January",
    preparationRoadmap: [
      "Focus on Decision Making (unique to XAT)",
      "Practice ethical dilemma questions",
      "Build essay writing skills",
      "Cover GK and current affairs"
    ],
    topResources: [
      "XAT previous papers",
      "Decision Making practice sets",
      "Essay writing practice"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "High",
    icon: "🎯"
  },
  {
    id: "gmat",
    name: "GMAT",
    fullName: "Graduate Management Admission Test",
    description: "International standardized test for admission to graduate business programs worldwide.",
    category: "Management",
    eligibility: [
      "Bachelor's degree (for most B-schools)",
      "Age: 18+ years",
      "Can be taken 5 times in a 12-month period",
      "Valid for 5 years"
    ],
    examPattern: [
      "Analytical Writing Assessment (30 mins)",
      "Integrated Reasoning (30 mins)",
      "Quantitative Reasoning (62 mins)",
      "Verbal Reasoning (65 mins)",
      "Total Score: 200-800"
    ],
    importantDates: "Available year-round at test centers",
    preparationRoadmap: [
      "Take diagnostic test to assess baseline",
      "Focus on weak areas first",
      "Practice with official GMAT materials",
      "Master time management",
      "Take multiple practice tests"
    ],
    topResources: [
      "Official GMAT Review",
      "Manhattan Prep books",
      "Magoosh online course",
      "GMAT Club forums"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "High",
    icon: "🌐"
  },
  // Law Exams
  {
    id: "clat",
    name: "CLAT",
    fullName: "Common Law Admission Test",
    description: "National level entrance exam for admission to 22 National Law Universities in India.",
    category: "Law",
    eligibility: [
      "Passed 12th from recognized board",
      "For UG: No minimum percentage (General/OBC/PWD)",
      "For PG: LLB degree with minimum 50%",
      "Age: No upper limit"
    ],
    examPattern: [
      "English Language (22-26 questions)",
      "Current Affairs and General Knowledge (28-32 questions)",
      "Legal Reasoning (28-32 questions)",
      "Logical Reasoning (22-26 questions)",
      "Quantitative Techniques (10-14 questions)",
      "Duration: 2 hours"
    ],
    importantDates: "December annually",
    preparationRoadmap: [
      "Read newspapers daily for current affairs",
      "Build legal reasoning skills",
      "Practice reading comprehension",
      "Study basic legal concepts",
      "Take mock tests regularly"
    ],
    topResources: [
      "Word Power Made Easy",
      "Legal Aptitude by AP Bhardwaj",
      "The Hindu for current affairs",
      "CLAT previous year papers"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate to High",
    icon: "⚖️"
  },
  {
    id: "ailet",
    name: "AILET",
    fullName: "All India Law Entrance Test",
    description: "Entrance exam for admission to National Law University, Delhi.",
    category: "Law",
    eligibility: [
      "Passed 12th with minimum 50% marks",
      "Age limit as per NLU Delhi guidelines",
      "Indian citizens and NRIs eligible"
    ],
    examPattern: [
      "English (35 questions)",
      "General Knowledge (35 questions)",
      "Legal Aptitude (35 questions)",
      "Reasoning (35 questions)",
      "Elementary Mathematics (10 questions)",
      "Duration: 1.5 hours"
    ],
    importantDates: "May annually",
    preparationRoadmap: [
      "Strong focus on speed and accuracy",
      "Prepare GK thoroughly",
      "Practice legal reasoning",
      "Work on time management"
    ],
    topResources: [
      "AILET previous papers",
      "Legal awareness books",
      "Current affairs magazines"
    ],
    avgAttempts: "1 attempt",
    difficultyLevel: "High",
    icon: "🔨"
  },
  // Defence Exams
  {
    id: "nda",
    name: "NDA",
    fullName: "National Defence Academy",
    description: "Entrance exam for admission to Army, Navy, and Air Force wings of NDA.",
    category: "Defence",
    eligibility: [
      "Indian citizen (male only for Army/Air Force)",
      "12th pass or appearing",
      "Age: 16.5-19.5 years",
      "Unmarried"
    ],
    examPattern: [
      "Mathematics: 120 questions (300 marks)",
      "General Ability Test: 150 questions (600 marks)",
      "Duration: 2.5 hours each",
      "SSB Interview after written exam"
    ],
    importantDates: "April and September annually",
    preparationRoadmap: [
      "Strong basics in Mathematics",
      "Study History, Geography, Current Affairs",
      "Physical fitness preparation",
      "SSB interview preparation",
      "Develop leadership qualities"
    ],
    topResources: [
      "Arihant NDA Pathfinder",
      "RS Aggarwal Mathematics",
      "Lucent GK",
      "SSB interview guides"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "Moderate",
    icon: "🎖️"
  },
  {
    id: "cds",
    name: "CDS",
    fullName: "Combined Defence Services",
    description: "Entrance exam for recruitment into Indian Military Academy, Naval Academy, Air Force Academy, and OTA.",
    category: "Defence",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 19-25 years (varies by academy)",
      "Unmarried (for IMA, NA, AFA)"
    ],
    examPattern: [
      "English (100 marks)",
      "General Knowledge (100 marks)",
      "Elementary Mathematics (100 marks) - For IMA, NA, AFA only",
      "Duration: 2 hours each",
      "SSB Interview after written"
    ],
    importantDates: "February and November annually",
    preparationRoadmap: [
      "Build strong English comprehension",
      "Study general knowledge thoroughly",
      "Practice mathematics for speed",
      "Prepare for SSB interview",
      "Focus on physical fitness"
    ],
    topResources: [
      "Arihant CDS Guide",
      "Manorama Year Book",
      "English grammar books",
      "SSB preparation materials"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "Moderate",
    icon: "⭐"
  },
  // Teaching Exams
  {
    id: "ugc-net",
    name: "UGC NET",
    fullName: "University Grants Commission National Eligibility Test",
    description: "National level exam to determine eligibility for Assistant Professor and JRF in Indian universities.",
    category: "Teaching",
    eligibility: [
      "Master's degree with minimum 55% marks",
      "Age: No limit for Assistant Professor eligibility",
      "Age limit for JRF: 30 years"
    ],
    examPattern: [
      "Paper 1: Teaching Aptitude, Research, Comprehension (50 questions)",
      "Paper 2: Subject-specific (100 questions)",
      "Duration: 3 hours combined",
      "No negative marking"
    ],
    importantDates: "June and December annually",
    preparationRoadmap: [
      "Master Paper 1 concepts thoroughly",
      "Study subject syllabus in depth",
      "Practice previous year papers",
      "Take mock tests regularly",
      "Focus on conceptual clarity"
    ],
    topResources: [
      "Trueman's UGC NET",
      "Arihant subject-wise guides",
      "Previous year papers",
      "NTA official practice papers"
    ],
    avgAttempts: "2-4 attempts",
    difficultyLevel: "Moderate to High",
    icon: "🎓"
  },
  {
    id: "ctet",
    name: "CTET",
    fullName: "Central Teacher Eligibility Test",
    description: "Certification exam for teachers seeking employment in central government schools (KVS, NVS, etc.).",
    category: "Teaching",
    eligibility: [
      "Paper 1: 12th with 50% + D.El.Ed/B.El.Ed",
      "Paper 2: Graduation + B.Ed",
      "No age limit",
      "Valid for lifetime"
    ],
    examPattern: [
      "Paper 1 (Class 1-5): Child Development, Language I & II, Mathematics, EVS",
      "Paper 2 (Class 6-8): Child Development, Language I & II, Subject-specific",
      "Each paper: 150 questions, 150 marks",
      "Duration: 2.5 hours each"
    ],
    importantDates: "July and December annually",
    preparationRoadmap: [
      "Study Child Development and Pedagogy",
      "Focus on NCF 2005 guidelines",
      "Practice teaching methodology",
      "Prepare language papers well",
      "Solve previous year papers"
    ],
    topResources: [
      "Arihant CTET Guide",
      "Child Psychology books",
      "NCERT textbooks",
      "Previous year papers"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Easy to Moderate",
    icon: "📚"
  },
  // Design Exams
  {
    id: "nid-dat",
    name: "NID DAT",
    fullName: "National Institute of Design Design Aptitude Test",
    description: "Entrance exam for admission to B.Des and M.Des programs at NID campuses.",
    category: "Design",
    eligibility: [
      "B.Des: 12th pass from any stream",
      "M.Des: Bachelor's degree in any discipline",
      "No age limit"
    ],
    examPattern: [
      "Prelims: Design Aptitude Test (3 hours)",
      "Mains: Studio Test + Interview",
      "Tests creativity, visualization, and design thinking"
    ],
    importantDates: "Prelims: December, Mains: April",
    preparationRoadmap: [
      "Develop sketching and drawing skills",
      "Practice creative thinking exercises",
      "Build portfolio of design work",
      "Study design history and principles",
      "Prepare for studio test and interview"
    ],
    topResources: [
      "Drawing and sketching books",
      "Design thinking resources",
      "NID previous year papers",
      "Portfolio development guides"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "High",
    icon: "🎨"
  },
  {
    id: "uceed",
    name: "UCEED",
    fullName: "Undergraduate Common Entrance Examination for Design",
    description: "Entrance exam for B.Des programs at IIT Bombay, IIT Delhi, IIT Guwahati, and IIITDM Jabalpur.",
    category: "Design",
    eligibility: [
      "12th pass or appearing",
      "Age: Born on or after October 1, 2000",
      "Maximum 2 attempts in consecutive years"
    ],
    examPattern: [
      "Part A: Numerical Answer Type (60 marks)",
      "Part B: Multiple Select Questions (80 marks)",
      "Part C: Multiple Choice Questions (160 marks)",
      "Duration: 3 hours"
    ],
    importantDates: "January annually",
    preparationRoadmap: [
      "Develop observation skills",
      "Practice sketching and visualization",
      "Study design fundamentals",
      "Take mock tests",
      "Build creative problem-solving abilities"
    ],
    topResources: [
      "UCEED previous papers",
      "Design aptitude books",
      "Online design courses",
      "Creative thinking exercises"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "High",
    icon: "✏️"
  },
  // Science Research Exams
  {
    id: "gate",
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering",
    description: "National level exam for admission to M.Tech/PhD programs and PSU recruitment.",
    category: "Engineering",
    eligibility: [
      "Bachelor's degree in Engineering/Science",
      "Final year students eligible",
      "No age limit",
      "No limit on attempts"
    ],
    examPattern: [
      "Computer Based Test",
      "General Aptitude: 15 marks",
      "Subject-specific: 85 marks",
      "Total: 100 marks",
      "Duration: 3 hours",
      "Negative marking for MCQs"
    ],
    importantDates: "February annually",
    preparationRoadmap: [
      "Complete subject syllabus thoroughly",
      "Focus on core engineering subjects",
      "Practice numerical problems",
      "Solve previous year papers (20+ years)",
      "Take online test series"
    ],
    topResources: [
      "Standard engineering textbooks",
      "Made Easy/ACE study materials",
      "GATE previous year papers",
      "Online test series"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "High",
    icon: "⚙️"
  },
  {
    id: "csir-net",
    name: "CSIR NET",
    fullName: "Council of Scientific and Industrial Research National Eligibility Test",
    description: "Exam for JRF and Lectureship eligibility in Science streams.",
    category: "Science",
    eligibility: [
      "M.Sc or equivalent in relevant subject",
      "Minimum 55% marks",
      "Age limit: 28 years for JRF"
    ],
    examPattern: [
      "Three parts: A (Scientific Aptitude), B (Core), C (Advanced)",
      "Duration: 3 hours",
      "Subject-specific syllabus",
      "Negative marking applicable"
    ],
    importantDates: "June and December annually",
    preparationRoadmap: [
      "Strengthen fundamental concepts",
      "Study subject comprehensively",
      "Practice previous year papers",
      "Focus on problem-solving skills"
    ],
    topResources: [
      "Standard M.Sc textbooks",
      "CSIR NET previous papers",
      "Subject-specific guidebooks"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "High",
    icon: "🔬"
  },
  // Tamil Nadu State Exams
  {
    id: "tnpsc-group-1",
    name: "TNPSC Group 1",
    fullName: "Tamil Nadu Public Service Commission Group 1 Services",
    description: "Prestigious state civil services exam for top administrative positions in Tamil Nadu government.",
    category: "State Government",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 21-32 years (relaxation for reserved categories)",
      "Knowledge of Tamil language (reading and writing)"
    ],
    examPattern: [
      "Prelims: General Studies (200 marks, 3 hours)",
      "Mains: 3 papers - Tamil, English, General Studies",
      "Each Mains paper: 250 marks",
      "Interview: 120 marks",
      "Negative marking in Prelims: 1/3 mark"
    ],
    importantDates: "Prelims: Variable, Mains: 3-4 months after Prelims",
    preparationRoadmap: [
      "Study 6th-12th Tamil Nadu State Board textbooks thoroughly",
      "Focus on Tamil Nadu History, Geography, and Culture",
      "Read The Hindu and Tamil newspapers daily",
      "Practice TNPSC previous year papers",
      "Prepare for essay and letter writing in Tamil",
      "Study Indian Constitution with TN perspective"
    ],
    topResources: [
      "Tamil Nadu State Board Books (6th-12th)",
      "Tamilnadu.com materials",
      "Dinamani/The Hindu Tamil Edition",
      "TNPSC Coaching materials",
      "Previous year TNPSC papers"
    ],
    avgAttempts: "2-4 attempts",
    difficultyLevel: "Very High",
    icon: "🏛️"
  },
  {
    id: "tnpsc-group-2",
    name: "TNPSC Group 2",
    fullName: "Tamil Nadu Public Service Commission Group 2 Services",
    description: "State level exam for Deputy Collector, DSP, and other administrative positions in Tamil Nadu.",
    category: "State Government",
    eligibility: [
      "Indian citizen",
      "Bachelor's degree from recognized university",
      "Age: 18-32 years (relaxation available)",
      "Proficiency in Tamil required"
    ],
    examPattern: [
      "Prelims: General Studies (100 questions, 200 marks)",
      "Mains: Written test (450 marks)",
      "Interview: 40 marks",
      "Duration: 3 hours each paper"
    ],
    importantDates: "Conducted periodically by TNPSC",
    preparationRoadmap: [
      "Complete Tamil Nadu State Board syllabus",
      "Focus on General Studies with TN focus",
      "Practice aptitude and reasoning",
      "Study current affairs regularly",
      "Take mock tests"
    ],
    topResources: [
      "State Board Books",
      "TNPSC Group 2 guides",
      "Current affairs magazines",
      "Online test series"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "High",
    icon: "📋"
  },
  {
    id: "tnpsc-group-4",
    name: "TNPSC Group 4",
    fullName: "Tamil Nadu Public Service Commission Group 4 VAO",
    description: "Entry-level exam for Village Administrative Officer and other clerical posts in Tamil Nadu.",
    category: "State Government",
    eligibility: [
      "Indian citizen",
      "10th or 12th pass (varies by post)",
      "Age: 18-30 years",
      "Domicile of Tamil Nadu preferred"
    ],
    examPattern: [
      "Single objective paper",
      "General Studies: 75 questions (150 marks)",
      "Aptitude & Mental Ability: 25 questions (50 marks)",
      "Duration: 3 hours",
      "Negative marking: 1/3 mark"
    ],
    importantDates: "Conducted annually/bi-annually",
    preparationRoadmap: [
      "Focus on 6th-10th State Board books",
      "Study Tamil Nadu GK thoroughly",
      "Practice mental ability questions",
      "Solve previous year papers",
      "Take online mock tests"
    ],
    topResources: [
      "State Board 6th-10th books",
      "TNPSC Group 4 guides",
      "Aptitude books",
      "Previous papers collections"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate",
    icon: "📝"
  },
  {
    id: "tntet",
    name: "TN TET",
    fullName: "Tamil Nadu Teacher Eligibility Test",
    description: "Mandatory eligibility test for teacher recruitment in Tamil Nadu government schools.",
    category: "Teaching",
    eligibility: [
      "Paper 1: D.Ed/B.Ed with 50% marks (for Classes 1-5)",
      "Paper 2: B.Ed with graduation (for Classes 6-8)",
      "Age: No upper limit",
      "Valid for 7 years"
    ],
    examPattern: [
      "Paper 1 (Primary): Child Development, Language (Tamil & English), Mathematics, EVS",
      "Paper 2 (Upper Primary): Child Development, Languages, Math/Science or Social Science",
      "150 questions, 150 marks each paper",
      "Duration: 2.5 hours",
      "No negative marking"
    ],
    importantDates: "Conducted annually by TRB",
    preparationRoadmap: [
      "Study Child Development & Pedagogy thoroughly",
      "Master NCERT books for subject content",
      "Practice TET model papers",
      "Focus on teaching methodologies",
      "Revise B.Ed notes"
    ],
    topResources: [
      "NCERT Books (1-8)",
      "TN TET guides by Sura/Kaviya",
      "Previous year TET papers",
      "Child Psychology textbooks"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate",
    icon: "👨‍🏫"
  },
  {
    id: "tn-trb",
    name: "TN TRB",
    fullName: "Tamil Nadu Teachers Recruitment Board",
    description: "Direct recruitment exam for PG Assistants, BT Assistants, and Lecturers in TN government schools and colleges.",
    category: "Teaching",
    eligibility: [
      "PG Assistant: Master's degree with B.Ed",
      "BT Assistant: Bachelor's degree with B.Ed",
      "Lecturer: Master's degree with NET/SET",
      "Age: 18-40 years"
    ],
    examPattern: [
      "Subject-specific objective paper",
      "150 questions (150 marks)",
      "Duration: 2.5-3 hours",
      "Educational Psychology questions included",
      "Negative marking in some categories"
    ],
    importantDates: "Notification released periodically",
    preparationRoadmap: [
      "Master subject content thoroughly",
      "Study educational psychology",
      "Practice TRB previous papers",
      "Focus on pedagogy aspects",
      "Join online test series"
    ],
    topResources: [
      "PG-level subject textbooks",
      "TRB-specific guides",
      "Previous year papers",
      "Educational Psychology books"
    ],
    avgAttempts: "1-3 attempts",
    difficultyLevel: "High",
    icon: "📚"
  },
  {
    id: "tnusrb-si",
    name: "TN SI",
    fullName: "Tamil Nadu Uniformed Services Recruitment Board Sub Inspector",
    description: "Recruitment exam for Sub Inspector of Police and other uniformed posts in Tamil Nadu.",
    category: "State Government",
    eligibility: [
      "Bachelor's degree from recognized university",
      "Age: 20-28 years (relaxation available)",
      "Height: Men 170cm, Women 159cm",
      "Physical fitness requirements"
    ],
    examPattern: [
      "Written Test: General Knowledge, Reasoning, Aptitude (200 marks)",
      "Physical Measurement Test",
      "Physical Efficiency Test",
      "Certificate Verification",
      "No negative marking"
    ],
    importantDates: "Notification released based on vacancies",
    preparationRoadmap: [
      "Study General Knowledge with TN focus",
      "Practice reasoning and aptitude",
      "Physical training for endurance tests",
      "Prepare for long-distance running",
      "Solve previous papers"
    ],
    topResources: [
      "TNUSRB exam guides",
      "Physical training centers",
      "GK books for competitive exams",
      "Previous year papers"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate to High",
    icon: "👮"
  },
  {
    id: "tnpsc-group-2a",
    name: "TNPSC Group 2A",
    fullName: "Tamil Nadu Public Service Commission Group 2A Services",
    description: "Non-interview posts exam for Assistant and Junior Assistant positions in TN government.",
    category: "State Government",
    eligibility: [
      "Bachelor's degree from recognized university",
      "Age: 18-32 years",
      "No interview - purely merit-based",
      "Reservation rules apply"
    ],
    examPattern: [
      "Single paper: 200 questions",
      "General Tamil/English: 100 questions",
      "General Studies: 100 questions",
      "Total: 300 marks",
      "Duration: 3 hours"
    ],
    importantDates: "Conducted based on vacancies",
    preparationRoadmap: [
      "Strong focus on Tamil language",
      "Study general studies comprehensively",
      "Practice previous year papers",
      "Improve speed and accuracy",
      "Take mock tests regularly"
    ],
    topResources: [
      "State Board textbooks",
      "Tamil language grammar books",
      "GK and Current Affairs books",
      "TNPSC coaching materials"
    ],
    avgAttempts: "1-2 attempts",
    difficultyLevel: "Moderate",
    icon: "📄"
  },
  {
    id: "anna-university",
    name: "Anna University Entrance",
    fullName: "Anna University Counselling (TNEA)",
    description: "Engineering admission counselling for Anna University affiliated colleges based on 12th marks and entrance scores.",
    category: "Engineering",
    eligibility: [
      "12th pass with Physics, Chemistry, and Mathematics",
      "Minimum 50% in PCM (45% for reserved)",
      "Tamil Nadu domicile for state quota",
      "Age: No upper limit"
    ],
    examPattern: [
      "Merit-based on 12th board marks",
      "Counselling process online",
      "Choice filling based on rank",
      "Document verification required"
    ],
    importantDates: "Counselling: May-August annually",
    preparationRoadmap: [
      "Focus on 12th board exams",
      "Score maximum in PCM subjects",
      "Research colleges and courses",
      "Prepare documents for counselling",
      "Understand seat allocation process"
    ],
    topResources: [
      "State Board 12th textbooks",
      "TNEA counselling guides",
      "College ranking websites",
      "Previous year cutoffs"
    ],
    avgAttempts: "1 attempt",
    difficultyLevel: "Moderate",
    icon: "🎓"
  },
  {
    id: "tn-mbbs",
    name: "TN Medical Selection",
    fullName: "Tamil Nadu NEET Counselling for MBBS/BDS",
    description: "State medical counselling for MBBS, BDS, and allied health science courses based on NEET score.",
    category: "Medical",
    eligibility: [
      "Valid NEET UG score",
      "12th with Physics, Chemistry, Biology",
      "Minimum 50% in PCB",
      "Tamil Nadu nativity for state quota"
    ],
    examPattern: [
      "Selection based on NEET score",
      "Online counselling process",
      "Choice filling and seat allotment",
      "7.5% quota for govt school students"
    ],
    importantDates: "Counselling: August-October annually",
    preparationRoadmap: [
      "Focus on NEET preparation",
      "Study Biology thoroughly",
      "Research medical colleges in TN",
      "Understand counselling process",
      "Keep documents ready"
    ],
    topResources: [
      "NEET preparation materials",
      "TN medical counselling guides",
      "Previous year NEET cutoffs for TN",
      "College information brochures"
    ],
    avgAttempts: "1-3 attempts (based on NEET)",
    difficultyLevel: "Very High",
    icon: "🏥"
  },
  {
    id: "tnset",
    name: "TN SET",
    fullName: "Tamil Nadu State Eligibility Test",
    description: "State-level eligibility test for Assistant Professor positions in Tamil Nadu colleges and universities.",
    category: "Teaching",
    eligibility: [
      "Master's degree with 55% marks",
      "Age: No upper limit",
      "Subjects as per UGC guidelines",
      "Valid for Tamil Nadu institutions"
    ],
    examPattern: [
      "Paper 1: General aptitude (50 MCQs)",
      "Paper 2: Subject-specific (100 MCQs)",
      "Duration: 1 hour + 2 hours",
      "No negative marking",
      "Minimum qualifying marks required"
    ],
    importantDates: "Conducted once/twice annually",
    preparationRoadmap: [
      "Study Paper 1 general topics",
      "Master subject content for Paper 2",
      "Practice previous SET/NET papers",
      "Focus on research methodology",
      "Take online mock tests"
    ],
    topResources: [
      "UGC NET/SET guides",
      "Subject-specific PG books",
      "Previous SET papers",
      "Research methodology books"
    ],
    avgAttempts: "2-3 attempts",
    difficultyLevel: "High",
    icon: "🎓"
  }
];

export const examCategories = [...new Set(exams.map(e => e.category))];