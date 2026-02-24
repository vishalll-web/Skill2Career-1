import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Clock,
  Award,
  TrendingUp,
  User
} from "lucide-react";

interface Profile {
  full_name: string | null;
  email: string | null;
  college: string | null;
  stream: string | null;
  technical_skills: string[] | null;
  career_interests: string[] | null;
}

interface TestResult {
  id: string;
  total_score: number;
  recommended_careers: string[] | null;
  completed_at: string;
}

interface DashboardOverviewProps {
  profile: Profile | null;
  testResults: TestResult[];
  profileCompletion: number;
}

export function DashboardOverview({ profile, testResults, profileCompletion }: DashboardOverviewProps) {
  const latestResult = testResults[0];
  const topCareer = latestResult?.recommended_careers?.[0] || "Take a test to find out";

  const recentActivities = [
    { id: 1, action: "Joined CareerGuide", time: "Just now", icon: User },
    ...(testResults.length > 0
      ? [{ id: 2, action: "Completed career assessment", time: new Date(testResults[0].completed_at).toLocaleDateString(), icon: Target }]
      : []),
  ];

  const recommendedCareers = latestResult?.recommended_careers?.slice(0, 3).map((career, index) => ({
    name: career,
    match: 92 - index * 7,
    icon: index === 0 ? "💻" : index === 1 ? "📊" : "🎨",
  })) || [];

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* Profile Completion Card */}
        <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Profile Completion</h2>
            <span className="text-primary font-bold">{profileCompletion}%</span>
          </div>
          <Progress value={profileCompletion} className="h-3 mb-4" />
          <p className="text-sm text-muted-foreground mb-4">
            Complete your profile to get more accurate career recommendations.
          </p>
          <Link to="/profile">
            <Button variant="outline" size="sm">
              Complete Profile
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 animate-fade-in stagger-1">
          <Link to="/test" className="block">
            <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-card transition-all group">
              <div className="p-3 rounded-xl gradient-primary w-fit mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Take Assessment</h3>
              <p className="text-sm text-muted-foreground">
                Discover careers that match your profile
              </p>
            </div>
          </Link>

          <Link to="/careers" className="block">
            <div className="bg-card rounded-2xl p-6 border border-border hover:border-accent/30 hover:shadow-card transition-all group">
              <div className="p-3 rounded-xl gradient-accent w-fit mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Explore Careers</h3>
              <p className="text-sm text-muted-foreground">
                Browse all available career paths
              </p>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <activity.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <CheckCircle className="w-4 h-4 text-primary" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Stats */}
      <div className="space-y-6">
        {/* Stats Card */}
        <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-1">
          <h3 className="font-semibold text-foreground mb-4">Your Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tests Taken</p>
                <p className="font-semibold text-foreground">{testResults.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Award className="w-4 h-4 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Top Match</p>
                <p className="font-semibold text-foreground">{topCareer}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Careers */}
        <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-2">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Top Matches</h3>
          </div>
          {recommendedCareers.length > 0 ? (
            <div className="space-y-3">
              {recommendedCareers.map((career, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
                  <span className="text-2xl">{career.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{career.name}</p>
                    <p className="text-xs text-primary">{career.match}% match</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Take the career assessment to see your top matches!
            </p>
          )}
          <Link to="/test" className="block mt-4">
            <Button variant="outline" size="sm" className="w-full">
              {testResults.length > 0 ? "Retake Assessment" : "Take Assessment"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
