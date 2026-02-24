import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  HelpCircle,
  MessageCircle,
  BookOpen,
  FileQuestion,
  Mail,
  ExternalLink,
  Lightbulb,
  Target,
  GraduationCap,
  ClipboardList,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I take the career assessment test?",
    answer:
      "Navigate to the 'Take Assessment' section from the dashboard or click on 'Career Test' in the sidebar. The test consists of 30 questions across various categories and takes about 15-20 minutes to complete.",
  },
  {
    question: "How are career recommendations generated?",
    answer:
      "Our system uses an advanced algorithm that analyzes your test responses, skills, interests, and educational background to suggest the most suitable career paths for you.",
  },
  {
    question: "Can I retake the assessment?",
    answer:
      "Yes! You can take the assessment multiple times. Each result is saved in your history so you can track your progress and see how your interests evolve over time.",
  },
  {
    question: "How do I update my profile information?",
    answer:
      "Go to the 'Profile' section in the dashboard sidebar. There you can edit your personal details, educational background, skills, and career interests.",
  },
  {
    question: "What do the score charts mean?",
    answer:
      "The charts in your history section show your performance across different skill categories. Higher scores indicate stronger alignment with those areas, which helps in career matching.",
  },
];

const guides = [
  {
    icon: Target,
    title: "Take Career Assessment",
    description: "Complete the test to discover your ideal career paths",
    link: "/test",
  },
  {
    icon: GraduationCap,
    title: "Explore Careers",
    description: "Browse all available career options and their details",
    link: "/careers",
  },
  {
    icon: ClipboardList,
    title: "View Your Results",
    description: "Check your assessment history and score breakdown",
    link: "/dashboard?tab=history",
  },
];

export function DashboardHelp() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Help & Support</h2>
        <p className="text-muted-foreground">
          Get answers to common questions and learn how to use CareerGuide effectively
        </p>
      </div>

      {/* Quick Start Guides */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Quick Start Guide</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {guides.map((guide, index) => (
            <Link
              key={index}
              to={guide.link}
              className="p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group"
            >
              <guide.icon className="w-8 h-8 text-primary mb-3" />
              <h4 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                {guide.title}
              </h4>
              <p className="text-sm text-muted-foreground">{guide.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileQuestion className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Frequently Asked Questions</h3>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Contact Support */}
      <div className="bg-card rounded-2xl border border-border shadow-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Need More Help?</h3>
        </div>
        <p className="text-muted-foreground mb-4">
          Can't find what you're looking for? Our support team is here to help you.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="gap-2">
            <Mail className="w-4 h-4" />
            Email Support
          </Button>
          <Button variant="outline" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Documentation
            <ExternalLink className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/20">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Pro Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Complete your profile for more accurate career recommendations</li>
              <li>• Take the assessment when you have 15-20 minutes of uninterrupted time</li>
              <li>• Answer honestly - there are no right or wrong answers</li>
              <li>• Review your results regularly to track your career interests over time</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}