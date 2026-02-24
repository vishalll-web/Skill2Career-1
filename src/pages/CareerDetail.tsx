import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { careers } from "@/data/careers";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Briefcase, IndianRupee, CheckCircle, BookOpen, GraduationCap, PlayCircle } from "lucide-react";
import YouTubePlayer, { VideoListItem } from "@/components/careers/YouTubePlayer";
import { getCareerImage } from "@/data/careerImages";
import { getCareerVideos } from "@/data/careerVideos";
import LanguageSelector from "@/components/careers/LanguageSelector";

const CareerDetail = () => {
  const { id } = useParams();
  const career = careers.find((c) => c.id === id);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const videos = id ? getCareerVideos(id, selectedLanguage) : [];
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const careerImage = id ? getCareerImage(id) : "";

  // Reset video index when language changes
  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    setActiveVideoIndex(0);
  };

  if (!career) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Career not found</h1>
            <Link to="/careers">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Careers
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const activeVideo = videos[activeVideoIndex];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/careers" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Careers
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header with Hero Image */}
              <div className="bg-card rounded-3xl overflow-hidden border border-border shadow-card animate-fade-in">
                {/* Career Hero Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={careerImage} 
                    alt={career.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-start gap-4">
                      <div className="text-5xl bg-card/80 p-3 rounded-2xl backdrop-blur-sm">{career.icon}</div>
                      <div>
                        <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary text-primary-foreground mb-2">
                          {career.category}
                        </span>
                        <h1 className="text-3xl font-bold text-foreground">{career.name}</h1>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-4">
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {career.description}
                  </p>

                  <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <span className="text-foreground">{career.suitableStream.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <IndianRupee className="w-5 h-5 text-accent" />
                      <span className="text-foreground font-semibold">{career.avgSalary}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Courses Section */}
              <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-accent/10">
                      <PlayCircle className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-foreground">Video Courses</h2>
                      <p className="text-sm text-muted-foreground">Learn from YouTube experts</p>
                    </div>
                  </div>
                  <LanguageSelector 
                    selectedLanguage={selectedLanguage} 
                    onLanguageChange={handleLanguageChange} 
                  />
                </div>

                {videos.length > 0 ? (
                  <div className="space-y-6">
                    {/* Featured Video Player */}
                    <YouTubePlayer
                      videoId={activeVideo.videoId}
                      title={activeVideo.title}
                      duration={activeVideo.duration}
                    />

                    {/* Video Playlist */}
                    {videos.length > 1 && (
                      <div className="space-y-3">
                        <h3 className="font-medium text-foreground flex items-center gap-2">
                          <PlayCircle className="w-4 h-4 text-primary" />
                          Playlist ({videos.length} videos)
                        </h3>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                          {videos.map((video, index) => (
                            <VideoListItem
                              key={index}
                              videoId={video.videoId}
                              title={video.title}
                              duration={video.duration}
                              isActive={index === activeVideoIndex}
                              onClick={() => setActiveVideoIndex(index)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <PlayCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Video courses coming soon</p>
                  </div>
                )}
              </div>

              {/* Roadmap */}
              <div className="bg-card rounded-3xl p-8 border border-border shadow-card animate-fade-in stagger-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Career Roadmap</h2>
                </div>

                <div className="space-y-4">
                  {career.roadmap.map((step, index) => (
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
              {/* Skills Required */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-3">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-accent/10">
                    <BookOpen className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground">Skills Required</h3>
                </div>

                <div className="space-y-3">
                  {career.skillsRequired.map((skill, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-card rounded-2xl p-6 border border-border shadow-card animate-fade-in stagger-4">
                <h3 className="font-semibold text-foreground mb-2">Ready to pursue this career?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Take our assessment to see if this career matches your profile.
                </p>
                <Link to="/test">
                  <Button variant="hero" className="w-full">
                    Take Assessment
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

export default CareerDetail;