import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { DashboardActivities } from "@/components/dashboard/DashboardActivities";
import { DashboardHistory } from "@/components/dashboard/DashboardHistory";
import { DashboardProfile } from "@/components/dashboard/DashboardProfile";
import { DashboardAbout } from "@/components/dashboard/DashboardAbout";
import { DashboardHelp } from "@/components/dashboard/DashboardHelp";
import { DashboardBookmarks } from "@/components/dashboard/DashboardBookmarks";
import { DashboardProgress } from "@/components/dashboard/DashboardProgress";
import { DashboardNotifications } from "@/components/dashboard/DashboardNotifications";
import { DashboardSettings } from "@/components/dashboard/DashboardSettings";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Json } from "@/integrations/supabase/types";

interface Profile {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  college: string | null;
  stream: string | null;
  year_of_study: string | null;
  cgpa: number | null;
  technical_skills: string[] | null;
  career_interests: string[] | null;
}

interface TestResult {
  id: string;
  total_score: number;
  category_scores: Record<string, number>;
  recommended_careers: string[] | null;
  completed_at: string;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const currentTab = searchParams.get("tab") || "overview";

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .maybeSingle();

      setProfile(profileData);

      const { data: resultsData } = await supabase
        .from("test_results")
        .select("*")
        .eq("user_id", user!.id)
        .order("completed_at", { ascending: false });

      const formattedResults: TestResult[] = (resultsData || []).map((result) => ({
        id: result.id,
        total_score: result.total_score,
        category_scores: result.category_scores as Record<string, number>,
        recommended_careers: result.recommended_careers,
        completed_at: result.completed_at || new Date().toISOString(),
      }));

      setTestResults(formattedResults);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateProfileCompletion = () => {
    if (!profile) return 0;
    let completion = 0;
    if (profile.full_name) completion += 15;
    if (profile.email) completion += 15;
    if (profile.phone) completion += 10;
    if (profile.college) completion += 15;
    if (profile.stream) completion += 15;
    if (profile.year_of_study) completion += 10;
    if (profile.cgpa) completion += 10;
    if (profile.technical_skills?.length) completion += 5;
    if (profile.career_interests?.length) completion += 5;
    return completion;
  };

  const profileCompletion = calculateProfileCompletion();

  const renderContent = () => {
    switch (currentTab) {
      case "activities":
        return <DashboardActivities testResults={testResults} />;
      case "history":
        return <DashboardHistory testResults={testResults} />;
      case "bookmarks":
        return <DashboardBookmarks />;
      case "progress":
        return <DashboardProgress testResults={testResults} profileCompletion={profileCompletion} />;
      case "notifications":
        return <DashboardNotifications />;
      case "settings":
        return <DashboardSettings />;
      case "profile":
        return <DashboardProfile profile={profile} profileCompletion={profileCompletion} onProfileUpdate={fetchUserData} />;
      case "about":
        return <DashboardAbout />;
      case "help":
        return <DashboardHelp />;
      default:
        return (
          <DashboardOverview 
            profile={profile} 
            testResults={testResults} 
            profileCompletion={profileCompletion} 
          />
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar />
        <SidebarInset className="flex-1">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur px-6">
            <SidebarTrigger />
            <div className="flex-1">
              <h1 className="text-xl font-semibold text-foreground">
                {currentTab === "overview" && `Welcome back, ${profile?.full_name?.split(" ")[0] || user?.email?.split("@")[0]}! 👋`}
                {currentTab === "activities" && "Recent Activities"}
                {currentTab === "history" && "Assessment History"}
                {currentTab === "bookmarks" && "Video Bookmarks"}
                {currentTab === "progress" && "Progress Tracking"}
                {currentTab === "notifications" && "Notifications"}
                {currentTab === "settings" && "Settings"}
                {currentTab === "profile" && "My Profile"}
                {currentTab === "about" && "About CareerGuide"}
                {currentTab === "help" && "Help & Support"}
              </h1>
            </div>
          </header>
          <main className="flex-1 p-6">
            {renderContent()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
