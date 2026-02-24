import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  BookOpen, 
  Code, 
  Target,
  Edit
} from "lucide-react";
import { ProfileEditForm } from "./ProfileEditForm";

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

interface DashboardProfileProps {
  profile: Profile | null;
  profileCompletion: number;
  onProfileUpdate?: () => void;
}

export function DashboardProfile({ profile, profileCompletion, onProfileUpdate }: DashboardProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  const profileFields = [
    { label: "Full Name", value: profile?.full_name, icon: User },
    { label: "Email", value: profile?.email, icon: Mail },
    { label: "Phone", value: profile?.phone, icon: Phone },
    { label: "College", value: profile?.college, icon: GraduationCap },
    { label: "Stream", value: profile?.stream, icon: BookOpen },
    { label: "Year of Study", value: profile?.year_of_study, icon: GraduationCap },
    { label: "CGPA", value: profile?.cgpa?.toString(), icon: Target },
  ];

  const handleSave = () => {
    setIsEditing(false);
    onProfileUpdate?.();
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Edit Profile</h2>
          <p className="text-muted-foreground">Update your personal information and preferences</p>
        </div>
        <ProfileEditForm
          profile={profile}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">My Profile</h2>
          <p className="text-muted-foreground">Manage your personal information and preferences</p>
        </div>
        <Button variant="outline" onClick={() => setIsEditing(true)}>
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Completion */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Profile Completion</h3>
          <span className="text-primary font-bold text-lg">{profileCompletion}%</span>
        </div>
        <Progress value={profileCompletion} className="h-3 mb-4" />
        <p className="text-sm text-muted-foreground">
          {profileCompletion < 100 
            ? "Complete your profile to get more accurate career recommendations."
            : "Great job! Your profile is complete."}
        </p>
      </div>

      {/* Personal Information */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <h3 className="font-semibold text-foreground mb-6">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {profileFields.map((field) => (
            <div key={field.label} className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <field.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{field.label}</p>
                <p className="font-medium text-foreground">
                  {field.value || <span className="text-muted-foreground italic">Not set</span>}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Skills */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Technical Skills</h3>
        </div>
        {profile?.technical_skills && profile.technical_skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.technical_skills.map((skill, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground italic">No skills added yet</p>
        )}
      </div>

      {/* Career Interests */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-accent" />
          <h3 className="font-semibold text-foreground">Career Interests</h3>
        </div>
        {profile?.career_interests && profile.career_interests.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.career_interests.map((interest, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium"
              >
                {interest}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground italic">No interests added yet</p>
        )}
      </div>

      <div className="flex justify-center">
        <Button className="gradient-primary" onClick={() => setIsEditing(true)}>
          <Edit className="w-4 h-4 mr-2" />
          Update Profile
        </Button>
      </div>
    </div>
  );
}