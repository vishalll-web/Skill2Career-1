import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { exams } from "@/data/exams";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  BookOpen, 
  Clock, 
  Target, 
  CheckCircle, 
  Calendar,
  GraduationCap,
  FileText,
  Users,
  Lightbulb
} from "lucide-react";

const ExamDetail = () => {
  const { id } = useParams();
  const exam = exams.find((e) => e.id === id);

  if (!exam) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Exam not found</h1>
            <Link to="/exams">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Exams
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy to Moderate":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Moderate":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "Moderate to High":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "High":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "Very High":
        return "bg-red-600/10 text-red-700 border-red-600/20";
      case "Extremely High":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <>
      <Helmet>
        <title>{exam.name} - {exam.fullName} | CareerGuide</title>
        <meta name="description" content={exam.description} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Back Button */}
            <Link to="/exams" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Exams
            </Link>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Header */}
                <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="text-6xl">{exam.icon}</div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="secondary">{exam.category}</Badge>
                        <Badge variant="outline" className={getDifficultyColor(exam.difficultyLevel)}>
                          {exam.difficultyLevel}
                        </Badge>
                      </div>
                      <h1 className="text-3xl font-bold text-foreground">{exam.name}</h1>
                      <p className="text-muted-foreground">{exam.fullName}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {exam.description}
                  </p>

                  <div className="flex flex-wrap gap-6 pt-6 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-foreground">{exam.avgAttempts}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-accent" />
                      <span className="text-foreground">{exam.importantDates}</span>
                    </div>
                  </div>
                </div>

                {/* Exam Pattern */}
                <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">Exam Pattern</h2>
                  </div>

                  <div className="space-y-3">
                    {exam.examPattern.map((pattern, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
                          {index + 1}
                        </div>
                        <p className="text-foreground">{pattern}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preparation Roadmap */}
                <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-xl bg-accent/10">
                      <GraduationCap className="w-6 h-6 text-accent" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">Preparation Roadmap</h2>
                  </div>

                  <div className="space-y-4">
                    {exam.preparationRoadmap.map((step, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-foreground">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Resources */}
                <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-3">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <Lightbulb className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">Top Resources</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    {exam.topResources.map((resource, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                        <BookOpen className="w-5 h-5 text-primary flex-shrink-0" />
                        <p className="text-foreground">{resource}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Eligibility */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">Eligibility Criteria</h3>
                  </div>

                  <div className="space-y-3">
                    {exam.eligibility.map((criteria, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{criteria}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-5">
                  <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <Badge variant="secondary">{exam.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Difficulty</span>
                      <Badge variant="outline" className={getDifficultyColor(exam.difficultyLevel)}>
                        {exam.difficultyLevel}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Avg Attempts</span>
                      <span className="text-foreground font-medium">{exam.avgAttempts}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Stages</span>
                      <span className="text-foreground font-medium">{exam.examPattern.length}</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-6">
                  <h3 className="font-semibold text-foreground mb-2">Start Your Preparation</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Explore careers related to this exam and build your roadmap.
                  </p>
                  <Link to="/careers">
                    <Button variant="hero" className="w-full">
                      Explore Careers
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ExamDetail;
