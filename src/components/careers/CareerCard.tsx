import { Career } from "@/data/careers";
import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";
import { getCareerImage } from "@/data/careerImages";

interface CareerCardProps {
  career: Career;
}

const CareerCard = ({ career }: CareerCardProps) => {
  const careerImage = getCareerImage(career.id);

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300">
      {/* Career Image */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={careerImage} 
          alt={career.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="text-3xl">{career.icon}</span>
          <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-primary/90 text-primary-foreground">
            {career.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
          {career.name}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {career.description}
        </p>

        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Briefcase className="w-4 h-4" />
            <span>{career.suitableStream[0]}</span>
          </div>
          <div className="flex items-center gap-1 text-accent font-medium">
            <IndianRupee className="w-4 h-4" />
            <span>{career.avgSalary}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {career.skillsRequired.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
            >
              {skill}
            </span>
          ))}
          {career.skillsRequired.length > 3 && (
            <span className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground">
              +{career.skillsRequired.length - 3} more
            </span>
          )}
        </div>

        <Link to={`/careers/${career.id}`}>
          <Button variant="ghost" className="w-full group/btn">
            Learn More
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default CareerCard;
