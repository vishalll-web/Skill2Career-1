import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { colleges, collegeTypes, collegeCategories, collegeStates } from "@/data/colleges";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  TrendingUp,
  ExternalLink,
  GraduationCap,
  X,
  IndianRupee
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Colleges = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedState, setSelectedState] = useState<string>("all");

  const filteredColleges = useMemo(() => {
    return colleges.filter(college => {
      const matchesSearch = 
        college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = selectedType === "all" || college.type === selectedType;
      const matchesCategory = selectedCategory === "all" || college.category === selectedCategory;
      const matchesState = selectedState === "all" || college.state === selectedState;
      
      return matchesSearch && matchesType && matchesCategory && matchesState;
    });
  }, [searchQuery, selectedType, selectedCategory, selectedState]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedCategory("all");
    setSelectedState("all");
  };

  const hasActiveFilters = searchQuery || selectedType !== "all" || selectedCategory !== "all" || selectedState !== "all";

  const getTypeColor = (type: string) => {
    switch (type) {
      case "IIT":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "IIM":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "AIIMS":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "NIT":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "NLU":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20";
      case "Private":
        return "bg-pink-500/10 text-pink-600 border-pink-500/20";
      case "School":
        return "bg-cyan-500/10 text-cyan-600 border-cyan-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <>
      <Helmet>
        <title>Top Colleges & Schools in India - CareerGuide</title>
        <meta name="description" content="Explore top colleges and schools in India including IITs, IIMs, AIIMS, NITs, and more. Get details on courses, placements, and admission." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <GraduationCap className="w-4 h-4" />
                {colleges.length}+ Institutions
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Colleges & <span className="text-primary">Schools</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover India's top educational institutions including IITs, IIMs, AIIMS, NITs, and leading schools.
              </p>
            </div>

            {/* Filters */}
            <div className="bg-card rounded-2xl border border-border p-6 mb-8 shadow-card">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search colleges by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {collegeTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[150px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {collegeCategories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger className="w-[150px]">
                      <MapPin className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {collegeStates.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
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
                {collegeTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(selectedType === type ? "all" : type)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      selectedType === type
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing <span className="text-foreground font-semibold">{filteredColleges.length}</span> institutions
              </p>
            </div>

            {/* College Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredColleges.map((college) => (
                <Card key={college.id} className="group h-full bg-card hover:border-primary/30 hover:shadow-card transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{college.icon}</div>
                      <Badge variant="outline" className={getTypeColor(college.type)}>
                        {college.type}
                      </Badge>
                    </div>
                    
                    <div className="mb-3">
                      <Badge variant="secondary" className="mb-2">{college.category}</Badge>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {college.shortName}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{college.name}</p>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {college.description}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{college.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Est. {college.established}</span>
                      </div>
                    </div>

                    {college.averagePackage !== "N/A" && (
                      <div className="flex items-center gap-4 text-sm mb-4">
                        <div className="flex items-center gap-1 text-accent">
                          <IndianRupee className="w-4 h-4" />
                          <span className="font-medium">{college.averagePackage} avg</span>
                        </div>
                        <div className="flex items-center gap-1 text-primary">
                          <TrendingUp className="w-4 h-4" />
                          <span className="font-medium">{college.highestPackage} max</span>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1 mb-4">
                      {college.admissionExams.slice(0, 3).map((exam, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                        >
                          {exam}
                        </span>
                      ))}
                    </div>

                    <a 
                      href={college.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
                    >
                      Visit Website
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredColleges.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🏫</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No institutions found</h3>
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

export default Colleges;
