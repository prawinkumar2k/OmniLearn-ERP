import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  Play, 
  Download, 
  FileText, 
  Video, 
  Clock, 
  CheckCircle, 
  Lock,
  Search,
  Filter,
  Star,
  Eye,
  Bookmark,
  Share2
} from "lucide-react";

const lessons = [
  {
    id: 1,
    title: "Introduction to Calculus",
    subject: "Advanced Mathematics",
    duration: "45 min",
    type: "Video Lecture",
    status: "completed",
    progress: 100,
    instructor: "Dr. Sarah Smith",
    description: "Fundamental concepts of differential calculus and its applications",
    videoUrl: "/api/placeholder/video/1",
    materials: [
      { name: "Lecture Notes.pdf", size: "2.3 MB", type: "pdf" },
      { name: "Practice Problems.pdf", size: "1.8 MB", type: "pdf" },
      { name: "Formula Sheet.pdf", size: "0.5 MB", type: "pdf" }
    ],
    rating: 4.8,
    views: 234,
    releaseDate: "2024-01-15",
    tags: ["Calculus", "Mathematics", "Derivatives"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 2,
    title: "Limits and Continuity",
    subject: "Advanced Mathematics", 
    duration: "52 min",
    type: "Video Lecture",
    status: "completed",
    progress: 100,
    instructor: "Dr. Sarah Smith",
    description: "Understanding limits, continuity, and their mathematical properties",
    videoUrl: "/api/placeholder/video/2",
    materials: [
      { name: "Limits Guide.pdf", size: "3.1 MB", type: "pdf" },
      { name: "Exercises.pdf", size: "2.2 MB", type: "pdf" }
    ],
    rating: 4.6,
    views: 198,
    releaseDate: "2024-01-18",
    tags: ["Limits", "Continuity", "Functions"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 3,
    title: "Derivatives and Applications",
    subject: "Advanced Mathematics",
    duration: "58 min", 
    type: "Video Lecture",
    status: "in-progress",
    progress: 65,
    instructor: "Dr. Sarah Smith",
    description: "Derivative rules, chain rule, and real-world applications",
    videoUrl: "/api/placeholder/video/3",
    materials: [
      { name: "Derivative Rules.pdf", size: "2.8 MB", type: "pdf" },
      { name: "Application Examples.pdf", size: "4.1 MB", type: "pdf" }
    ],
    rating: 4.9,
    views: 156,
    releaseDate: "2024-01-22",
    tags: ["Derivatives", "Chain Rule", "Applications"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 4,
    title: "Integration Techniques",
    subject: "Advanced Mathematics",
    duration: "63 min",
    type: "Video Lecture", 
    status: "available",
    progress: 0,
    instructor: "Dr. Sarah Smith",
    description: "Methods of integration including substitution and integration by parts",
    videoUrl: "/api/placeholder/video/4",
    materials: [
      { name: "Integration Methods.pdf", size: "3.5 MB", type: "pdf" },
      { name: "Practice Integration.pdf", size: "2.7 MB", type: "pdf" }
    ],
    rating: 4.7,
    views: 89,
    releaseDate: "2024-01-25",
    tags: ["Integration", "Substitution", "Techniques"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 5,
    title: "Wave-Particle Duality",
    subject: "Quantum Physics",
    duration: "41 min",
    type: "Video Lecture",
    status: "completed",
    progress: 100,
    instructor: "Prof. Michael Johnson",
    description: "Exploring the dual nature of light and matter at quantum scale",
    videoUrl: "/api/placeholder/video/5",
    materials: [
      { name: "Quantum Mechanics Intro.pdf", size: "4.2 MB", type: "pdf" },
      { name: "Wave Functions.pdf", size: "3.1 MB", type: "pdf" }
    ],
    rating: 4.8,
    views: 267,
    releaseDate: "2024-01-20",
    tags: ["Quantum", "Wave-Particle", "Physics"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 6,
    title: "Schrödinger Equation",
    subject: "Quantum Physics",
    duration: "56 min",
    type: "Video Lecture",
    status: "locked",
    progress: 0,
    instructor: "Prof. Michael Johnson", 
    description: "Understanding the fundamental equation of quantum mechanics",
    videoUrl: "/api/placeholder/video/6",
    materials: [
      { name: "Schrödinger Equation.pdf", size: "5.1 MB", type: "pdf" },
      { name: "Solutions Guide.pdf", size: "3.8 MB", type: "pdf" }
    ],
    rating: 4.9,
    views: 45,
    releaseDate: "2024-02-10",
    tags: ["Schrödinger", "Quantum Mechanics", "Equations"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 7,
    title: "Organic Synthesis Mechanisms", 
    subject: "Organic Chemistry",
    duration: "49 min",
    type: "Video Lecture",
    status: "completed",
    progress: 100,
    instructor: "Dr. Emily Brown",
    description: "Key reaction mechanisms in organic synthesis",
    videoUrl: "/api/placeholder/video/7",
    materials: [
      { name: "Reaction Mechanisms.pdf", size: "6.2 MB", type: "pdf" },
      { name: "Synthesis Examples.pdf", size: "4.5 MB", type: "pdf" }
    ],
    rating: 4.9,
    views: 189,
    releaseDate: "2024-01-28",
    tags: ["Organic", "Synthesis", "Mechanisms"],
    thumbnail: "/api/placeholder/400/225"
  },
  {
    id: 8,
    title: "Advanced Data Structures",
    subject: "Computer Science",
    duration: "72 min",
    type: "Interactive Lab",
    status: "in-progress", 
    progress: 40,
    instructor: "Dr. James Wilson",
    description: "Trees, graphs, and advanced data structure implementations",
    videoUrl: "/api/placeholder/video/8",
    materials: [
      { name: "Code Examples.zip", size: "15.3 MB", type: "zip" },
      { name: "Lab Instructions.pdf", size: "2.1 MB", type: "pdf" }
    ],
    rating: 4.7,
    views: 156,
    releaseDate: "2024-02-01",
    tags: ["Data Structures", "Programming", "Algorithms"],
    thumbnail: "/api/placeholder/400/225"
  }
];

export default function LMSLessons() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const { toast } = useToast();

  const subjects = Array.from(new Set(lessons.map(lesson => lesson.subject)));
  
  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = selectedSubject === "All" || lesson.subject === selectedSubject;
    const matchesStatus = selectedStatus === "All" || lesson.status === selectedStatus;
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const handlePlayLesson = (lesson: typeof lessons[0]) => {
    if (lesson.status === "locked") {
      toast({
        title: "Lesson Locked",
        description: "Complete previous lessons to unlock this content.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Starting Lesson",
      description: `Loading "${lesson.title}"...`,
    });
  };

  const handleDownloadMaterial = (material: typeof lessons[0]['materials'][0], lessonTitle: string) => {
    toast({
      title: "Downloading",
      description: `Downloading ${material.name} from ${lessonTitle}...`,
    });
  };

  const handleBookmark = (lesson: typeof lessons[0]) => {
    toast({
      title: "Bookmarked",
      description: `Added "${lesson.title}" to your bookmarks.`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800 border-green-200";
      case "in-progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "available": return "bg-orange-100 text-orange-800 border-orange-200";
      case "locked": return "bg-gray-100 text-gray-800 border-gray-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "in-progress": return <Play className="h-4 w-4" />;
      case "available": return <BookOpen className="h-4 w-4" />;
      case "locked": return <Lock className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const totalLessons = lessons.length;
  const completedLessons = lessons.filter(l => l.status === "completed").length;
  const inProgressLessons = lessons.filter(l => l.status === "in-progress").length;
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Lessons & Materials
          </h1>
          <p className="text-muted-foreground mt-2">
            Access your course content and learning materials
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          {completedLessons}/{totalLessons} Completed
        </Badge>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Completed</p>
                <p className="text-2xl font-bold text-green-700">{completedLessons}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">In Progress</p>
                <p className="text-2xl font-bold text-blue-700">{inProgressLessons}</p>
              </div>
              <Play className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Overall Progress</p>
                <p className="text-2xl font-bold text-purple-700">{overallProgress}%</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Total Lessons</p>
                <p className="text-2xl font-bold text-orange-700">{totalLessons}</p>
              </div>
              <Video className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search lessons, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedSubject === "All" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSubject("All")}
              >
                All Subjects
              </Button>
              {subjects.map((subject) => (
                <Button
                  key={subject}
                  variant={selectedSubject === subject ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSubject(subject)}
                  className="hidden md:inline-flex"
                >
                  {subject.split(' ')[0]}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              {["All", "completed", "in-progress", "available", "locked"].map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className="capitalize"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {status === "All" ? "All" : status.replace("-", " ")}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
            <div className="relative">
              <img 
                src={lesson.thumbnail} 
                alt={lesson.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  size="lg"
                  onClick={() => handlePlayLesson(lesson)}
                  disabled={lesson.status === "locked"}
                  className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30"
                >
                  {lesson.status === "locked" ? (
                    <Lock className="h-6 w-6 mr-2" />
                  ) : (
                    <Play className="h-6 w-6 mr-2" />
                  )}
                  {lesson.status === "locked" ? "Locked" : "Play Lesson"}
                </Button>
              </div>
              <div className="absolute top-4 left-4">
                <Badge variant="outline" className={getStatusColor(lesson.status)}>
                  {getStatusIcon(lesson.status)}
                  {lesson.status.replace("-", " ").toUpperCase()}
                </Badge>
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant="outline" className="bg-black/50 text-white border-white/30">
                  <Clock className="h-3 w-3 mr-1" />
                  {lesson.duration}
                </Badge>
              </div>
            </div>

            <CardHeader className="pb-3">
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1 flex-1">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {lesson.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {lesson.subject} • {lesson.instructor}
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleBookmark(lesson)}
                  className="shrink-0"
                >
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {lesson.description}
              </p>

              {/* Progress Bar for In-Progress Lessons */}
              {lesson.status === "in-progress" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{lesson.progress}%</span>
                  </div>
                  <Progress value={lesson.progress} className="h-2" />
                </div>
              )}

              {/* Lesson Stats */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{lesson.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    <span>{lesson.views}</span>
                  </div>
                </div>
                <span>{new Date(lesson.releaseDate).toLocaleDateString()}</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {lesson.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Materials */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Materials ({lesson.materials.length})</h4>
                <div className="space-y-1">
                  {lesson.materials.slice(0, 2).map((material, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 bg-accent/50 rounded">
                      <div className="flex items-center gap-2">
                        <FileText className="h-3 w-3" />
                        <span className="truncate">{material.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {material.size}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownloadMaterial(material, lesson.title)}
                        className="h-6 w-6 p-0"
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {lesson.materials.length > 2 && (
                    <div className="text-xs text-muted-foreground text-center py-1">
                      +{lesson.materials.length - 2} more materials
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => handlePlayLesson(lesson)}
                  disabled={lesson.status === "locked"}
                >
                  {lesson.status === "in-progress" ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Continue
                    </>
                  ) : lesson.status === "completed" ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Rewatch
                    </>
                  ) : lesson.status === "available" ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Locked
                    </>
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No lessons found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}