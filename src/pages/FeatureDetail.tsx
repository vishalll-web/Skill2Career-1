import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { features } from "@/data/features";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, ArrowRight, Brain, Compass, LineChart, BookOpen, Users, Zap } from "lucide-react";

const iconMap = {
  Brain,
  Compass,
  LineChart,
  BookOpen,
  Users,
  Zap,
};

const FeatureDetail = () => {
  const { id } = useParams();
  const feature = features.find((f) => f.id === id);

  if (!feature) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Feature not found</h1>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in">
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`p-4 rounded-2xl ${
                      feature.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                    }`}
                  >
                    {IconComponent && (
                      <IconComponent
                        className={`w-10 h-10 ${
                          feature.color === "primary" ? "text-primary" : "text-accent"
                        }`}
                      />
                    )}
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full mb-2 ${
                      feature.color === "primary" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                    }`}>
                      Feature
                    </span>
                    <h1 className="text-3xl font-bold text-foreground">{feature.title}</h1>
                  </div>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed">
                  {feature.fullDescription}
                </p>
              </div>

              {/* How It Works */}
              <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-1">
                <h2 className="text-xl font-bold text-foreground mb-6">How It Works</h2>
                <div className="space-y-4">
                  {feature.howItWorks.map((step, index) => (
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
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Benefits */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-2">
                <h3 className="font-semibold text-foreground mb-4">Key Benefits</h3>
                <div className="space-y-3">
                  {feature.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20 shadow-card animate-fade-in stagger-3">
                <h3 className="font-semibold text-foreground mb-2">Ready to get started?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Take our career assessment and experience these features firsthand.
                </p>
                <Link to="/test">
                  <Button variant="hero" className="w-full">
                    Start Assessment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeatureDetail;
