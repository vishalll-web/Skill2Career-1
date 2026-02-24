import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle, Clock, AlertTriangle, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { questions, options, categories } from "@/data/testQuestions";
import { useTestProgress } from "@/hooks/useTestProgress";
import { useTimer } from "@/hooks/useTimer";
import { useRandomizedOptions } from "@/hooks/useRandomizedOptions";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { careers } from "@/data/careers";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const TIME_PER_QUESTION = 45; // seconds per question

const CareerTest = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    currentQuestion,
    answers,
    hasSavedProgress,
    updateAnswer,
    nextQuestion,
    previousQuestion,
    clearProgress,
    getProgress,
    isComplete,
  } = useTestProgress(questions.length);

  const [showTimeWarning, setShowTimeWarning] = useState(false);
  const [showResumeDialog, setShowResumeDialog] = useState(false);

  const { timeLeft, formatTime, getPercentage, reset: resetTimer } = useTimer({
    initialTime: TIME_PER_QUESTION,
    onTimeUp: () => {
      if (currentQuestion < questions.length - 1) {
        toast.warning("Time's up! Moving to next question.");
        nextQuestion();
        resetTimer(TIME_PER_QUESTION);
      }
    },
    autoStart: true,
  });

  // Show resume dialog if there's saved progress
  useEffect(() => {
    if (hasSavedProgress) {
      setShowResumeDialog(true);
    }
  }, [hasSavedProgress]);

  // Reset timer when question changes
  useEffect(() => {
    resetTimer(TIME_PER_QUESTION);
  }, [currentQuestion, resetTimer]);

  // Time warning at 10 seconds
  useEffect(() => {
    if (timeLeft <= 10 && timeLeft > 0) {
      setShowTimeWarning(true);
    } else {
      setShowTimeWarning(false);
    }
  }, [timeLeft]);

  const question = questions[currentQuestion];
  const selectedAnswer = answers[question.id];
  const progressPercent = getProgress();
  const timerPercent = getPercentage();
  
  // Randomize options order for each question to prevent pattern-based answering
  const randomizedOptions = useRandomizedOptions(options, question.id);

  const handleAnswer = (value: number) => {
    updateAnswer(question.id, value);
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      toast.error("Please select an answer");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      nextQuestion();
    } else if (isComplete()) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    // Calculate scores by category
    const categoryScores = categories.reduce((acc, cat) => {
      const catQuestions = questions.filter((q) => q.category === cat.id);
      const catAnswers = catQuestions.map((q) => answers[q.id] || 0);
      const totalScore = catAnswers.reduce((sum, val) => sum + val, 0);
      const maxScore = catQuestions.length * 5;
      const percentage = Math.round((totalScore / maxScore) * 100);
      return { ...acc, [cat.id]: percentage };
    }, {} as Record<string, number>);

    // Calculate total score
    const totalScore = Math.round(
      Object.values(categoryScores).reduce((sum, val) => sum + val, 0) / Object.keys(categoryScores).length
    );

    // Generate recommended careers based on scores
    const recommendedCareers = careers
      .map((career) => {
        let matchScore = 0;
        if (career.category === "Technology") {
          matchScore = (categoryScores.technical || 0) * 0.4 + (categoryScores.analytical || 0) * 0.4 + (categoryScores.creative || 0) * 0.2;
        } else if (career.category === "Design") {
          matchScore = (categoryScores.creative || 0) * 0.5 + (categoryScores.technical || 0) * 0.3 + (categoryScores.social || 0) * 0.2;
        } else {
          matchScore = (categoryScores.analytical || 0) * 0.3 + (categoryScores.leadership || 0) * 0.3 + (categoryScores.social || 0) * 0.2;
        }
        return { name: career.name, score: matchScore };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((c) => c.name);

    // Store results in localStorage for the recommendations page
    localStorage.setItem("test_results", JSON.stringify(categoryScores));

    // Save to database if user is logged in
    if (user) {
      try {
        await supabase.from("test_results").insert({
          user_id: user.id,
          category_scores: categoryScores,
          total_score: totalScore,
          recommended_careers: recommendedCareers,
        });
      } catch (error) {
        console.error("Error saving test results:", error);
      }
    }

    clearProgress();
    
    toast.success("Assessment completed! Analyzing your results...");
    setTimeout(() => {
      navigate("/recommendations");
    }, 1500);
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId);
  };

  const categoryInfo = getCategoryInfo(question.category);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-primary">
                  {Math.round(progressPercent)}% Complete
                </span>
              </div>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>

          {/* Timer */}
          <div className={`mb-6 p-4 rounded-xl border ${
            showTimeWarning 
              ? "bg-destructive/10 border-destructive/30" 
              : "bg-secondary/50 border-border"
          } transition-colors`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className={`w-5 h-5 ${showTimeWarning ? "text-destructive animate-pulse" : "text-muted-foreground"}`} />
                <span className={`font-medium ${showTimeWarning ? "text-destructive" : "text-foreground"}`}>
                  Time Remaining
                </span>
              </div>
              <span className={`text-2xl font-bold ${showTimeWarning ? "text-destructive" : "text-primary"}`}>
                {formatTime()}
              </span>
            </div>
            <Progress 
              value={timerPercent} 
              className={`h-1 ${showTimeWarning ? "[&>div]:bg-destructive" : ""}`} 
            />
          </div>

          {/* Question Card */}
          <div className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-card animate-fade-in">
            <div className="mb-8">
              <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-4 ${
                categoryInfo?.color === "primary" 
                  ? "bg-primary/10 text-primary" 
                  : "bg-accent/10 text-accent"
              }`}>
                {categoryInfo?.name}
              </span>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                {question.text}
              </h2>
            </div>

            {/* Options - Randomized per question */}
            <div className="space-y-3 mb-8">
              {randomizedOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                    selectedAnswer === option.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30 bg-card"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedAnswer === option.value
                          ? "border-primary bg-primary"
                          : "border-muted-foreground"
                      }`}
                    >
                      {selectedAnswer === option.value && (
                        <CheckCircle className="w-4 h-4 text-primary-foreground" />
                      )}
                    </div>
                    <span
                      className={`font-medium ${
                        selectedAnswer === option.value
                          ? "text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <Button variant="hero" onClick={handleNext}>
                {currentQuestion === questions.length - 1 ? "Submit" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="mt-6 p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-foreground">Question Navigator</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-primary"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded border border-border"></div>
                  <span>Unanswered</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => {
                    // Using a workaround since goToQuestion isn't directly exposed
                    const diff = index - currentQuestion;
                    if (diff > 0) {
                      for (let i = 0; i < diff; i++) nextQuestion();
                    } else {
                      for (let i = 0; i < Math.abs(diff); i++) previousQuestion();
                    }
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                    answers[q.id]
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  } ${currentQuestion === index ? "ring-2 ring-primary ring-offset-2" : ""}`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="mt-6 p-4 rounded-xl bg-secondary/50 border border-border">
            <div className="flex items-start gap-3">
              <Save className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                <strong>Your progress is auto-saved.</strong> You can close this page and continue later. 
                Answer honestly based on your true preferences.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Resume Progress Dialog */}
      <AlertDialog open={showResumeDialog} onOpenChange={setShowResumeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Save className="w-5 h-5 text-primary" />
              Resume Your Assessment?
            </AlertDialogTitle>
            <AlertDialogDescription>
              We found your saved progress. You have answered {Object.keys(answers).length} out of {questions.length} questions.
              Would you like to continue where you left off?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={clearProgress} className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Start Fresh
            </AlertDialogCancel>
            <AlertDialogAction className="bg-primary hover:bg-primary/90">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CareerTest;
