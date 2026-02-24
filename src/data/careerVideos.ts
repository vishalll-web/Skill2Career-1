export interface CareerVideo {
  videoId: string;
  title: string;
  duration: string;
}

export interface MultilingualVideos {
  en: CareerVideo[];
  hi: CareerVideo[];
  ta: CareerVideo[];
}

export const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "हिंदी", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
];

// Multilingual career videos for each career
export const careerVideos: Record<string, MultilingualVideos> = {
  // Software Engineer
  "1": {
    en: [
      { videoId: "bJzb-RuUcMU", title: "What Does a Software Engineer Actually Do?", duration: "12:45" },
      { videoId: "Uo3cL4nrGOk", title: "Software Engineering Full Course", duration: "18:30" },
      { videoId: "XKu_SEDAykw", title: "How to Become a Software Developer", duration: "14:15" },
    ],
    hi: [
      { videoId: "l4A1S9ZLZ6A", title: "Software Engineer कैसे बनें? Complete Guide in Hindi", duration: "15:30" },
      { videoId: "MoQHjlnHnDo", title: "Software Engineering क्या है? Full Explanation", duration: "12:00" },
      { videoId: "DHvZLI7Db8E", title: "Software Developer बनने की पूरी जानकारी", duration: "20:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "Software Engineer ஆவது எப்படி? Complete Guide in Tamil", duration: "16:00" },
      { videoId: "Jee_0jy_yNI", title: "Software Engineering பற்றி முழு விளக்கம்", duration: "14:30" },
      { videoId: "6mbwJ2xhgzM", title: "IT துறையில் வேலை பெறுவது எப்படி?", duration: "18:00" },
    ],
  },
  // Data Scientist
  "2": {
    en: [
      { videoId: "ua-CiDNNj30", title: "What is Data Science? Full Introduction", duration: "10:20" },
      { videoId: "X3paOmcrTjQ", title: "Data Science In 5 Minutes", duration: "5:00" },
      { videoId: "dcIWT1bSX0c", title: "Data Analyst vs Data Scientist", duration: "8:45" },
    ],
    hi: [
      { videoId: "j8AT3L1wC1k", title: "Data Science क्या है? Complete Guide in Hindi", duration: "18:30" },
      { videoId: "jLSqe0Z46TE", title: "Data Scientist कैसे बनें? Roadmap in Hindi", duration: "22:00" },
      { videoId: "1g5JqHjWaBo", title: "Data Science में Career कैसे बनाएं?", duration: "15:45" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Data Science என்றால் என்ன? Tamil Explanation", duration: "14:00" },
      { videoId: "Jzz5JqkQqLo", title: "Data Scientist ஆவது எப்படி? Complete Roadmap", duration: "20:00" },
      { videoId: "9yl0XTYMQ0o", title: "Data Science துறையில் வேலை வாய்ப்புகள்", duration: "16:30" },
    ],
  },
  // Full Stack Developer
  "3": {
    en: [
      { videoId: "c9Wg6Cb_YlU", title: "Full Stack Development Tutorial", duration: "15:30" },
      { videoId: "wIuVvCuiJhU", title: "Web Development Full Course", duration: "20:00" },
      { videoId: "YiLUYf4HDh4", title: "Full Stack Developer Career Guide", duration: "18:45" },
    ],
    hi: [
      { videoId: "Vi9bxu-M-ag", title: "Full Stack Developer कैसे बनें? Complete Roadmap", duration: "25:00" },
      { videoId: "6mbwJ2xhgzM", title: "Web Development सीखें हिंदी में", duration: "18:30" },
      { videoId: "Jee_0jy_yNI", title: "Frontend vs Backend vs Full Stack", duration: "14:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "Full Stack Developer ஆவது எப்படி? Tamil Guide", duration: "22:00" },
      { videoId: "9yl0XTYMQ0o", title: "Web Development கற்றுக்கொள்வது எப்படி?", duration: "16:00" },
      { videoId: "RBSUwFGa6Fk", title: "Software துறையில் சிறந்த வேலை வாய்ப்புகள்", duration: "14:30" },
    ],
  },
  // DevOps Engineer
  "4": {
    en: [
      { videoId: "0yWAtQ6wYNM", title: "DevOps Explained in 5 Minutes", duration: "5:30" },
      { videoId: "j5Zsa_eOXeY", title: "DevOps Engineering Course for Beginners", duration: "45:00" },
      { videoId: "Xrgk023l4lI", title: "DevOps Tools and Technologies", duration: "22:00" },
    ],
    hi: [
      { videoId: "kBV8gPzZNHw", title: "DevOps क्या है? Complete Guide in Hindi", duration: "18:00" },
      { videoId: "LqbGiG35uSc", title: "DevOps Engineer कैसे बनें?", duration: "25:00" },
      { videoId: "Vi9bxu-M-ag", title: "DevOps Tools सीखें हिंदी में", duration: "20:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "DevOps என்றால் என்ன? Tamil Explanation", duration: "16:00" },
      { videoId: "6mbwJ2xhgzM", title: "DevOps Engineer ஆவது எப்படி?", duration: "20:00" },
      { videoId: "Jee_0jy_yNI", title: "Cloud Computing பற்றி தமிழில்", duration: "18:00" },
    ],
  },
  // Cybersecurity Analyst
  "5": {
    en: [
      { videoId: "inWWhr5tnEA", title: "What is Cybersecurity?", duration: "8:30" },
      { videoId: "hXSFdwIOfnE", title: "Cybersecurity Full Course for Beginners", duration: "48:00" },
      { videoId: "PlHnamdwGmw", title: "How to Become a Cybersecurity Expert", duration: "15:00" },
    ],
    hi: [
      { videoId: "LqbGiG35uSc", title: "Cybersecurity क्या है? Hindi Guide", duration: "20:00" },
      { videoId: "kBV8gPzZNHw", title: "Ethical Hacking सीखें हिंदी में", duration: "25:00" },
      { videoId: "Vi9bxu-M-ag", title: "Cybersecurity में Career कैसे बनाएं?", duration: "18:00" },
    ],
    ta: [
      { videoId: "9yl0XTYMQ0o", title: "Cybersecurity என்றால் என்ன? Tamil", duration: "15:00" },
      { videoId: "RBSUwFGa6Fk", title: "Ethical Hacking கற்றுக்கொள்வது எப்படி?", duration: "22:00" },
      { videoId: "Jzz5JqkQqLo", title: "Cybersecurity துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // AI/ML Engineer
  "6": {
    en: [
      { videoId: "ukzFI9rgwfU", title: "What is AI and Machine Learning?", duration: "12:00" },
      { videoId: "i_LwzRVP7bg", title: "Machine Learning Full Course", duration: "60:00" },
      { videoId: "GwIo3gDZCVQ", title: "How to Become an AI Engineer", duration: "18:00" },
    ],
    hi: [
      { videoId: "j8AT3L1wC1k", title: "AI और Machine Learning क्या है? Hindi", duration: "22:00" },
      { videoId: "jLSqe0Z46TE", title: "ML Engineer कैसे बनें? Complete Guide", duration: "28:00" },
      { videoId: "1g5JqHjWaBo", title: "Artificial Intelligence सीखें हिंदी में", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "AI என்றால் என்ன? Tamil Explanation", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "Machine Learning தமிழில் கற்றுக்கொள்ளுங்கள்", duration: "24:00" },
      { videoId: "9yl0XTYMQ0o", title: "AI துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // UI/UX Designer
  "7": {
    en: [
      { videoId: "c9Wg6Cb_YlU", title: "UI/UX Design Tutorial for Beginners", duration: "15:30" },
      { videoId: "wIuVvCuiJhU", title: "Figma Tutorial - A Free UI Design Tool", duration: "20:00" },
      { videoId: "YiLUYf4HDh4", title: "UX Design Career Guide", duration: "18:45" },
    ],
    hi: [
      { videoId: "MoQHjlnHnDo", title: "UI/UX Design क्या है? Hindi Guide", duration: "18:00" },
      { videoId: "DHvZLI7Db8E", title: "Figma सीखें हिंदी में", duration: "25:00" },
      { videoId: "l4A1S9ZLZ6A", title: "UX Designer कैसे बनें?", duration: "20:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "UI/UX Design என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "6mbwJ2xhgzM", title: "Figma கற்றுக்கொள்வது எப்படி?", duration: "22:00" },
      { videoId: "Jee_0jy_yNI", title: "Design துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // Graphic Designer
  "8": {
    en: [
      { videoId: "YqQx75OPRa0", title: "Graphic Design Tutorial for Beginners", duration: "20:00" },
      { videoId: "9QTCvayLhCA", title: "Adobe Photoshop Full Course", duration: "45:00" },
      { videoId: "WONZVnlam6U", title: "How to Become a Graphic Designer", duration: "15:00" },
    ],
    hi: [
      { videoId: "MoQHjlnHnDo", title: "Graphic Design क्या है? Hindi Tutorial", duration: "18:00" },
      { videoId: "DHvZLI7Db8E", title: "Photoshop सीखें हिंदी में", duration: "30:00" },
      { videoId: "l4A1S9ZLZ6A", title: "Graphic Designer कैसे बनें?", duration: "22:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "Graphic Design என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "6mbwJ2xhgzM", title: "Photoshop கற்றுக்கொள்வது எப்படி?", duration: "25:00" },
      { videoId: "Jee_0jy_yNI", title: "Design துறையில் Career", duration: "18:00" },
    ],
  },
  // Product Designer
  "9": {
    en: [
      { videoId: "c9Wg6Cb_YlU", title: "Product Design Process Explained", duration: "18:00" },
      { videoId: "wIuVvCuiJhU", title: "Design Thinking Workshop", duration: "25:00" },
      { videoId: "YiLUYf4HDh4", title: "Product Designer Career Path", duration: "20:00" },
    ],
    hi: [
      { videoId: "MoQHjlnHnDo", title: "Product Design क्या है? Hindi", duration: "18:00" },
      { videoId: "DHvZLI7Db8E", title: "Design Thinking सीखें हिंदी में", duration: "22:00" },
      { videoId: "l4A1S9ZLZ6A", title: "Product Designer कैसे बनें?", duration: "20:00" },
    ],
    ta: [
      { videoId: "LyfCMGdh4fE", title: "Product Design என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "6mbwJ2xhgzM", title: "Design Thinking தமிழில்", duration: "20:00" },
      { videoId: "Jee_0jy_yNI", title: "Product Designer ஆவது எப்படி?", duration: "18:00" },
    ],
  },
  // Chartered Accountant
  "10": {
    en: [
      { videoId: "uyfqVmSR5Xk", title: "Chartered Accountant Course Complete Guide", duration: "14:00" },
      { videoId: "uyZVwwBO5H8", title: "How to Become a CA in India", duration: "25:30" },
      { videoId: "RN2WH6KhqKo", title: "CA vs MBA - Which is Better?", duration: "12:15" },
    ],
    hi: [
      { videoId: "uyfqVmSR5Xk", title: "CA कैसे बनें? Complete Guide in Hindi", duration: "28:00" },
      { videoId: "uyZVwwBO5H8", title: "Chartered Accountant की पूरी जानकारी", duration: "22:00" },
      { videoId: "RN2WH6KhqKo", title: "CA Foundation की तैयारी कैसे करें?", duration: "18:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "CA ஆவது எப்படி? Tamil Guide", duration: "25:00" },
      { videoId: "Jzz5JqkQqLo", title: "Chartered Accountant முழு விளக்கம்", duration: "20:00" },
      { videoId: "9yl0XTYMQ0o", title: "CA படிப்பு பற்றி தமிழில்", duration: "22:00" },
    ],
  },
  // Investment Banker
  "11": {
    en: [
      { videoId: "WEDIj9JBTC8", title: "What is Investment Banking?", duration: "12:00" },
      { videoId: "zzYfDrMaT6k", title: "Investment Banking Career Guide", duration: "20:00" },
      { videoId: "AWgTy5nLqSs", title: "How to Become an Investment Banker", duration: "18:00" },
    ],
    hi: [
      { videoId: "uyfqVmSR5Xk", title: "Investment Banking क्या है? Hindi", duration: "18:00" },
      { videoId: "uyZVwwBO5H8", title: "Investment Banker कैसे बनें?", duration: "22:00" },
      { videoId: "RN2WH6KhqKo", title: "Finance में Career कैसे बनाएं?", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Investment Banking என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "Investment Banker ஆவது எப்படி?", duration: "20:00" },
      { videoId: "9yl0XTYMQ0o", title: "Finance துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // Financial Analyst
  "12": {
    en: [
      { videoId: "WEDIj9JBTC8", title: "What Does a Financial Analyst Do?", duration: "10:00" },
      { videoId: "zzYfDrMaT6k", title: "Financial Analysis Complete Course", duration: "35:00" },
      { videoId: "AWgTy5nLqSs", title: "How to Become a Financial Analyst", duration: "15:00" },
    ],
    hi: [
      { videoId: "uyfqVmSR5Xk", title: "Financial Analyst क्या है? Hindi", duration: "18:00" },
      { videoId: "uyZVwwBO5H8", title: "Financial Analysis सीखें हिंदी में", duration: "25:00" },
      { videoId: "RN2WH6KhqKo", title: "Financial Analyst कैसे बनें?", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Financial Analyst என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "Financial Analysis தமிழில் கற்றுக்கொள்ளுங்கள்", duration: "22:00" },
      { videoId: "9yl0XTYMQ0o", title: "Finance துறையில் Career", duration: "18:00" },
    ],
  },
  // Doctor (MBBS)
  "13": {
    en: [
      { videoId: "OA_CndlBu0g", title: "How to Become a Doctor - Complete Roadmap", duration: "16:45" },
      { videoId: "XbGs_qK2PQA", title: "NEET Preparation Strategy", duration: "20:00" },
      { videoId: "2WL4xikmkHY", title: "Life of a Medical Student", duration: "12:30" },
    ],
    hi: [
      { videoId: "OA_CndlBu0g", title: "Doctor कैसे बनें? Complete Guide Hindi", duration: "25:00" },
      { videoId: "XbGs_qK2PQA", title: "NEET की तैयारी कैसे करें?", duration: "30:00" },
      { videoId: "2WL4xikmkHY", title: "MBBS की पूरी जानकारी हिंदी में", duration: "22:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Doctor ஆவது எப்படி? Tamil Guide", duration: "25:00" },
      { videoId: "Jzz5JqkQqLo", title: "NEET தேர்வுக்கு தயாராவது எப்படி?", duration: "28:00" },
      { videoId: "9yl0XTYMQ0o", title: "MBBS படிப்பு பற்றி தமிழில்", duration: "22:00" },
    ],
  },
  // Pharmacist
  "14": {
    en: [
      { videoId: "KNQRqAoT-2c", title: "What Does a Pharmacist Do?", duration: "10:00" },
      { videoId: "W_IzYUJANfk", title: "How to Become a Pharmacist", duration: "15:00" },
      { videoId: "0EJDhEb6pYk", title: "Pharmacy Career Guide", duration: "12:00" },
    ],
    hi: [
      { videoId: "OA_CndlBu0g", title: "Pharmacist कैसे बनें? Hindi Guide", duration: "18:00" },
      { videoId: "XbGs_qK2PQA", title: "B.Pharm vs D.Pharm - कौन सा बेहतर?", duration: "15:00" },
      { videoId: "2WL4xikmkHY", title: "Pharmacy में Career कैसे बनाएं?", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Pharmacist ஆவது எப்படி? Tamil", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "Pharmacy படிப்பு பற்றி தமிழில்", duration: "18:00" },
      { videoId: "9yl0XTYMQ0o", title: "Pharmacy துறையில் வேலை வாய்ப்புகள்", duration: "15:00" },
    ],
  },
  // Physiotherapist
  "15": {
    en: [
      { videoId: "2WL4xikmkHY", title: "What is Physiotherapy?", duration: "10:00" },
      { videoId: "OA_CndlBu0g", title: "How to Become a Physiotherapist", duration: "15:00" },
      { videoId: "XbGs_qK2PQA", title: "BPT Course Complete Guide", duration: "18:00" },
    ],
    hi: [
      { videoId: "OA_CndlBu0g", title: "Physiotherapist कैसे बनें? Hindi", duration: "18:00" },
      { videoId: "XbGs_qK2PQA", title: "BPT Course की पूरी जानकारी", duration: "20:00" },
      { videoId: "2WL4xikmkHY", title: "Physiotherapy में Career", duration: "15:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Physiotherapist ஆவது எப்படி? Tamil", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "BPT படிப்பு பற்றி தமிழில்", duration: "18:00" },
      { videoId: "9yl0XTYMQ0o", title: "Physiotherapy துறையில் வேலை", duration: "15:00" },
    ],
  },
  // Digital Marketing Manager
  "16": {
    en: [
      { videoId: "bixR-KIJKYM", title: "Digital Marketing Full Course for Beginners", duration: "18:00" },
      { videoId: "nU-IIXBWlS4", title: "What is Digital Marketing?", duration: "12:30" },
      { videoId: "TnSg3PBQNNA", title: "Social Media Marketing Complete Guide", duration: "20:15" },
    ],
    hi: [
      { videoId: "bixR-KIJKYM", title: "Digital Marketing क्या है? Hindi", duration: "22:00" },
      { videoId: "nU-IIXBWlS4", title: "Digital Marketing सीखें हिंदी में", duration: "25:00" },
      { videoId: "TnSg3PBQNNA", title: "Social Media Marketing हिंदी में", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Digital Marketing என்றால் என்ன? Tamil", duration: "18:00" },
      { videoId: "Jzz5JqkQqLo", title: "Digital Marketing தமிழில் கற்றுக்கொள்ளுங்கள்", duration: "22:00" },
      { videoId: "9yl0XTYMQ0o", title: "Online Marketing துறையில் வேலை", duration: "16:00" },
    ],
  },
  // Content Marketing Specialist
  "17": {
    en: [
      { videoId: "bixR-KIJKYM", title: "Content Marketing Strategy Guide", duration: "15:00" },
      { videoId: "nU-IIXBWlS4", title: "How to Become a Content Marketer", duration: "12:00" },
      { videoId: "TnSg3PBQNNA", title: "Content Writing for Marketing", duration: "18:00" },
    ],
    hi: [
      { videoId: "bixR-KIJKYM", title: "Content Marketing क्या है? Hindi", duration: "18:00" },
      { videoId: "nU-IIXBWlS4", title: "Content Writer कैसे बनें?", duration: "15:00" },
      { videoId: "TnSg3PBQNNA", title: "Content Marketing सीखें हिंदी में", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Content Marketing என்றால் என்ன? Tamil", duration: "16:00" },
      { videoId: "Jzz5JqkQqLo", title: "Content Writer ஆவது எப்படி?", duration: "18:00" },
      { videoId: "9yl0XTYMQ0o", title: "Content துறையில் வேலை வாய்ப்புகள்", duration: "15:00" },
    ],
  },
  // Brand Manager
  "18": {
    en: [
      { videoId: "bixR-KIJKYM", title: "What Does a Brand Manager Do?", duration: "12:00" },
      { videoId: "nU-IIXBWlS4", title: "Brand Management Complete Guide", duration: "18:00" },
      { videoId: "TnSg3PBQNNA", title: "How to Become a Brand Manager", duration: "15:00" },
    ],
    hi: [
      { videoId: "bixR-KIJKYM", title: "Brand Manager क्या है? Hindi", duration: "16:00" },
      { videoId: "nU-IIXBWlS4", title: "Brand Management सीखें हिंदी में", duration: "20:00" },
      { videoId: "TnSg3PBQNNA", title: "Brand Manager कैसे बनें?", duration: "18:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Brand Manager என்றால் என்ன? Tamil", duration: "15:00" },
      { videoId: "Jzz5JqkQqLo", title: "Brand Management தமிழில்", duration: "18:00" },
      { videoId: "9yl0XTYMQ0o", title: "Marketing துறையில் வேலை", duration: "16:00" },
    ],
  },
  // Civil Engineer
  "19": {
    en: [
      { videoId: "rRqjT8j1iKE", title: "Civil Engineering Basics", duration: "14:30" },
      { videoId: "gVDJiWWN0i0", title: "AutoCAD Tutorial for Beginners", duration: "26:00" },
      { videoId: "DRSQujdNjPw", title: "Career in Civil Engineering", duration: "18:45" },
    ],
    hi: [
      { videoId: "rRqjT8j1iKE", title: "Civil Engineer कैसे बनें? Hindi", duration: "20:00" },
      { videoId: "gVDJiWWN0i0", title: "AutoCAD सीखें हिंदी में", duration: "30:00" },
      { videoId: "DRSQujdNjPw", title: "Civil Engineering की पूरी जानकारी", duration: "22:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Civil Engineer ஆவது எப்படி? Tamil", duration: "18:00" },
      { videoId: "Jzz5JqkQqLo", title: "AutoCAD தமிழில் கற்றுக்கொள்ளுங்கள்", duration: "25:00" },
      { videoId: "9yl0XTYMQ0o", title: "Civil Engineering துறையில் வேலை", duration: "20:00" },
    ],
  },
  // Mechanical Engineer
  "20": {
    en: [
      { videoId: "rRqjT8j1iKE", title: "Mechanical Engineering Explained", duration: "15:00" },
      { videoId: "gVDJiWWN0i0", title: "SolidWorks Tutorial for Beginners", duration: "28:00" },
      { videoId: "DRSQujdNjPw", title: "Mechanical Engineering Career Guide", duration: "18:00" },
    ],
    hi: [
      { videoId: "rRqjT8j1iKE", title: "Mechanical Engineer कैसे बनें? Hindi", duration: "22:00" },
      { videoId: "gVDJiWWN0i0", title: "SolidWorks सीखें हिंदी में", duration: "30:00" },
      { videoId: "DRSQujdNjPw", title: "Mechanical Engineering में Career", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Mechanical Engineer ஆவது எப்படி? Tamil", duration: "20:00" },
      { videoId: "Jzz5JqkQqLo", title: "Engineering படிப்பு பற்றி தமிழில்", duration: "22:00" },
      { videoId: "9yl0XTYMQ0o", title: "Mechanical துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // Electrical Engineer
  "21": {
    en: [
      { videoId: "rRqjT8j1iKE", title: "Electrical Engineering Basics", duration: "16:00" },
      { videoId: "gVDJiWWN0i0", title: "Circuit Design Tutorial", duration: "25:00" },
      { videoId: "DRSQujdNjPw", title: "Electrical Engineering Career", duration: "18:00" },
    ],
    hi: [
      { videoId: "rRqjT8j1iKE", title: "Electrical Engineer कैसे बनें? Hindi", duration: "20:00" },
      { videoId: "gVDJiWWN0i0", title: "Electrical Engineering सीखें हिंदी में", duration: "28:00" },
      { videoId: "DRSQujdNjPw", title: "Electrical Engineering में Career", duration: "22:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Electrical Engineer ஆவது எப்படி? Tamil", duration: "18:00" },
      { videoId: "Jzz5JqkQqLo", title: "Electrical Engineering தமிழில்", duration: "22:00" },
      { videoId: "9yl0XTYMQ0o", title: "Electrical துறையில் வேலை", duration: "16:00" },
    ],
  },
  // Corporate Lawyer
  "22": {
    en: [
      { videoId: "oLlH2-5KOOA", title: "How to Become a Lawyer in India", duration: "15:00" },
      { videoId: "hL8MGwLqXvM", title: "CLAT Exam Preparation Tips", duration: "24:30" },
      { videoId: "vQVMEJyuRu8", title: "Career in Law - Complete Guide", duration: "20:00" },
    ],
    hi: [
      { videoId: "oLlH2-5KOOA", title: "Lawyer कैसे बनें? Hindi Guide", duration: "22:00" },
      { videoId: "hL8MGwLqXvM", title: "CLAT की तैयारी कैसे करें?", duration: "28:00" },
      { videoId: "vQVMEJyuRu8", title: "Law में Career कैसे बनाएं?", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Lawyer ஆவது எப்படி? Tamil Guide", duration: "20:00" },
      { videoId: "Jzz5JqkQqLo", title: "CLAT தேர்வுக்கு தயாராவது எப்படி?", duration: "25:00" },
      { videoId: "9yl0XTYMQ0o", title: "Law துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // Criminal Lawyer
  "23": {
    en: [
      { videoId: "oLlH2-5KOOA", title: "What Does a Criminal Lawyer Do?", duration: "12:00" },
      { videoId: "hL8MGwLqXvM", title: "How to Become a Criminal Lawyer", duration: "18:00" },
      { videoId: "vQVMEJyuRu8", title: "Criminal Law Career Guide", duration: "15:00" },
    ],
    hi: [
      { videoId: "oLlH2-5KOOA", title: "Criminal Lawyer कैसे बनें? Hindi", duration: "20:00" },
      { videoId: "hL8MGwLqXvM", title: "Criminal Law की पूरी जानकारी", duration: "22:00" },
      { videoId: "vQVMEJyuRu8", title: "Court में Practice कैसे करें?", duration: "18:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Criminal Lawyer ஆவது எப்படி? Tamil", duration: "18:00" },
      { videoId: "Jzz5JqkQqLo", title: "Criminal Law பற்றி தமிழில்", duration: "20:00" },
      { videoId: "9yl0XTYMQ0o", title: "Court Practice துறையில் Career", duration: "16:00" },
    ],
  },
  // IAS Officer
  "24": {
    en: [
      { videoId: "2GQLzl7qN5M", title: "How to Become an IAS Officer", duration: "20:00" },
      { videoId: "7xNQ1yCf-RA", title: "UPSC Preparation Strategy", duration: "30:00" },
      { videoId: "WDZkfpYxrpQ", title: "Life of an IAS Officer", duration: "15:00" },
    ],
    hi: [
      { videoId: "2GQLzl7qN5M", title: "IAS Officer कैसे बनें? Hindi Guide", duration: "28:00" },
      { videoId: "7xNQ1yCf-RA", title: "UPSC की तैयारी कैसे करें?", duration: "35:00" },
      { videoId: "WDZkfpYxrpQ", title: "IAS की पूरी जानकारी हिंदी में", duration: "25:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "IAS Officer ஆவது எப்படி? Tamil", duration: "25:00" },
      { videoId: "Jzz5JqkQqLo", title: "UPSC தேர்வுக்கு தயாராவது எப்படி?", duration: "30:00" },
      { videoId: "9yl0XTYMQ0o", title: "Civil Services பற்றி தமிழில்", duration: "22:00" },
    ],
  },
  // Bank PO
  "25": {
    en: [
      { videoId: "2GQLzl7qN5M", title: "How to Become a Bank PO", duration: "15:00" },
      { videoId: "7xNQ1yCf-RA", title: "IBPS PO Preparation Guide", duration: "22:00" },
      { videoId: "WDZkfpYxrpQ", title: "Banking Career Complete Guide", duration: "18:00" },
    ],
    hi: [
      { videoId: "2GQLzl7qN5M", title: "Bank PO कैसे बनें? Hindi Guide", duration: "22:00" },
      { videoId: "7xNQ1yCf-RA", title: "IBPS PO की तैयारी कैसे करें?", duration: "28:00" },
      { videoId: "WDZkfpYxrpQ", title: "Banking में Career कैसे बनाएं?", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "Bank PO ஆவது எப்படி? Tamil", duration: "20:00" },
      { videoId: "Jzz5JqkQqLo", title: "IBPS தேர்வுக்கு தயாராவது எப்படி?", duration: "25:00" },
      { videoId: "9yl0XTYMQ0o", title: "Banking துறையில் வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // SSC CGL Officer
  "26": {
    en: [
      { videoId: "2GQLzl7qN5M", title: "SSC CGL Complete Guide", duration: "18:00" },
      { videoId: "7xNQ1yCf-RA", title: "SSC CGL Preparation Strategy", duration: "25:00" },
      { videoId: "WDZkfpYxrpQ", title: "Government Job Career Guide", duration: "15:00" },
    ],
    hi: [
      { videoId: "2GQLzl7qN5M", title: "SSC CGL की तैयारी कैसे करें? Hindi", duration: "25:00" },
      { videoId: "7xNQ1yCf-RA", title: "SSC CGL Complete Guide Hindi", duration: "30:00" },
      { videoId: "WDZkfpYxrpQ", title: "Government Job की पूरी जानकारी", duration: "20:00" },
    ],
    ta: [
      { videoId: "RBSUwFGa6Fk", title: "SSC CGL தேர்வு பற்றி Tamil", duration: "22:00" },
      { videoId: "Jzz5JqkQqLo", title: "SSC தேர்வுக்கு தயாராவது எப்படி?", duration: "25:00" },
      { videoId: "9yl0XTYMQ0o", title: "Government Job வேலை வாய்ப்புகள்", duration: "18:00" },
    ],
  },
  // Default fallback for any career not listed
  default: {
    en: [
      { videoId: "dQw4w9WgXcQ", title: "Career Guidance Video", duration: "10:00" },
    ],
    hi: [
      { videoId: "dQw4w9WgXcQ", title: "करियर मार्गदर्शन वीडियो", duration: "10:00" },
    ],
    ta: [
      { videoId: "dQw4w9WgXcQ", title: "தொழில் வழிகாட்டுதல் வீடியோ", duration: "10:00" },
    ],
  },
};

// Helper function to get videos for a career
export const getCareerVideos = (careerId: string, language: string = "en") => {
  const videos = careerVideos[careerId] || careerVideos.default;
  return videos[language as keyof MultilingualVideos] || videos.en;
};
