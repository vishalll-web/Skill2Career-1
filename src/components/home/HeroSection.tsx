import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen gradient-hero pt-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Career Guidance</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight animate-slide-up">
              Find Your{" "}
              <span className="text-primary">Perfect Career</span>{" "}
              Path Today
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl animate-slide-up stagger-1">
              Take our smart career assessment and get personalized recommendations 
              based on your interests, skills, and goals. Your future starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up stagger-2">
              <Link to="/register">
                <Button variant="hero" size="xl" className="group">
                  Start Assessment
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/careers">
                <Button variant="outline" size="xl">
                  Explore Careers
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 animate-slide-up stagger-3">
              <div>
                <p className="text-3xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Career Paths</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Students Guided</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">95%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="relative lg:pl-8">
            <div className="grid gap-6">
              {/* Main Card */}
              <div className="bg-card rounded-3xl p-8 shadow-card border border-border/50 animate-scale-in">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-2xl gradient-primary">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">Smart Assessment</h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      Answer personalized questions to discover your strengths
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">Aptitude & Personality Analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-sm text-foreground">Interest-based Matching</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">Skills Gap Identification</span>
                  </div>
                </div>
              </div>

              {/* Secondary Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 animate-scale-in stagger-1">
                  <div className="p-2 rounded-xl bg-accent/10 w-fit mb-3">
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground">Career Roadmap</h4>
                  <p className="text-xs text-muted-foreground mt-1">Step-by-step guidance</p>
                </div>

                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50 animate-scale-in stagger-2">
                  <div className="p-2 rounded-xl bg-primary/10 w-fit mb-3">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground">AI Insights</h4>
                  <p className="text-xs text-muted-foreground mt-1">Personalized recommendations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
