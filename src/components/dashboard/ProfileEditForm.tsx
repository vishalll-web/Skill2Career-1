import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Save, X, Plus } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { z } from "zod";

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

interface ProfileEditFormProps {
  profile: Profile | null;
  onSave: () => void;
  onCancel: () => void;
}

const profileSchema = z.object({
  full_name: z.string().trim().max(100, "Name must be less than 100 characters").optional(),
  phone: z.string().trim().max(15, "Phone must be less than 15 characters").optional(),
  college: z.string().trim().max(200, "College name must be less than 200 characters").optional(),
  stream: z.string().trim().max(100, "Stream must be less than 100 characters").optional(),
  year_of_study: z.string().optional(),
  cgpa: z.number().min(0, "CGPA must be positive").max(10, "CGPA must be 10 or less").optional().nullable(),
});

const streams = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Chemical Engineering",
  "Biotechnology",
  "Commerce",
  "Arts & Humanities",
  "Science",
  "Medicine (MBBS/BDS)",
  "Nursing",
  "Pharmacy",
  "Agriculture",
  "Law",
  "Architecture",
  "Design",
  "Management/MBA",
  "Other",
];

const yearOptions = [
  "10th Standard",
  "11th Standard", 
  "12th Standard",
  "1st Year UG",
  "2nd Year UG",
  "3rd Year UG",
  "4th Year UG",
  "Postgraduate",
  "PhD Scholar",
  "Graduate/Working Professional"
];

const skillSuggestions = [
  "JavaScript",
  "Python",
  "Java",
  "React",
  "Node.js",
  "SQL",
  "HTML/CSS",
  "Machine Learning",
  "Data Analysis",
  "Cloud Computing",
  "Git",
  "TypeScript",
];

const careerSuggestions = [
  "Software Developer",
  "Data Analyst",
  "AI/ML Engineer",
  "Frontend Developer",
  "Backend Developer",
  "UI/UX Designer",
  "Cloud Engineer",
  "Cybersecurity Analyst",
  "DevOps Engineer",
  "Product Manager",
];

export function ProfileEditForm({ profile, onSave, onCancel }: ProfileEditFormProps) {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || "",
    phone: profile?.phone || "",
    college: profile?.college || "",
    stream: profile?.stream || "",
    year_of_study: profile?.year_of_study || "",
    cgpa: profile?.cgpa?.toString() || "",
  });
  const [skills, setSkills] = useState<string[]>(profile?.technical_skills || []);
  const [interests, setInterests] = useState<string[]>(profile?.career_interests || []);
  const [newSkill, setNewSkill] = useState("");
  const [newInterest, setNewInterest] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const validatedData = profileSchema.parse({
        full_name: formData.full_name || undefined,
        phone: formData.phone || undefined,
        college: formData.college || undefined,
        stream: formData.stream || undefined,
        year_of_study: formData.year_of_study || undefined,
        cgpa: formData.cgpa ? parseFloat(formData.cgpa) : null,
      });

      setIsLoading(true);

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: validatedData.full_name || null,
          phone: validatedData.phone || null,
          college: validatedData.college || null,
          stream: validatedData.stream || null,
          year_of_study: validatedData.year_of_study || null,
          cgpa: validatedData.cgpa,
          technical_skills: skills.length > 0 ? skills : null,
          career_interests: interests.length > 0 ? interests : null,
        })
        .eq("id", user!.id);

      if (error) throw error;

      toast.success("Profile updated successfully!");
      onSave();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        toast.error("Failed to update profile");
        console.error(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim()) && skills.length < 20) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const addInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim()) && interests.length < 10) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest("");
    }
  };

  const removeInterest = (interest: string) => {
    setInterests(interests.filter((i) => i !== interest));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <h3 className="font-semibold text-foreground mb-6">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="full_name">Full Name</Label>
            <Input
              id="full_name"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              placeholder="Enter your full name"
              maxLength={100}
            />
            {errors.full_name && <p className="text-sm text-destructive">{errors.full_name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter your phone number"
              maxLength={15}
            />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="college">College/University</Label>
            <Input
              id="college"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              placeholder="Enter your college name"
              maxLength={200}
            />
            {errors.college && <p className="text-sm text-destructive">{errors.college}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream">Stream/Branch</Label>
            <Select
              value={formData.stream}
              onValueChange={(value) => setFormData({ ...formData, stream: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your stream" />
              </SelectTrigger>
              <SelectContent>
                {streams.map((stream) => (
                  <SelectItem key={stream} value={stream}>
                    {stream}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="year_of_study">Year of Study</Label>
            <Select
              value={formData.year_of_study}
              onValueChange={(value) => setFormData({ ...formData, year_of_study: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {yearOptions.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cgpa">CGPA</Label>
            <Input
              id="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
              placeholder="Enter your CGPA (0-10)"
            />
            {errors.cgpa && <p className="text-sm text-destructive">{errors.cgpa}</p>}
          </div>
        </div>
      </div>

      {/* Technical Skills */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Technical Skills</h3>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill..."
              maxLength={50}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
            />
            <Button type="button" variant="outline" onClick={addSkill}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Skill suggestions */}
          <div className="flex flex-wrap gap-2">
            {skillSuggestions
              .filter((s) => !skills.includes(s))
              .slice(0, 6)
              .map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSkills([...skills, skill])}
                  className="px-3 py-1 text-sm bg-secondary/50 text-muted-foreground rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  + {skill}
                </button>
              ))}
          </div>

          {/* Selected skills */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium flex items-center gap-2"
              >
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>
                  <X className="w-3 h-3 hover:text-destructive" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Career Interests */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Career Interests</h3>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              placeholder="Add a career interest..."
              maxLength={50}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addInterest();
                }
              }}
            />
            <Button type="button" variant="outline" onClick={addInterest}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Interest suggestions */}
          <div className="flex flex-wrap gap-2">
            {careerSuggestions
              .filter((c) => !interests.includes(c))
              .slice(0, 5)
              .map((career) => (
                <button
                  key={career}
                  type="button"
                  onClick={() => setInterests([...interests, career])}
                  className="px-3 py-1 text-sm bg-secondary/50 text-muted-foreground rounded-full hover:bg-accent/10 hover:text-accent transition-colors"
                >
                  + {career}
                </button>
              ))}
          </div>

          {/* Selected interests */}
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium flex items-center gap-2"
              >
                {interest}
                <button type="button" onClick={() => removeInterest(interest)}>
                  <X className="w-3 h-3 hover:text-destructive" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="gradient-primary" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </form>
  );
}