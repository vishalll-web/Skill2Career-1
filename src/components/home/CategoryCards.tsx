import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Briefcase, 
  GraduationCap, 
  Building2, 
  Lightbulb, 
  Target 
} from "lucide-react";

const categories = [
  {
    id: "career-options",
    title: "Career Options",
    description: "Explore diverse career paths tailored to your interests and goals",
    icon: Target,
    color: "from-primary to-primary/70",
    link: "/careers",
  },
  {
    id: "exams",
    title: "Exams",
    description: "Discover competitive exams and certifications for your career",
    icon: GraduationCap,
    color: "from-accent to-accent/70",
    link: "/careers?category=exams",
  },
  {
    id: "colleges",
    title: "Colleges",
    description: "Find top colleges and universities for your chosen field",
    icon: Building2,
    color: "from-emerald-500 to-emerald-400",
    link: "/careers?category=colleges",
  },
  {
    id: "skills",
    title: "Skills",
    description: "Learn essential skills to boost your career prospects",
    icon: Lightbulb,
    color: "from-violet-500 to-violet-400",
    link: "/careers?category=skills",
  },
  {
    id: "jobs",
    title: "Jobs",
    description: "Browse job opportunities matching your profile",
    icon: Briefcase,
    color: "from-rose-500 to-rose-400",
    link: "/careers?category=jobs",
  },
];

const CategoryCards = () => {
  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Categories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover resources and guidance across different aspects of your career journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={category.id} 
              to={category.link}
              className={`group animate-slide-up opacity-0 stagger-${index + 1}`}
            >
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-2 border-border/50 bg-card overflow-hidden">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
