import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { History, Target, TrendingUp, Calendar, ArrowRight, BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

interface TestResult {
  id: string;
  total_score: number;
  category_scores: Record<string, number>;
  recommended_careers: string[] | null;
  completed_at: string;
}

interface DashboardHistoryProps {
  testResults: TestResult[];
}

const CHART_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(38, 92%, 50%)",
  "hsl(142, 76%, 36%)",
  "hsl(280, 68%, 55%)",
  "hsl(0, 84%, 60%)",
];

export function DashboardHistory({ testResults }: DashboardHistoryProps) {
  const latestResult = testResults[0];

  // Prepare data for score trend chart
  const trendData = [...testResults]
    .reverse()
    .map((result, index) => ({
      name: `Test ${index + 1}`,
      score: result.total_score,
      date: new Date(result.completed_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    }));

  // Prepare data for category breakdown (latest result)
  const categoryData = latestResult?.category_scores
    ? Object.entries(latestResult.category_scores).map(([name, score]) => ({
        name: name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        score: Number(score),
      }))
    : [];

  // Prepare pie chart data for career distribution
  const careerCounts: Record<string, number> = {};
  testResults.forEach((result) => {
    result.recommended_careers?.forEach((career) => {
      careerCounts[career] = (careerCounts[career] || 0) + 1;
    });
  });
  const pieData = Object.entries(careerCounts).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Assessment History</h2>
        <p className="text-muted-foreground">View all your past career assessments and results</p>
      </div>

      {testResults.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border shadow-card p-12 text-center">
          <History className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Assessment History</h3>
          <p className="text-muted-foreground mb-6">
            You haven't taken any career assessments yet. Start your journey now!
          </p>
          <Link to="/test">
            <Button className="gradient-primary">
              Take Your First Assessment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Score Charts Section */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Score Trend Chart */}
            {trendData.length > 1 && (
              <div className="bg-card rounded-2xl border border-border shadow-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Score Trend</h3>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Category Breakdown Chart */}
            {categoryData.length > 0 && (
              <div className="bg-card rounded-2xl border border-border shadow-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Latest Category Scores</h3>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={categoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis
                      dataKey="name"
                      type="category"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={10}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Career Distribution Pie Chart */}
            {pieData.length > 0 && (
              <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Career Recommendations Distribution</h3>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {pieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Assessment List */}
          <div className="grid gap-4">
            {testResults.map((result, index) => (
              <div
                key={result.id}
                className="bg-card rounded-2xl border border-border shadow-card p-6 hover:border-primary/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Icon */}
                  <div className="p-4 rounded-xl gradient-primary w-fit">
                    <Target className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Main Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">
                        Career Assessment #{testResults.length - index}
                      </h3>
                      {index === 0 && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                          Latest
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(result.completed_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-center px-6 py-3 bg-secondary/50 rounded-xl">
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="text-2xl font-bold text-primary">{result.total_score}</p>
                  </div>
                </div>

                {/* Recommended Careers */}
                {result.recommended_careers && result.recommended_careers.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Recommended Careers</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.recommended_careers.map((career, i) => (
                        <Link
                          key={i}
                          to={`/careers/${career.toLowerCase().replace(/\s+/g, "-")}`}
                          className="px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full hover:bg-primary/20 transition-colors"
                        >
                          {career}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {testResults.length > 0 && (
        <div className="flex justify-center">
          <Link to="/test">
            <Button variant="outline">
              Take Another Assessment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}