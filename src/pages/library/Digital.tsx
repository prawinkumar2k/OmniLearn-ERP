import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Eye, Search, Filter, Star, Clock, Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock digital resources data
const digitalResources = [
  {
    id: "DIGITAL-001",
    title: "Advanced Calculus Textbook",
    author: "Dr. Michael Thompson",
    type: "eBook",
    format: "PDF",
    size: "15.2 MB",
    pages: 450,
    category: "Mathematics",
    rating: 4.5,
    downloads: 234,
    publishYear: 2023,
    description: "Comprehensive guide to advanced calculus concepts with solved examples.",
    isBookmarked: true,
    lastAccessed: "2024-01-20"
  },
  {
    id: "DIGITAL-002",
    title: "Quantum Mechanics Lecture Series",
    author: "Prof. Sarah Chen",
    type: "Video",
    format: "MP4",
    size: "2.1 GB",
    duration: "12 hours",
    category: "Physics",
    rating: 4.8,
    downloads: 156,
    publishYear: 2024,
    description: "Complete video lecture series on quantum mechanics fundamentals.",
    isBookmarked: false,
    lastAccessed: null
  },
  {
    id: "DIGITAL-003",
    title: "Programming Best Practices",
    author: "David Park",
    type: "eBook",
    format: "EPUB",
    size: "8.7 MB",
    pages: 320,
    category: "Computer Science",
    rating: 4.3,
    downloads: 187,
    publishYear: 2023,
    description: "Essential programming practices and design patterns for modern development.",
    isBookmarked: true,
    lastAccessed: "2024-01-18"
  },
  {
    id: "DIGITAL-004",
    title: "Research Methodology Guide",
    author: "Dr. Lisa Anderson",
    type: "Document",
    format: "PDF",
    size: "5.4 MB",
    pages: 180,
    category: "Research",
    rating: 4.6,
    downloads: 98,
    publishYear: 2024,
    description: "Comprehensive guide to research methodology and academic writing.",
    isBookmarked: false,
    lastAccessed: "2024-01-15"
  }
];

export default function LibraryDigital() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const { toast } = useToast();

  const filteredResources = digitalResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || resource.category === categoryFilter;
    const matchesType = typeFilter === "all" || resource.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleDownload = (resourceId: string) => {
    toast({
      title: "Download Started",
      description: "Digital resource is being downloaded.",
    });
  };

  const handleView = (resourceId: string) => {
    toast({
      title: "Opening Resource",
      description: "Digital resource is being opened.",
    });
  };

  const handleBookmark = (resourceId: string) => {
    toast({
      title: "Bookmarked",
      description: "Resource has been bookmarked.",
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "eBook": return "bg-blue-100 text-blue-800 border-blue-300";
      case "Video": return "bg-purple-100 text-purple-800 border-purple-300";
      case "Document": return "bg-green-100 text-green-800 border-green-300";
      case "Audio": return "bg-orange-100 text-orange-800 border-orange-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">Digital Library</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Resources</p>
                <p className="text-2xl font-bold text-blue-800">{digitalResources.length}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">eBooks</p>
                <p className="text-2xl font-bold text-green-800">
                  {digitalResources.filter(r => r.type === "eBook").length}
                </p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Videos</p>
                <p className="text-2xl font-bold text-purple-800">
                  {digitalResources.filter(r => r.type === "Video").length}
                </p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Bookmarked</p>
                <p className="text-2xl font-bold text-orange-800">
                  {digitalResources.filter(r => r.isBookmarked).length}
                </p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <Bookmark className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search digital resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Mathematics">Mathematics</SelectItem>
                <SelectItem value="Physics">Physics</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
                <SelectItem value="Research">Research</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="eBook">eBooks</SelectItem>
                <SelectItem value="Video">Videos</SelectItem>
                <SelectItem value="Document">Documents</SelectItem>
                <SelectItem value="Audio">Audio</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <Card key={resource.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>by {resource.author}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getTypeColor(resource.type)}>
                    {resource.type}
                  </Badge>
                  {resource.isBookmarked && (
                    <Bookmark className="h-4 w-4 text-orange-500 fill-current" />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{resource.rating}</span>
                <span className="text-sm text-muted-foreground">({resource.downloads} downloads)</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Format:</span> {resource.format}</p>
                <p><span className="font-medium">Size:</span> {resource.size}</p>
                <p><span className="font-medium">Category:</span> {resource.category}</p>
                {resource.pages && (
                  <p><span className="font-medium">Pages:</span> {resource.pages}</p>
                )}
                {resource.duration && (
                  <p><span className="font-medium">Duration:</span> {resource.duration}</p>
                )}
              </div>

              <p className="text-sm text-muted-foreground">{resource.description}</p>

              {resource.lastAccessed && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  Last accessed: {new Date(resource.lastAccessed).toLocaleDateString()}
                </div>
              )}

              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={() => handleView(resource.id)}
                  className="flex-1"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDownload(resource.id)}
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBookmark(resource.id)}
                >
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}