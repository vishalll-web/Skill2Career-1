export interface Question {
  id: number;
  text: string;
  category: string;
}

export const questions: Question[] = [
  // Analytical Questions (1-10)
  { id: 1, text: "I enjoy solving complex logical problems and puzzles.", category: "analytical" },
  { id: 2, text: "I enjoy working with numbers and financial data.", category: "analytical" },
  { id: 3, text: "I like analyzing data to find patterns and insights.", category: "analytical" },
  { id: 4, text: "I enjoy debugging code or finding errors in systems.", category: "analytical" },
  { id: 5, text: "I prefer making decisions based on facts and evidence.", category: "analytical" },
  { id: 6, text: "I enjoy creating spreadsheets and organizing information systematically.", category: "analytical" },
  { id: 7, text: "I like breaking down complex problems into smaller parts.", category: "analytical" },
  { id: 8, text: "I enjoy statistical analysis and probability calculations.", category: "analytical" },
  { id: 9, text: "I find satisfaction in optimizing processes for efficiency.", category: "analytical" },
  { id: 10, text: "I enjoy solving mathematical equations and formulas.", category: "analytical" },

  // Social Questions (11-20)
  { id: 11, text: "I prefer working with people rather than working alone.", category: "social" },
  { id: 12, text: "I enjoy helping others solve their problems.", category: "social" },
  { id: 13, text: "I am good at understanding others' emotions and feelings.", category: "social" },
  { id: 14, text: "I enjoy participating in group discussions and debates.", category: "social" },
  { id: 15, text: "I like mentoring or teaching others new skills.", category: "social" },
  { id: 16, text: "I find it easy to network and build professional relationships.", category: "social" },
  { id: 17, text: "I enjoy mediating conflicts between people.", category: "social" },
  { id: 18, text: "I am comfortable giving presentations to large groups.", category: "social" },
  { id: 19, text: "I enjoy volunteering and community service activities.", category: "social" },
  { id: 20, text: "I like collaborating with diverse teams on projects.", category: "social" },

  // Creative Questions (21-30)
  { id: 21, text: "I like creating visual designs and artistic content.", category: "creative" },
  { id: 22, text: "I enjoy writing stories, poems, or creative content.", category: "creative" },
  { id: 23, text: "I often think of new and innovative ideas.", category: "creative" },
  { id: 24, text: "I enjoy music, painting, or other artistic activities.", category: "creative" },
  { id: 25, text: "I like experimenting with new ways of doing things.", category: "creative" },
  { id: 26, text: "I enjoy photography and visual storytelling.", category: "creative" },
  { id: 27, text: "I like designing user interfaces and digital experiences.", category: "creative" },
  { id: 28, text: "I enjoy brainstorming sessions and ideation workshops.", category: "creative" },
  { id: 29, text: "I am drawn to advertising and marketing campaigns.", category: "creative" },
  { id: 30, text: "I like creating content for social media platforms.", category: "creative" },

  // Technical Questions (31-40)
  { id: 31, text: "I enjoy understanding how things work at a technical level.", category: "technical" },
  { id: 32, text: "I am interested in learning programming and coding.", category: "technical" },
  { id: 33, text: "I like working with machines, tools, or equipment.", category: "technical" },
  { id: 34, text: "I enjoy building or fixing electronic devices.", category: "technical" },
  { id: 35, text: "I am fascinated by emerging technologies like AI and robotics.", category: "technical" },
  { id: 36, text: "I enjoy setting up and configuring computer networks.", category: "technical" },
  { id: 37, text: "I like learning about cybersecurity and data protection.", category: "technical" },
  { id: 38, text: "I enjoy working with databases and managing data systems.", category: "technical" },
  { id: 39, text: "I am interested in cloud computing and infrastructure.", category: "technical" },
  { id: 40, text: "I like developing mobile applications and software.", category: "technical" },

  // Leadership Questions (41-50)
  { id: 41, text: "I enjoy persuading and influencing others.", category: "leadership" },
  { id: 42, text: "I am comfortable taking charge in group situations.", category: "leadership" },
  { id: 43, text: "I enjoy setting goals and achieving them.", category: "leadership" },
  { id: 44, text: "I am good at motivating others to perform better.", category: "leadership" },
  { id: 45, text: "I like organizing and planning events or projects.", category: "leadership" },
  { id: 46, text: "I enjoy making strategic decisions for long-term success.", category: "leadership" },
  { id: 47, text: "I am comfortable handling high-pressure situations.", category: "leadership" },
  { id: 48, text: "I like delegating tasks and managing team workloads.", category: "leadership" },
  { id: 49, text: "I enjoy negotiating deals and contracts.", category: "leadership" },
  { id: 50, text: "I am interested in entrepreneurship and starting businesses.", category: "leadership" },

  // Investigative Questions (51-60)
  { id: 51, text: "I am interested in understanding human behavior and psychology.", category: "investigative" },
  { id: 52, text: "I enjoy conducting research and experiments.", category: "investigative" },
  { id: 53, text: "I like asking questions and seeking deeper understanding.", category: "investigative" },
  { id: 54, text: "I enjoy reading scientific articles and journals.", category: "investigative" },
  { id: 55, text: "I am curious about how the natural world works.", category: "investigative" },
  { id: 56, text: "I enjoy analyzing case studies and real-world scenarios.", category: "investigative" },
  { id: 57, text: "I like exploring historical events and their causes.", category: "investigative" },
  { id: 58, text: "I am interested in medical research and healthcare innovations.", category: "investigative" },
  { id: 59, text: "I enjoy studying economics and market trends.", category: "investigative" },
  { id: 60, text: "I like investigating environmental issues and sustainability.", category: "investigative" },

  // Practical/Hands-on Questions (61-70)
  { id: 61, text: "I prefer hands-on work over theoretical discussions.", category: "practical" },
  { id: 62, text: "I enjoy physical activities and outdoor work.", category: "practical" },
  { id: 63, text: "I like construction, carpentry, or building things.", category: "practical" },
  { id: 64, text: "I am interested in agriculture and farming techniques.", category: "practical" },
  { id: 65, text: "I enjoy cooking and culinary arts.", category: "practical" },
  { id: 66, text: "I like automotive work and vehicle maintenance.", category: "practical" },
  { id: 67, text: "I enjoy healthcare tasks like nursing or caregiving.", category: "practical" },
  { id: 68, text: "I am interested in fitness training and sports coaching.", category: "practical" },
  { id: 69, text: "I like working in hospitality and customer service.", category: "practical" },
  { id: 70, text: "I enjoy event management and logistics coordination.", category: "practical" },

  // Communication Questions (71-80)
  { id: 71, text: "I enjoy writing reports and documentation.", category: "communication" },
  { id: 72, text: "I like interviewing people and gathering information.", category: "communication" },
  { id: 73, text: "I am interested in journalism and news reporting.", category: "communication" },
  { id: 74, text: "I enjoy creating video content and vlogging.", category: "communication" },
  { id: 75, text: "I like public speaking and hosting events.", category: "communication" },
  { id: 76, text: "I am interested in foreign languages and translation.", category: "communication" },
  { id: 77, text: "I enjoy writing blogs and articles on various topics.", category: "communication" },
  { id: 78, text: "I like copywriting and advertising content creation.", category: "communication" },
  { id: 79, text: "I enjoy podcasting and audio content production.", category: "communication" },
  { id: 80, text: "I am interested in corporate communications and PR.", category: "communication" },
];

export const options = [
  { value: 1, label: "Never" },
  { value: 2, label: "Rarely" },
  { value: 3, label: "Sometimes" },
  { value: 4, label: "Often" },
  { value: 5, label: "Always" },
];

export const categories = [
  { id: "analytical", name: "Analytical", color: "primary", description: "Logical thinking and problem-solving" },
  { id: "social", name: "Social", color: "accent", description: "Working with people and communication" },
  { id: "creative", name: "Creative", color: "primary", description: "Artistic expression and innovation" },
  { id: "technical", name: "Technical", color: "accent", description: "Working with technology and tools" },
  { id: "leadership", name: "Leadership", color: "primary", description: "Managing and influencing others" },
  { id: "investigative", name: "Investigative", color: "accent", description: "Research and exploration" },
  { id: "practical", name: "Practical", color: "primary", description: "Hands-on work and physical activities" },
  { id: "communication", name: "Communication", color: "accent", description: "Writing, speaking, and media" },
];
