import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Building2, 
  ExternalLink,
  Clock,
  MapPin,
  Star,
  Loader2,
  RefreshCw,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface Course {
  name: string;
  provider: string;
  duration: string;
  level: string;
  description: string;
  relevance: string;
  url: string;
}

interface College {
  name: string;
  location: string;
  programs: string[];
  ranking: string;
  description: string;
  website: string;
}

const AIRecommendations = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("courses");
  const [courses, setCourses] = useState<Course[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);
  const [isLoadingColleges, setIsLoadingColleges] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .maybeSingle();
      
      setProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const fetchCourseRecommendations = async () => {
    setIsLoadingCourses(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-recommendations", {
        body: {
          type: "courses",
          profile,
          skills: profile?.technical_skills || []
        }
      });

      if (error) throw error;
      
      if (data.error) {
        toast.error(data.error);
        return;
      }

      setCourses(data.recommendations || []);
      toast.success("Course recommendations loaded!");
    } catch (error) {
      console.error("Error fetching courses:", error);
      toast.error("Failed to load course recommendations");
    } finally {
      setIsLoadingCourses(false);
    }
  };

  const fetchCollegeRecommendations = async () => {
    setIsLoadingColleges(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-recommendations", {
        body: {
          type: "colleges",
          profile,
          skills: profile?.technical_skills || []
        }
      });

      if (error) throw error;
      
      if (data.error) {
        toast.error(data.error);
        return;
      }

      setColleges(data.recommendations || []);
      toast.success("College recommendations loaded!");
    } catch (error) {
      console.error("Error fetching colleges:", error);
      toast.error("Failed to load college recommendations");
    } finally {
      setIsLoadingColleges(false);
    }
  };

  useEffect(() => {
    if (profile && activeTab === "courses" && courses.length === 0) {
      fetchCourseRecommendations();
    } else if (profile && activeTab === "colleges" && colleges.length === 0) {
      fetchCollegeRecommendations();
    }
  }, [profile, activeTab]);

  return (
    <>
      <Helmet>
        <title>AI Recommendations - CareerGuide</title>
        <meta name="description" content="Get AI-powered course and college recommendations based on your profile." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-5xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  AI Recommendations
                </h1>
              </div>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Personalized course and college suggestions powered by AI, based on your profile and interests
              </p>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="courses" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Course Recommendations
                </TabsTrigger>
                <TabsTrigger value="colleges" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  College Suggestions
                </TabsTrigger>
              </TabsList>

              {/* Courses Tab */}
              <TabsContent value="courses">
                <div className="flex justify-end mb-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={fetchCourseRecommendations}
                    disabled={isLoadingCourses}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isLoadingCourses ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                </div>

                {isLoadingCourses ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">Generating course recommendations...</p>
                  </div>
                ) : courses.length === 0 ? (
                  <Card>
                    <CardContent className="py-16 text-center">
                      <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">No recommendations yet</h3>
                      <p className="text-muted-foreground mb-4">Complete your profile to get personalized course recommendations</p>
                      <Button variant="hero" onClick={() => navigate("/dashboard?tab=profile")}>
                        Complete Profile
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {courses.map((course, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-lg font-semibold text-foreground">{course.name}</h3>
                                <Badge variant="secondary">{course.level}</Badge>
                              </div>
                              <p className="text-primary font-medium mb-2">{course.provider}</p>
                              <p className="text-muted-foreground text-sm mb-3">{course.description}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {course.duration}
                                </span>
                              </div>
                              <div className="bg-primary/5 rounded-lg p-3 mb-4">
                                <p className="text-sm text-foreground">
                                  <strong>Why this course:</strong> {course.relevance}
                                </p>
                              </div>
                              <Button variant="outline" size="sm" asChild>
                                <a href={course.url} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  View Course
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Colleges Tab */}
              <TabsContent value="colleges">
                <div className="flex justify-end mb-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={fetchCollegeRecommendations}
                    disabled={isLoadingColleges}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isLoadingColleges ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                </div>

                {isLoadingColleges ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">Finding the best colleges for you...</p>
                  </div>
                ) : colleges.length === 0 ? (
                  <Card>
                    <CardContent className="py-16 text-center">
                      <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">No recommendations yet</h3>
                      <p className="text-muted-foreground mb-4">Complete your profile to get personalized college suggestions</p>
                      <Button variant="hero" onClick={() => navigate("/dashboard?tab=profile")}>
                        Complete Profile
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {colleges.map((college, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-lg font-semibold text-foreground">{college.name}</h3>
                                <Badge variant="secondary" className="flex items-center gap-1">
                                  <Star className="w-3 h-3" />
                                  {college.ranking}
                                </Badge>
                              </div>
                              <p className="text-muted-foreground text-sm flex items-center gap-1 mb-3">
                                <MapPin className="w-4 h-4" />
                                {college.location}
                              </p>
                              <p className="text-muted-foreground text-sm mb-3">{college.description}</p>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {college.programs.map((program, i) => (
                                  <Badge key={i} variant="outline">{program}</Badge>
                                ))}
                              </div>
                              <Button variant="outline" size="sm" asChild>
                                <a href={college.website} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  Visit Website
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AIRecommendations;
