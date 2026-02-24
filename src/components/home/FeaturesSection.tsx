import { Link } from "react-router-dom";
import { BookOpen, Brain, Compass, LineChart, Users, Zap, ArrowRight } from "lucide-react";
import { features } from "@/data/features";

const iconMap = {
  Brain,
  Compass,
  LineChart,
  BookOpen,
  Users,
  Zap,
};

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need for Career Success
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with expert guidance 
            to help you make informed career decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            
            return (
              <Link
                to={`/features/${feature.id}`}
                key={feature.id}
                className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`p-3 rounded-xl w-fit mb-4 ${
                    feature.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  {IconComponent && (
                    <IconComponent
                      className={`w-6 h-6 ${
                        feature.color === "primary" ? "text-primary" : "text-accent"
                      }`}
                    />
                  )}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
