import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  BookOpen, 
  Award, 
  TrendingUp,
  CheckCircle2,
  Clock,
  Star
} from "lucide-react";

interface TestResult {
  id: string;
  total_score: number;
  category_scores: Record<string, number>;
  recommended_careers: string[] | null;
  completed_at: string;
}

interface DashboardProgressProps {
  testResults: TestResult[];
  profileCompletion: number;
}

const milestones = [
  { id: 1, title: "Complete Profile", description: "Fill in all profile details", icon: Target, points: 100 },
  { id: 2, title: "First Assessment", description: "Take your first career assessment", icon: BookOpen, points: 150 },
  { id: 3, title: "Skill Assessment", description: "Complete skill assessment", icon: Award, points: 200 },
  { id: 4, title: "Explore 5 Careers", description: "View details of 5 different careers", icon: Star, points: 100 },
  { id: 5, title: "Build Resume", description: "Create your first resume", icon: TrendingUp, points: 250 },
];

export const DashboardProgress = ({ testResults, profileCompletion }: DashboardProgressProps) => {
  const assessmentsTaken = testResults.length;
  const skillsAssessed = testResults.reduce((acc, r) => acc + Object.keys(r.category_scores || {}).length, 0);
  const careersExplored = testResults.reduce((acc, r) => acc + (r.recommended_careers?.length || 0), 0);

  const totalPoints = 
    (profileCompletion >= 80 ? 100 : 0) +
    (assessmentsTaken > 0 ? 150 : 0) +
    (skillsAssessed > 0 ? 200 : 0) +
    (careersExplored >= 5 ? 100 : 0);

  const maxPoints = 800;
  const progressPercentage = (totalPoints / maxPoints) * 100;

  const checkMilestoneComplete = (id: number) => {
    switch (id) {
      case 1: return profileCompletion >= 80;
      case 2: return assessmentsTaken > 0;
      case 3: return skillsAssessed > 0;
      case 4: return careersExplored >= 5;
      case 5: return false; // Resume builder milestone
      default: return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Your Progress</span>
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {totalPoints} / {maxPoints} XP
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={progressPercentage} className="h-4" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Beginner</span>
              <span>Intermediate</span>
              <span>Expert</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">{profileCompletion}%</p>
              <p className="text-sm text-muted-foreground">Profile Complete</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-foreground">{assessmentsTaken}</p>
              <p className="text-sm text-muted-foreground">Assessments Taken</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{skillsAssessed}</p>
              <p className="text-sm text-muted-foreground">Skills Assessed</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-violet-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{careersExplored}</p>
              <p className="text-sm text-muted-foreground">Careers Explored</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Milestones */}
      <Card>
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {milestones.map((milestone) => {
              const MilestoneIcon = milestone.icon;
              const isComplete = checkMilestoneComplete(milestone.id);
              
              return (
                <div 
                  key={milestone.id} 
                  className={`
                    flex items-center gap-4 p-4 rounded-lg border transition-colors
                    ${isComplete ? "bg-primary/5 border-primary/20" : "border-border"}
                  `}
                >
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    ${isComplete ? "bg-primary/20" : "bg-secondary"}
                  `}>
                    {isComplete ? (
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    ) : (
                      <MilestoneIcon className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${isComplete ? "text-primary" : "text-foreground"}`}>
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                  <Badge variant={isComplete ? "default" : "secondary"}>
                    +{milestone.points} XP
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
