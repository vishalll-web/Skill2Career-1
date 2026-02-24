import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { exams, Exam } from "@/data/exams";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  Target, 
  ChevronRight,
  GraduationCap,
  X
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = [...new Set(exams.map(exam => exam.category))];
const difficultyLevels = [...new Set(exams.map(exam => exam.difficultyLevel))];

const Exams = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const filteredExams = useMemo(() => {
    return exams.filter(exam => {
      const matchesSearch = 
        exam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "all" || exam.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === "all" || exam.difficultyLevel === selectedDifficulty;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
  };

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || selectedDifficulty !== "all";

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy to Moderate":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Moderate":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "Moderate to High":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "High":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "Very High":
        return "bg-red-600/10 text-red-700 border-red-600/20";
      case "Extremely High":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <>
      <Helmet>
        <title>Competitive Exams in India - CareerGuide</title>
        <meta name="description" content="Explore all competitive exams in India including JEE, NEET, UPSC, CAT, and more. Get exam patterns, eligibility, and preparation roadmaps." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <GraduationCap className="w-4 h-4" />
                {exams.length}+ Competitive Exams
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Competitive <span className="text-primary">Exams</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Find detailed information about competitive exams across engineering, medical, civil services, banking, and more.
              </p>
            </div>

            {/* Filters */}
            <div className="bg-card rounded-2xl border border-border p-6 mb-8 shadow-card">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search exams by name or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                    <SelectTrigger className="w-[180px]">
                      <Target className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      {difficultyLevels.map(level => (
                        <SelectItem key={level} value={level}>{level}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {hasActiveFilters && (
                    <Button variant="ghost" onClick={clearFilters} className="gap-2">
                      <X className="w-4 h-4" />
                      Clear
                    </Button>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(selectedCategory === category ? "all" : category)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing <span className="text-foreground font-semibold">{filteredExams.length}</span> exams
              </p>
            </div>

            {/* Exam Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => (
                <Link to={`/exams/${exam.id}`} key={exam.id}>
                  <Card className="group h-full bg-card hover:border-primary/30 hover:shadow-card transition-all duration-300 cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{exam.icon}</div>
                        <Badge variant="outline" className={getDifficultyColor(exam.difficultyLevel)}>
                          {exam.difficultyLevel}
                        </Badge>
                      </div>
                      
                      <div className="mb-3">
                        <Badge variant="secondary" className="mb-2">{exam.category}</Badge>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {exam.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{exam.fullName}</p>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {exam.description}
                      </p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{exam.avgAttempts}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{exam.examPattern.length} stages</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">{exam.importantDates}</span>
                        <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredExams.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No exams found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Exams;
