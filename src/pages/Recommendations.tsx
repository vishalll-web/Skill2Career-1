import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { careers } from "@/data/careers";
import { categories } from "@/data/testQuestions";
import { 
  Trophy, 
  ArrowRight, 
  Star, 
  TrendingUp,
  CheckCircle,
  Briefcase,
  IndianRupee,
  BarChart3
} from "lucide-react";

interface CategoryScore {
  id: string;
  name: string;
  score: number;
  color: string;
}

const Recommendations = () => {
  const [categoryScores, setCategoryScores] = useState<CategoryScore[]>([]);
  const [recommendations, setRecommendations] = useState<{
    careerId: string;
    matchScore: number;
    strengths: string[];
  }[]>([]);

  useEffect(() => {
    // Load test results
    const savedResults = localStorage.getItem("test_results");
    
    if (savedResults) {
      const scores = JSON.parse(savedResults) as Record<string, number>;
      
      // Map scores to category info
      const mappedScores = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        score: scores[cat.id] || 0,
        color: cat.color,
      }));
      setCategoryScores(mappedScores);

      // Generate recommendations based on scores
      const generatedRecs = generateRecommendations(scores);
      setRecommendations(generatedRecs);
    } else {
      // Default mock data if no test results
      const mockScores = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        score: Math.floor(Math.random() * 40) + 60,
        color: cat.color,
      }));
      setCategoryScores(mockScores);
      setRecommendations([
        { careerId: "1", matchScore: 92, strengths: ["Problem Solving", "Logical Thinking", "Technical Skills"] },
        { careerId: "2", matchScore: 85, strengths: ["Analytical Skills", "Mathematics", "Pattern Recognition"] },
        { careerId: "3", matchScore: 78, strengths: ["Creativity", "Visual Thinking", "User Focus"] },
      ]);
    }
  }, []);

  const generateRecommendations = (scores: Record<string, number>) => {
    // Career matching based on category scores
    const careerMatches = careers.map((career) => {
      let matchScore = 0;
      const strengths: string[] = [];

      // Simple matching logic based on career category
      if (career.category === "Technology") {
        matchScore += (scores.technical || 0) * 0.4;
        matchScore += (scores.analytical || 0) * 0.4;
        matchScore += (scores.creative || 0) * 0.2;
        if (scores.technical > 70) strengths.push("Technical Skills");
        if (scores.analytical > 70) strengths.push("Analytical Thinking");
      } else if (career.category === "Design") {
        matchScore += (scores.creative || 0) * 0.5;
        matchScore += (scores.technical || 0) * 0.3;
        matchScore += (scores.social || 0) * 0.2;
        if (scores.creative > 70) strengths.push("Creativity");
        if (scores.technical > 60) strengths.push("Technical Design");
      } else if (career.category === "Finance") {
        matchScore += (scores.analytical || 0) * 0.5;
        matchScore += (scores.leadership || 0) * 0.3;
        matchScore += (scores.investigative || 0) * 0.2;
        if (scores.analytical > 70) strengths.push("Analytical Skills");
        if (scores.leadership > 60) strengths.push("Leadership");
      } else if (career.category === "Healthcare") {
        matchScore += (scores.investigative || 0) * 0.4;
        matchScore += (scores.social || 0) * 0.4;
        matchScore += (scores.analytical || 0) * 0.2;
        if (scores.social > 70) strengths.push("People Skills");
        if (scores.investigative > 70) strengths.push("Research Aptitude");
      } else if (career.category === "Marketing") {
        matchScore += (scores.creative || 0) * 0.4;
        matchScore += (scores.social || 0) * 0.3;
        matchScore += (scores.leadership || 0) * 0.3;
        if (scores.creative > 70) strengths.push("Creativity");
        if (scores.social > 70) strengths.push("Communication");
      } else {
        // Default matching
        matchScore += (scores.analytical || 0) * 0.3;
        matchScore += (scores.leadership || 0) * 0.3;
        matchScore += (scores.social || 0) * 0.2;
        matchScore += (scores.investigative || 0) * 0.2;
      }

      // Add general strengths based on top scores
      const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
      sortedScores.slice(0, 2).forEach(([key, value]) => {
        if (value > 70) {
          const catName = categories.find((c) => c.id === key)?.name;
          if (catName && !strengths.includes(catName)) {
            strengths.push(catName);
          }
        }
      });

      return {
        careerId: career.id,
        matchScore: Math.min(Math.round(matchScore), 98),
        strengths: strengths.slice(0, 3),
      };
    });

    // Sort by match score and return top 5
    return careerMatches.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  };

  const topCareer = careers.find((c) => c.id === recommendations[0]?.careerId);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-4">
              <Trophy className="w-5 h-5" />
              <span className="font-medium">Assessment Complete!</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Career Recommendations
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Based on your responses, here are the career paths that best match your 
              interests, skills, and personality.
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-card mb-8 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-primary/10">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Your Score Breakdown</h2>
                <p className="text-sm text-muted-foreground">Detailed analysis of your assessment results</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryScores.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 rounded-xl bg-background border border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-foreground">{cat.name}</span>
                    <span className={`text-lg font-bold ${
                      cat.color === "primary" ? "text-primary" : "text-accent"
                    }`}>
                      {cat.score}%
                    </span>
                  </div>
                  <Progress 
                    value={cat.score} 
                    className={`h-2 ${cat.color === "accent" ? "[&>div]:bg-accent" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Top Match Card */}
          {topCareer && recommendations[0] && (
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 md:p-10 border border-primary/20 mb-8 animate-scale-in">
              <div className="flex items-start gap-2 mb-4">
                <Star className="w-6 h-6 text-accent fill-accent" />
                <span className="text-sm font-semibold text-accent">TOP MATCH</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-6xl">{topCareer.icon}</span>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                        {topCareer.name}
                      </h2>
                      <span className="text-lg text-primary font-semibold">
                        {recommendations[0].matchScore}% Match
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6">
                    {topCareer.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Briefcase className="w-4 h-4 text-primary" />
                      <span>{topCareer.suitableStream.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <IndianRupee className="w-4 h-4 text-accent" />
                      <span className="font-semibold">{topCareer.avgSalary}</span>
                    </div>
                  </div>

                  <Link to={`/careers/${topCareer.id}`}>
                    <Button variant="hero" size="lg">
                      View Career Details
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Your Strengths
                  </h3>
                  <div className="space-y-3">
                    {recommendations[0].strengths.map((strength, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-foreground">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Recommendations */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Other Great Matches</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.slice(1).map((rec, index) => {
                const career = careers.find((c) => c.id === rec.careerId);
                if (!career) return null;

                return (
                  <div
                    key={rec.careerId}
                    className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-card transition-all animate-fade-in"
                    style={{ animationDelay: `${(index + 1) * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-4xl">{career.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{career.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={rec.matchScore} className="h-2 flex-1" />
                          <span className="text-sm font-medium text-primary">
                            {rec.matchScore}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {career.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {rec.strengths.slice(0, 2).map((strength, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                        >
                          {strength}
                        </span>
                      ))}
                    </div>

                    <Link to={`/careers/${career.id}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-card rounded-2xl p-8 border border-border text-center animate-fade-in stagger-3">
            <h3 className="text-xl font-bold text-foreground mb-2">
              Want to explore more options?
            </h3>
            <p className="text-muted-foreground mb-6">
              Browse all career paths or retake the assessment with different answers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/careers">
                <Button variant="hero">
                  Browse All Careers
                </Button>
              </Link>
              <Link to="/test">
                <Button variant="outline">
                  Retake Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Recommendations;
