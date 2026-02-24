import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Users, 
  Award, 
  BookOpen, 
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Sparkles
} from "lucide-react";

export function DashboardAbout() {
  const features = [
    {
      icon: Target,
      title: "Career Assessment",
      description: "Take our comprehensive assessment to discover careers that match your skills and interests."
    },
    {
      icon: BookOpen,
      title: "Career Exploration",
      description: "Explore detailed information about 9+ career paths including required skills and roadmaps."
    },
    {
      icon: Award,
      title: "Personalized Recommendations",
      description: "Get AI-powered career recommendations based on your profile and assessment results."
    },
    {
      icon: Lightbulb,
      title: "Learning Resources",
      description: "Access curated learning materials and roadmaps for your chosen career path."
    }
  ];

  const careerPaths = [
    "Software Developer",
    "Frontend Developer", 
    "Data Analyst",
    "AI/ML Engineer",
    "Cybersecurity Analyst",
    "UI/UX Designer",
    "Cloud Engineer",
    "Government Exams",
    "Higher Studies"
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary rounded-2xl p-8 border border-border">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">About CareerGuide</h2>
        </div>
        <p className="text-muted-foreground text-lg max-w-3xl">
          CareerGuide is a comprehensive career guidance system designed specifically for 
          undergraduate Computer Science students. Our platform helps you discover the perfect 
          career path based on your skills, interests, and aspirations.
        </p>
      </div>

      {/* Features */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-6">What We Offer</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl border border-border p-6 hover:border-primary/30 transition-all"
            >
              <div className="p-3 rounded-xl gradient-primary w-fit mb-4">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Career Paths */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-xl font-semibold text-foreground mb-6">Career Paths We Cover</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {careerPaths.map((path, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-foreground">{path}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Target Audience */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Who Is This For?</h3>
        </div>
        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Undergraduate Computer Science students</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Fresh graduates exploring career options</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Entry-level professionals seeking guidance</span>
          </li>
        </ul>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/test">
          <Button className="gradient-primary">
            Start Your Journey
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
        <Link to="/careers">
          <Button variant="outline">
            Explore Careers
          </Button>
        </Link>
      </div>
    </div>
  );
}
