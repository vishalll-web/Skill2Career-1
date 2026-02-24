// Career images mapping - using high-quality Unsplash images for each career
export const careerImages: Record<string, string> = {
  // Technology
  "1": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80", // Software Engineer
  "2": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Data Scientist
  "9": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80", // Cloud Architect
  "10": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80", // Cybersecurity Analyst
  "11": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", // AI/ML Engineer
  "12": "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80", // Blockchain Developer
  
  // Design
  "3": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", // UI/UX Designer
  "13": "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80", // Graphic Designer
  "14": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80", // Motion Designer
  
  // Finance
  "4": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80", // Chartered Accountant
  "15": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80", // Investment Banker
  "16": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", // Financial Analyst
  "17": "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&q=80", // Actuary
  
  // Healthcare
  "5": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80", // Doctor
  "18": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", // Nurse
  "19": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80", // Pharmacist
  "20": "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80", // Physiotherapist
  
  // Marketing
  "6": "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&q=80", // Digital Marketer
  "21": "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80", // Brand Manager
  "22": "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80", // Content Strategist
  
  // Engineering
  "7": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80", // Civil Engineer
  "23": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80", // Mechanical Engineer
  "24": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80", // Electrical Engineer
  "25": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80", // Aerospace Engineer
  
  // Law
  "8": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80", // Lawyer
  "26": "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=800&q=80", // Corporate Lawyer
  "27": "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80", // Legal Consultant
  
  // Government
  "28": "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80", // IAS Officer
  "29": "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80", // IPS Officer
  "30": "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=800&q=80", // Bank PO
  
  // Education
  "31": "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80", // Professor
  "32": "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80", // School Teacher
  "33": "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80", // Corporate Trainer
  
  // Media & Entertainment
  "34": "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&q=80", // Journalist
  "35": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80", // Film Director
  "36": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80", // Music Producer
  
  // Hospitality & Travel
  "37": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", // Hotel Manager
  "38": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80", // Event Manager
  "39": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", // Travel Consultant
  "40": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", // Chef
};

// Get image for a career, with fallback
export const getCareerImage = (careerId: string): string => {
  return careerImages[careerId] || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80";
};
