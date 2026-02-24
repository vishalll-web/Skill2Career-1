import { Button } from "@/components/ui/button";
import { languages } from "@/data/careerVideos";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

const LanguageSelector = ({ selectedLanguage, onLanguageChange }: LanguageSelectorProps) => {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1 text-muted-foreground mr-2">
        <Globe className="w-4 h-4" />
        <span className="text-sm font-medium">Language:</span>
      </div>
      {languages.map((lang) => (
        <Button
          key={lang.code}
          variant={selectedLanguage === lang.code ? "default" : "outline"}
          size="sm"
          onClick={() => onLanguageChange(lang.code)}
          className={`flex items-center gap-1.5 transition-all ${
            selectedLanguage === lang.code
              ? "bg-primary text-primary-foreground shadow-md"
              : "hover:bg-accent/50"
          }`}
        >
          <span className="text-base">{lang.flag}</span>
          <span className="font-medium">{lang.name}</span>
        </Button>
      ))}
    </div>
  );
};

export default LanguageSelector;
