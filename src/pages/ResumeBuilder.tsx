import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Award,
  Plus,
  Trash2,
  Download,
  Eye,
  Loader2,
  Palette
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { templates, ModernTemplate, ClassicTemplate, CreativeTemplate, MinimalTemplate } from "@/components/resume/ResumeTemplates";

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
}

interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
}

const ResumeBuilder = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [activeSection, setActiveSection] = useState("personal");
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    summary: ""
  });

  const [education, setEducation] = useState<Education[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    if (user) {
      fetchProfileData();
    }
  }, [user]);

  const fetchProfileData = async () => {
    try {
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .maybeSingle();

      if (profile) {
        setPersonalInfo(prev => ({
          ...prev,
          fullName: profile.full_name || "",
          email: profile.email || user?.email || "",
          phone: profile.phone || "",
        }));
        setSkills(profile.technical_skills || []);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addEducation = () => {
    setEducation([...education, {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      year: ""
    }]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  const removeEducation = (id: string) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  const addExperience = () => {
    setExperience([...experience, {
      id: Date.now().toString(),
      company: "",
      position: "",
      duration: "",
      description: ""
    }]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const removeExperience = (id: string) => {
    setExperience(experience.filter(exp => exp.id !== id));
  };

  const addProject = () => {
    setProjects([...projects, {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: ""
    }]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setProjects(projects.map(proj => 
      proj.id === id ? { ...proj, [field]: value } : proj
    ));
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(proj => proj.id !== id));
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleDownload = async () => {
    if (!resumeRef.current) {
      toast.error("Please switch to Preview mode first");
      return;
    }
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff"
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;
      
      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${personalInfo.fullName || "resume"}.pdf`);
      
      toast.success("Resume downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to download resume. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const sections = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: Code },
    { id: "skills", label: "Skills", icon: Award },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Resume Builder - CareerGuide</title>
        <meta name="description" content="Build a professional resume with our easy-to-use resume builder." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Resume Builder
                </h1>
                <p className="text-muted-foreground">
                  Create a professional resume in minutes
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
                  <Eye className="w-4 h-4 mr-2" />
                  {showPreview ? "Edit" : "Preview"}
                </Button>
                <Button variant="hero" onClick={handleDownload} disabled={isDownloading}>
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 mr-2" />
                  )}
                  {isDownloading ? "Generating..." : "Download PDF"}
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1 space-y-4">
                <Card className="sticky top-24">
                  <CardContent className="p-4">
                    <nav className="space-y-2">
                      {sections.map((section) => {
                        const SectionIcon = section.icon;
                        return (
                          <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={`
                              w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                              ${activeSection === section.id 
                                ? "bg-primary text-primary-foreground" 
                                : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                              }
                            `}
                          >
                            <SectionIcon className="w-5 h-5" />
                            {section.label}
                          </button>
                        );
                      })}
                    </nav>
                  </CardContent>
                </Card>

                {/* Template Selector */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Palette className="w-4 h-4 text-primary" />
                      <h3 className="font-medium text-foreground">Templates</h3>
                    </div>
                    <div className="space-y-2">
                      {templates.map((template) => (
                        <button
                          key={template.id}
                          onClick={() => setSelectedTemplate(template.id)}
                          className={`
                            w-full px-3 py-2 rounded-lg text-left transition-colors text-sm
                            ${selectedTemplate === template.id 
                              ? "bg-primary text-primary-foreground" 
                              : "hover:bg-secondary text-muted-foreground hover:text-foreground border border-border"
                            }
                          `}
                        >
                          <span className="font-medium">{template.name}</span>
                          <p className="text-xs opacity-80">{template.description}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {!showPreview ? (
                  <Card>
                    <CardContent className="p-6">
                      {/* Personal Info Section */}
                      {activeSection === "personal" && (
                        <div className="space-y-6">
                          <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Full Name</Label>
                              <Input
                                value={personalInfo.fullName}
                                onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
                                placeholder="John Doe"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Email</Label>
                              <Input
                                type="email"
                                value={personalInfo.email}
                                onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                                placeholder="john@example.com"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Phone</Label>
                              <Input
                                value={personalInfo.phone}
                                onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
                                placeholder="+1 234 567 8900"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Location</Label>
                              <Input
                                value={personalInfo.location}
                                onChange={(e) => setPersonalInfo({...personalInfo, location: e.target.value})}
                                placeholder="City, Country"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>LinkedIn</Label>
                              <Input
                                value={personalInfo.linkedin}
                                onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
                                placeholder="linkedin.com/in/johndoe"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Portfolio</Label>
                              <Input
                                value={personalInfo.portfolio}
                                onChange={(e) => setPersonalInfo({...personalInfo, portfolio: e.target.value})}
                                placeholder="johndoe.com"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Professional Summary</Label>
                            <Textarea
                              value={personalInfo.summary}
                              onChange={(e) => setPersonalInfo({...personalInfo, summary: e.target.value})}
                              placeholder="Brief summary of your professional background and career goals..."
                              rows={4}
                            />
                          </div>
                        </div>
                      )}

                      {/* Education Section */}
                      {activeSection === "education" && (
                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-foreground">Education</h2>
                            <Button variant="outline" size="sm" onClick={addEducation}>
                              <Plus className="w-4 h-4 mr-2" />
                              Add Education
                            </Button>
                          </div>
                          {education.length === 0 ? (
                            <p className="text-muted-foreground text-center py-8">
                              No education added yet. Click "Add Education" to get started.
                            </p>
                          ) : (
                            education.map((edu) => (
                              <div key={edu.id} className="border border-border rounded-lg p-4 space-y-4">
                                <div className="flex justify-end">
                                  <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)}>
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label>Institution</Label>
                                    <Input
                                      value={edu.institution}
                                      onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                                      placeholder="University Name"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Degree</Label>
                                    <Input
                                      value={edu.degree}
                                      onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                      placeholder="Bachelor's, Master's, etc."
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Field of Study</Label>
                                    <Input
                                      value={edu.field}
                                      onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                                      placeholder="Computer Science"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Year</Label>
                                    <Input
                                      value={edu.year}
                                      onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                                      placeholder="2020 - 2024"
                                    />
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* Experience Section */}
                      {activeSection === "experience" && (
                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-foreground">Work Experience</h2>
                            <Button variant="outline" size="sm" onClick={addExperience}>
                              <Plus className="w-4 h-4 mr-2" />
                              Add Experience
                            </Button>
                          </div>
                          {experience.length === 0 ? (
                            <p className="text-muted-foreground text-center py-8">
                              No experience added yet. Click "Add Experience" to get started.
                            </p>
                          ) : (
                            experience.map((exp) => (
                              <div key={exp.id} className="border border-border rounded-lg p-4 space-y-4">
                                <div className="flex justify-end">
                                  <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)}>
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <Label>Company</Label>
                                    <Input
                                      value={exp.company}
                                      onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                      placeholder="Company Name"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Position</Label>
                                    <Input
                                      value={exp.position}
                                      onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                                      placeholder="Software Engineer"
                                    />
                                  </div>
                                  <div className="md:col-span-2 space-y-2">
                                    <Label>Duration</Label>
                                    <Input
                                      value={exp.duration}
                                      onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                                      placeholder="Jan 2022 - Present"
                                    />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <Label>Description</Label>
                                  <Textarea
                                    value={exp.description}
                                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                                    placeholder="Describe your responsibilities and achievements..."
                                    rows={3}
                                  />
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* Projects Section */}
                      {activeSection === "projects" && (
                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-foreground">Projects</h2>
                            <Button variant="outline" size="sm" onClick={addProject}>
                              <Plus className="w-4 h-4 mr-2" />
                              Add Project
                            </Button>
                          </div>
                          {projects.length === 0 ? (
                            <p className="text-muted-foreground text-center py-8">
                              No projects added yet. Click "Add Project" to get started.
                            </p>
                          ) : (
                            projects.map((proj) => (
                              <div key={proj.id} className="border border-border rounded-lg p-4 space-y-4">
                                <div className="flex justify-end">
                                  <Button variant="ghost" size="sm" onClick={() => removeProject(proj.id)}>
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <Label>Project Name</Label>
                                    <Input
                                      value={proj.name}
                                      onChange={(e) => updateProject(proj.id, "name", e.target.value)}
                                      placeholder="Project Name"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Technologies Used</Label>
                                    <Input
                                      value={proj.technologies}
                                      onChange={(e) => updateProject(proj.id, "technologies", e.target.value)}
                                      placeholder="React, Node.js, MongoDB"
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Textarea
                                      value={proj.description}
                                      onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                                      placeholder="Describe the project and your role..."
                                      rows={3}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* Skills Section */}
                      {activeSection === "skills" && (
                        <div className="space-y-6">
                          <h2 className="text-xl font-semibold text-foreground">Skills</h2>
                          <div className="flex gap-2">
                            <Input
                              value={newSkill}
                              onChange={(e) => setNewSkill(e.target.value)}
                              placeholder="Add a skill..."
                              onKeyPress={(e) => e.key === "Enter" && addSkill()}
                            />
                            <Button variant="outline" onClick={addSkill}>
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                                {skill}
                                <button onClick={() => removeSkill(skill)} className="ml-2">
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  /* Resume Preview with Templates */
                  <Card className="bg-white overflow-hidden">
                    <CardContent className="p-0">
                      <div ref={resumeRef}>
                        {selectedTemplate === "modern" && (
                          <ModernTemplate
                            personalInfo={personalInfo}
                            education={education}
                            experience={experience}
                            projects={projects}
                            skills={skills}
                          />
                        )}
                        {selectedTemplate === "classic" && (
                          <ClassicTemplate
                            personalInfo={personalInfo}
                            education={education}
                            experience={experience}
                            projects={projects}
                            skills={skills}
                          />
                        )}
                        {selectedTemplate === "creative" && (
                          <CreativeTemplate
                            personalInfo={personalInfo}
                            education={education}
                            experience={experience}
                            projects={projects}
                            skills={skills}
                          />
                        )}
                        {selectedTemplate === "minimal" && (
                          <MinimalTemplate
                            personalInfo={personalInfo}
                            education={education}
                            experience={experience}
                            projects={projects}
                            skills={skills}
                          />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ResumeBuilder;
