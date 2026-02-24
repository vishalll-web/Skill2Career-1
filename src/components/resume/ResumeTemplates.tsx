import { Badge } from "@/components/ui/badge";

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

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

interface ResumeTemplateProps {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string[];
}

// Classic Template
export const ClassicTemplate = ({ personalInfo, education, experience, projects, skills }: ResumeTemplateProps) => (
  <div className="space-y-6 bg-white text-gray-900 p-8 font-serif">
    {/* Header */}
    <div className="text-center border-b-2 border-gray-800 pb-6">
      <h1 className="text-3xl font-bold text-gray-900 tracking-wide uppercase">{personalInfo.fullName || "Your Name"}</h1>
      <p className="text-gray-600 mt-2">
        {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(" | ")}
      </p>
      {(personalInfo.linkedin || personalInfo.portfolio) && (
        <p className="text-gray-500 text-sm mt-1">
          {[personalInfo.linkedin, personalInfo.portfolio].filter(Boolean).join(" | ")}
        </p>
      )}
    </div>

    {/* Summary */}
    {personalInfo.summary && (
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-400 pb-1 mb-3">Profile</h2>
        <p className="text-gray-700 text-sm leading-relaxed">{personalInfo.summary}</p>
      </div>
    )}

    {/* Experience */}
    {experience.length > 0 && (
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-400 pb-1 mb-3">Experience</h2>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-gray-900">{exp.position}</h3>
              <span className="text-sm text-gray-500 italic">{exp.duration}</span>
            </div>
            <p className="text-gray-700 italic">{exp.company}</p>
            <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
          </div>
        ))}
      </div>
    )}

    {/* Education */}
    {education.length > 0 && (
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-400 pb-1 mb-3">Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
              <span className="text-sm text-gray-500 italic">{edu.year}</span>
            </div>
            <p className="text-gray-700 italic">{edu.institution}</p>
          </div>
        ))}
      </div>
    )}

    {/* Projects */}
    {projects.length > 0 && (
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-400 pb-1 mb-3">Projects</h2>
        {projects.map((proj) => (
          <div key={proj.id} className="mb-3">
            <h3 className="font-bold text-gray-900">{proj.name}</h3>
            <p className="text-sm text-gray-600 italic">{proj.technologies}</p>
            <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
          </div>
        ))}
      </div>
    )}

    {/* Skills */}
    {skills.length > 0 && (
      <div>
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-400 pb-1 mb-3">Skills</h2>
        <p className="text-gray-700 text-sm">{skills.join(" • ")}</p>
      </div>
    )}
  </div>
);

// Modern Template
export const ModernTemplate = ({ personalInfo, education, experience, projects, skills }: ResumeTemplateProps) => (
  <div className="bg-white text-gray-900 font-sans">
    {/* Header with accent */}
    <div className="bg-blue-600 text-white p-8">
      <h1 className="text-3xl font-bold">{personalInfo.fullName || "Your Name"}</h1>
      <p className="text-blue-100 mt-2">
        {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(" • ")}
      </p>
      {(personalInfo.linkedin || personalInfo.portfolio) && (
        <p className="text-blue-200 text-sm mt-1">
          {[personalInfo.linkedin, personalInfo.portfolio].filter(Boolean).join(" | ")}
        </p>
      )}
    </div>

    <div className="p-8 space-y-6">
      {/* Summary */}
      {personalInfo.summary && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            About Me
          </h2>
          <p className="text-gray-700">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Work Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4 pl-4 border-l-2 border-blue-200">
              <div className="flex justify-between">
                <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{exp.duration}</span>
              </div>
              <p className="text-blue-600 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3 pl-4 border-l-2 border-blue-200">
              <div className="flex justify-between">
                <h3 className="font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                <span className="text-sm text-gray-500">{edu.year}</span>
              </div>
              <p className="text-blue-600">{edu.institution}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Projects
          </h2>
          <div className="grid gap-3">
            {projects.map((proj) => (
              <div key={proj.id} className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                <p className="text-sm text-blue-600">{proj.technologies}</p>
                <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

// Creative Template
export const CreativeTemplate = ({ personalInfo, education, experience, projects, skills }: ResumeTemplateProps) => (
  <div className="bg-white text-gray-900 font-sans">
    <div className="flex">
      {/* Sidebar */}
      <div className="w-1/3 bg-gradient-to-b from-purple-700 to-purple-900 text-white p-6">
        <div className="mb-8">
          <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
            {personalInfo.fullName?.charAt(0) || "?"}
          </div>
          <h1 className="text-xl font-bold text-center">{personalInfo.fullName || "Your Name"}</h1>
        </div>

        <div className="space-y-4 text-sm">
          {personalInfo.email && (
            <div>
              <p className="text-purple-200 text-xs uppercase tracking-wider mb-1">Email</p>
              <p className="break-all">{personalInfo.email}</p>
            </div>
          )}
          {personalInfo.phone && (
            <div>
              <p className="text-purple-200 text-xs uppercase tracking-wider mb-1">Phone</p>
              <p>{personalInfo.phone}</p>
            </div>
          )}
          {personalInfo.location && (
            <div>
              <p className="text-purple-200 text-xs uppercase tracking-wider mb-1">Location</p>
              <p>{personalInfo.location}</p>
            </div>
          )}
        </div>

        {/* Skills in sidebar */}
        {skills.length > 0 && (
          <div className="mt-8">
            <p className="text-purple-200 text-xs uppercase tracking-wider mb-3">Skills</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-2 py-1 bg-white/20 rounded text-xs">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-6 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div>
            <h2 className="text-lg font-bold text-purple-700 mb-2 uppercase tracking-wider">About</h2>
            <p className="text-gray-700 text-sm">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-purple-700 mb-3 uppercase tracking-wider">Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4 relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-purple-500 before:rounded-full">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                  <span className="text-xs text-gray-500">{exp.duration}</span>
                </div>
                <p className="text-purple-600 text-sm">{exp.company}</p>
                <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-purple-700 mb-3 uppercase tracking-wider">Education</h2>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3 relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-purple-500 before:rounded-full">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <span className="text-xs text-gray-500">{edu.year}</span>
                </div>
                <p className="text-purple-600 text-sm">{edu.institution}</p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-purple-700 mb-3 uppercase tracking-wider">Projects</h2>
            {projects.map((proj) => (
              <div key={proj.id} className="mb-3 p-3 bg-purple-50 rounded-lg">
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                <p className="text-xs text-purple-600">{proj.technologies}</p>
                <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

// Minimal Template
export const MinimalTemplate = ({ personalInfo, education, experience, projects, skills }: ResumeTemplateProps) => (
  <div className="space-y-8 bg-white text-gray-900 p-8 font-sans">
    {/* Header */}
    <div className="pb-6">
      <h1 className="text-4xl font-light text-gray-900">{personalInfo.fullName || "Your Name"}</h1>
      <p className="text-gray-500 mt-2 text-sm">
        {[personalInfo.email, personalInfo.phone, personalInfo.location].filter(Boolean).join(" — ")}
      </p>
    </div>

    {/* Summary */}
    {personalInfo.summary && (
      <div>
        <p className="text-gray-600 leading-relaxed">{personalInfo.summary}</p>
      </div>
    )}

    {/* Experience */}
    {experience.length > 0 && (
      <div>
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Experience</h2>
        {experience.map((exp) => (
          <div key={exp.id} className="mb-5">
            <div className="flex justify-between items-baseline">
              <h3 className="font-medium text-gray-900">{exp.position}</h3>
              <span className="text-xs text-gray-400">{exp.duration}</span>
            </div>
            <p className="text-sm text-gray-500">{exp.company}</p>
            <p className="text-sm text-gray-600 mt-2">{exp.description}</p>
          </div>
        ))}
      </div>
    )}

    {/* Education */}
    {education.length > 0 && (
      <div>
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-medium text-gray-900">{edu.degree}, {edu.field}</h3>
              <span className="text-xs text-gray-400">{edu.year}</span>
            </div>
            <p className="text-sm text-gray-500">{edu.institution}</p>
          </div>
        ))}
      </div>
    )}

    {/* Projects */}
    {projects.length > 0 && (
      <div>
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Projects</h2>
        {projects.map((proj) => (
          <div key={proj.id} className="mb-4">
            <h3 className="font-medium text-gray-900">{proj.name}</h3>
            <p className="text-xs text-gray-400">{proj.technologies}</p>
            <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
          </div>
        ))}
      </div>
    )}

    {/* Skills */}
    {skills.length > 0 && (
      <div>
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Skills</h2>
        <p className="text-gray-600 text-sm">{skills.join(", ")}</p>
      </div>
    )}
  </div>
);

export const templates = [
  { id: "modern", name: "Modern", description: "Clean and professional with accent colors", component: ModernTemplate },
  { id: "classic", name: "Classic", description: "Traditional and elegant serif design", component: ClassicTemplate },
  { id: "creative", name: "Creative", description: "Bold sidebar layout with gradient", component: CreativeTemplate },
  { id: "minimal", name: "Minimal", description: "Simple and spacious design", component: MinimalTemplate },
];
