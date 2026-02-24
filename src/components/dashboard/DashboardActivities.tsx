import { Clock, Target, User, CheckCircle, LucideIcon } from "lucide-react";

interface TestResult {
  id: string;
  total_score: number;
  recommended_careers: string[] | null;
  completed_at: string;
}

interface Activity {
  id: string | number;
  action: string;
  time: string;
  icon: LucideIcon;
  type: string;
  score?: number;
  careers?: string[] | null;
}

interface DashboardActivitiesProps {
  testResults: TestResult[];
}

export function DashboardActivities({ testResults }: DashboardActivitiesProps) {
  const activities: Activity[] = [
    { id: 1, action: "Joined CareerGuide Platform", time: "Account created", icon: User, type: "account" },
    ...testResults.map((result, index) => ({
      id: result.id,
      action: `Completed Career Assessment #${testResults.length - index}`,
      time: new Date(result.completed_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      icon: Target,
      type: "test" as const,
      score: result.total_score,
      careers: result.recommended_careers
    })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Recent Activities</h2>
        <p className="text-muted-foreground">Track your learning journey and progress</p>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-card">
        <div className="p-6 space-y-6">
          {activities.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No activities yet. Start by taking a career assessment!</p>
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
              
              {activities.map((activity, index) => (
                <div key={activity.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 border-2 border-primary">
                    <activity.icon className="w-4 h-4 text-primary" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-secondary/30 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{activity.action}</h3>
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{activity.time}</p>
                    
                    {activity.type === "test" && activity.careers && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-sm text-muted-foreground mb-2">
                          Score: <span className="text-primary font-semibold">{activity.score}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activity.careers.slice(0, 3).map((career, i) => (
                            <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
