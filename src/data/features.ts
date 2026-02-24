export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: "primary" | "accent";
  fullDescription: string;
  benefits: string[];
  howItWorks: string[];
}

export const features: Feature[] = [
  {
    id: "ai-analysis",
    icon: "Brain",
    title: "AI-Powered Analysis",
    description: "Advanced algorithms analyze your responses to provide accurate career matches.",
    color: "primary",
    fullDescription: "Our cutting-edge AI technology uses machine learning algorithms trained on thousands of career profiles to analyze your unique combination of skills, interests, and personality traits. The system continuously improves its recommendations based on user feedback and industry trends.",
    benefits: [
      "95% accuracy in career matching",
      "Real-time analysis of your responses",
      "Personalized insights based on your profile",
      "Industry-validated recommendation engine"
    ],
    howItWorks: [
      "Complete the comprehensive assessment",
      "AI analyzes your responses against career profiles",
      "Machine learning matches your traits to suitable careers",
      "Receive personalized recommendations instantly"
    ]
  },
  {
    id: "personalized-guidance",
    icon: "Compass",
    title: "Personalized Guidance",
    description: "Get customized recommendations based on your unique profile and interests.",
    color: "accent",
    fullDescription: "Every student is unique, and so is our guidance. We take into account your academic background, personal interests, natural abilities, and career aspirations to provide truly personalized career recommendations that align with your life goals.",
    benefits: [
      "Tailored recommendations for your stream",
      "Consider your personal interests and hobbies",
      "Factor in your academic strengths",
      "Align with your long-term career goals"
    ],
    howItWorks: [
      "Fill in your academic profile and interests",
      "Our system creates your unique career profile",
      "Algorithms match your profile with career requirements",
      "Receive guidance specific to your situation"
    ]
  },
  {
    id: "career-roadmaps",
    icon: "LineChart",
    title: "Career Roadmaps",
    description: "Clear step-by-step paths to achieve your career goals with milestones.",
    color: "primary",
    fullDescription: "Navigate your career journey with confidence using our detailed roadmaps. Each career path includes clear milestones, required qualifications, skill development steps, and timeline estimates to help you plan your future effectively.",
    benefits: [
      "Step-by-step career progression plans",
      "Clear milestones and checkpoints",
      "Timeline estimates for each stage",
      "Required qualifications and certifications"
    ],
    howItWorks: [
      "Select your desired career path",
      "View the complete roadmap with all stages",
      "Track your progress through milestones",
      "Adjust your path as you grow"
    ]
  },
  {
    id: "resource-library",
    icon: "BookOpen",
    title: "Resource Library",
    description: "Access curated learning materials, courses, and skill development resources.",
    color: "accent",
    fullDescription: "Our extensive resource library contains hand-picked learning materials, video courses, articles, and practice exercises for each career path. Stay updated with the latest industry trends and continuously develop your skills.",
    benefits: [
      "Curated content for each career path",
      "Video tutorials and courses",
      "Industry-relevant articles and guides",
      "Practice exercises and assessments"
    ],
    howItWorks: [
      "Browse resources by career category",
      "Access free and premium content",
      "Track your learning progress",
      "Earn certificates on completion"
    ]
  },
  {
    id: "expert-mentorship",
    icon: "Users",
    title: "Expert Mentorship",
    description: "Connect with industry professionals for guidance and career advice.",
    color: "primary",
    fullDescription: "Learn from those who have walked the path before you. Our network of industry mentors includes professionals from various fields who volunteer their time to guide students through career decisions and provide real-world insights.",
    benefits: [
      "One-on-one mentoring sessions",
      "Industry insights from professionals",
      "Career advice from experts",
      "Networking opportunities"
    ],
    howItWorks: [
      "Browse available mentors in your field",
      "Request a mentoring session",
      "Connect via video call or chat",
      "Receive personalized career guidance"
    ]
  },
  {
    id: "quick-assessment",
    icon: "Zap",
    title: "Quick Assessment",
    description: "Complete your career assessment in just 15-20 minutes.",
    color: "accent",
    fullDescription: "Our scientifically designed assessment is optimized for accuracy while respecting your time. In just 15-20 minutes, you can complete the entire evaluation and receive comprehensive career recommendations backed by AI analysis.",
    benefits: [
      "Takes only 15-20 minutes",
      "Scientifically validated questions",
      "Instant results upon completion",
      "Save progress and continue later"
    ],
    howItWorks: [
      "Start the assessment anytime",
      "Answer questions honestly",
      "Your progress is auto-saved",
      "Get instant recommendations"
    ]
  }
];
