import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Database, 
  Globe, 
  Palette, 
  BarChart3, 
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface Skill {
  id: string;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
}

const skillCategories = [
  {
    id: "programming",
    name: "Programming Languages",
    icon: Code,
    skills: ["Python", "JavaScript", "Java", "C++", "TypeScript", "Go", "Rust", "PHP"]
  },
  {
    id: "databases",
    name: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite", "Oracle", "Firebase"]
  },
  {
    id: "web",
    name: "Web Technologies",
    icon: Globe,
    skills: ["React", "Angular", "Vue.js", "Node.js", "Django", "Express", "Next.js", "HTML/CSS"]
  },
  {
    id: "design",
    name: "Design & UI/UX",
    icon: Palette,
    skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Sketch", "InVision", "Canva"]
  },
  {
    id: "data",
    name: "Data & Analytics",
    icon: BarChart3,
    skills: ["Excel", "Power BI", "Tableau", "R", "SPSS", "SAS", "Google Analytics"]
  },
  {
    id: "soft",
    name: "Soft Skills",
    icon: MessageSquare,
    skills: ["Communication", "Leadership", "Teamwork", "Problem Solving", "Time Management", "Creativity", "Adaptability"]
  }
];

const proficiencyLevels = [
  { value: 1, label: "Beginner", color: "bg-muted" },
  { value: 2, label: "Elementary", color: "bg-primary/30" },
  { value: 3, label: "Intermediate", color: "bg-primary/50" },
  { value: 4, label: "Advanced", color: "bg-primary/70" },
  { value: 5, label: "Expert", color: "bg-primary" }
];

const SkillAssessment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSkills, setSelectedSkills] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentCategory = skillCategories[currentStep];
  const progress = ((currentStep + 1) / skillCategories.length) * 100;

  const handleSkillSelect = (skill: string, level: number) => {
    setSelectedSkills(prev => {
      if (prev[skill] === level) {
        const { [skill]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [skill]: level };
    });
  };

  const handleNext = () => {
    if (currentStep < skillCategories.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(selectedSkills).length === 0) {
      toast.error("Please select at least one skill");
      return;
    }

    setIsSubmitting(true);

    try {
      const skillsArray = Object.keys(selectedSkills);
      
      const { error } = await supabase
        .from("profiles")
        .update({ technical_skills: skillsArray })
        .eq("id", user!.id);

      if (error) throw error;

      toast.success("Skills assessment completed!");
      navigate("/recommendations");
    } catch (error) {
      console.error("Error saving skills:", error);
      toast.error("Failed to save skills");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategorySkillCount = (categoryId: string) => {
    const category = skillCategories.find(c => c.id === categoryId);
    if (!category) return 0;
    return category.skills.filter(skill => selectedSkills[skill]).length;
  };

  return (
    <>
      <Helmet>
        <title>Skill Assessment - CareerGuide</title>
        <meta name="description" content="Assess your technical and soft skills to get personalized career recommendations." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Skill Assessment
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Select your skills and rate your proficiency level to get personalized recommendations
              </p>
            </div>

            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Step {currentStep + 1} of {skillCategories.length}</span>
                <span>{Object.keys(selectedSkills).length} skills selected</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
              {skillCategories.map((category, index) => {
                const CategoryIcon = category.icon;
                const count = getCategorySkillCount(category.id);
                return (
                  <Button
                    key={category.id}
                    variant={index === currentStep ? "default" : "outline"}
                    size="sm"
                    className="flex-shrink-0"
                    onClick={() => setCurrentStep(index)}
                  >
                    <CategoryIcon className="w-4 h-4 mr-2" />
                    {category.name}
                    {count > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {count}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>

            {/* Skills Grid */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <currentCategory.icon className="w-6 h-6 text-primary" />
                  {currentCategory.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {currentCategory.skills.map((skill) => (
                    <div 
                      key={skill} 
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                    >
                      <span className="font-medium text-foreground">{skill}</span>
                      <div className="flex gap-2">
                        {proficiencyLevels.map((level) => (
                          <button
                            key={level.value}
                            onClick={() => handleSkillSelect(skill, level.value)}
                            className={`
                              w-24 px-3 py-1.5 rounded-md text-xs font-medium transition-all
                              ${selectedSkills[skill] === level.value
                                ? `${level.color} text-primary-foreground`
                                : "bg-secondary text-muted-foreground hover:bg-muted"
                              }
                            `}
                          >
                            {level.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep === skillCategories.length - 1 ? (
                <Button
                  variant="hero"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Complete Assessment
                    </>
                  )}
                </Button>
              ) : (
                <Button variant="hero" onClick={handleNext}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SkillAssessment;
