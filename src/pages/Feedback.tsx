import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  MessageSquare, 
  Star, 
  Send,
  Loader2,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  Meh
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

const feedbackTypes = [
  { id: "general", label: "General Feedback", description: "Share your overall experience" },
  { id: "feature", label: "Feature Request", description: "Suggest new features" },
  { id: "bug", label: "Bug Report", description: "Report an issue" },
  { id: "improvement", label: "Improvement", description: "Suggest improvements" }
];

const satisfactionLevels = [
  { value: "1", icon: ThumbsDown, label: "Very Dissatisfied", color: "text-destructive" },
  { value: "2", icon: ThumbsDown, label: "Dissatisfied", color: "text-destructive/70" },
  { value: "3", icon: Meh, label: "Neutral", color: "text-muted-foreground" },
  { value: "4", icon: ThumbsUp, label: "Satisfied", color: "text-primary/70" },
  { value: "5", icon: ThumbsUp, label: "Very Satisfied", color: "text-primary" }
];

const Feedback = () => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    type: "general",
    satisfaction: "",
    subject: "",
    message: "",
    email: user?.email || ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.satisfaction || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Thank you for your feedback!");
  };

  if (isSubmitted) {
    return (
      <>
        <Helmet>
          <title>Feedback Submitted - CareerGuide</title>
        </Helmet>
        
        <div className="min-h-screen bg-background">
          <Navbar />
          
          <main className="pt-24 pb-16 px-4">
            <div className="container mx-auto max-w-lg">
              <Card className="text-center">
                <CardContent className="pt-12 pb-8">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground mb-4">
                    Thank You!
                  </h1>
                  <p className="text-muted-foreground mb-8">
                    Your feedback has been submitted successfully. We appreciate your input and will use it to improve CareerGuide.
                  </p>
                  <Button variant="hero" onClick={() => setIsSubmitted(false)}>
                    Submit Another Feedback
                  </Button>
                </CardContent>
              </Card>
            </div>
          </main>

          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Feedback - CareerGuide</title>
        <meta name="description" content="Share your feedback and help us improve CareerGuide." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Share Your Feedback
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Help us improve CareerGuide by sharing your thoughts, suggestions, or reporting issues
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Feedback Type */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">Feedback Type</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {feedbackTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFormData({...formData, type: type.id})}
                          className={`
                            p-4 rounded-lg border text-left transition-all
                            ${formData.type === type.id 
                              ? "border-primary bg-primary/5" 
                              : "border-border hover:border-primary/50"
                            }
                          `}
                        >
                          <span className="font-medium text-foreground">{type.label}</span>
                          <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Satisfaction Rating */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">How satisfied are you with CareerGuide? *</Label>
                    <div className="flex justify-between gap-2">
                      {satisfactionLevels.map((level) => {
                        const LevelIcon = level.icon;
                        return (
                          <button
                            key={level.value}
                            type="button"
                            onClick={() => setFormData({...formData, satisfaction: level.value})}
                            className={`
                              flex-1 flex flex-col items-center gap-2 p-4 rounded-lg border transition-all
                              ${formData.satisfaction === level.value 
                                ? "border-primary bg-primary/5" 
                                : "border-border hover:border-primary/50"
                              }
                            `}
                          >
                            <LevelIcon className={`w-6 h-6 ${level.color}`} />
                            <span className="text-xs text-muted-foreground text-center">{level.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="Brief summary of your feedback"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">Your Feedback *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Please describe your feedback in detail..."
                      rows={6}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email (optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Your email for follow-up"
                    />
                    <p className="text-xs text-muted-foreground">
                      We'll only use this to follow up on your feedback if needed
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="hero"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Submit Feedback
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Feedback;
