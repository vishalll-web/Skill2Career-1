import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  Target, 
  Users, 
  Award,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const About = () => {
  const stats = [
    { number: "50+", label: "Career Paths", icon: GraduationCap },
    { number: "10K+", label: "Students Guided", icon: Users },
    { number: "95%", label: "Satisfaction Rate", icon: Award },
    { number: "100%", label: "Free Assessment", icon: Target },
  ];

  const features = [
    "AI-powered career matching algorithm",
    "Comprehensive personality and aptitude assessment",
    "Detailed career roadmaps and guidance",
    "Regular updates with new career paths",
    "Expert-curated learning resources",
    "Personalized recommendations",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                About Us
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                Empowering Students to Find Their <span className="text-primary">Dream Careers</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                CareerGuide is an AI-powered platform designed to help students navigate 
                the complex world of career choices. We combine cutting-edge technology 
                with expert guidance to provide personalized career recommendations.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-background border border-border animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-1">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                  Our Mission
                </span>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Bridging the Gap Between Students and Careers
                </h2>
                <p className="text-muted-foreground mb-6">
                  Many students struggle with career decisions due to lack of guidance, 
                  information, and self-awareness. Our mission is to democratize career 
                  guidance and make it accessible to everyone.
                </p>
                <p className="text-muted-foreground mb-8">
                  Through scientifically-backed assessments and AI-powered analysis, 
                  we help students discover careers that align with their unique 
                  strengths, interests, and goals.
                </p>
                <Link to="/register">
                  <Button variant="hero" size="lg">
                    Start Your Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="bg-card rounded-3xl p-8 border border-border shadow-card">
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  What Makes Us Different
                </h3>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-primary/10">
                        <CheckCircle className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Ready to Discover Your Path?
              </h2>
              <p className="text-muted-foreground mb-8">
                Join thousands of students who have found clarity in their career 
                choices through our platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button variant="hero" size="lg">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/careers">
                  <Button variant="outline" size="lg">
                    Explore Careers
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
