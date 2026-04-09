import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  Clock, 
  Users, 
  Award, 
  PlayCircle, 
  FileText, 
  Search, 
  Filter,
  Calendar,
  BarChart3,
  Download,
  MessageCircle,
  Star,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Video,
  PenTool,
  Target
} from "lucide-react";

const subjects = [
  {
    id: 1,
    name: "Advanced Mathematics",
    code: "MATH301",
    teacher: {
      name: "Dr. Sarah Smith",
      avatar: "/api/placeholder/40/40",
      email: "sarah.smith@edu.com",
      rating: 4.8
    },
    progress: 75,
    totalLessons: 24,
    completedLessons: 18,
    status: "Active",
    nextClass: "2024-02-05T09:00:00",
    description: "Advanced calculus, linear algebra, and differential equations",
    category: "Core",
    credits: 4,
    assignments: {
      pending: 2,
      submitted: 8,
      graded: 6
    },
    grades: {
      average: 88.5,
      lastTest: 92,
      trend: "up"
    },
    materials: 15,
    discussions: 23,
    announcements: 3,
    color: "from-blue-500 to-blue-600"
  },
  {
    id: 2,
    name: "Quantum Physics",
    code: "PHYS401",
    teacher: {
      name: "Prof. Michael Johnson",
      avatar: "/api/placeholder/40/40",
      email: "michael.johnson@edu.com",
      rating: 4.6
    },
    progress: 60,
    totalLessons: 20,
    completedLessons: 12,
    status: "Active",
    nextClass: "2024-02-05T11:00:00",
    description: "Quantum mechanics, particle physics, and wave functions",
    category: "Core",
    credits: 4,
    assignments: {
      pending: 1,
      submitted: 5,
      graded: 4
    },
    grades: {
      average: 85.2,
      lastTest: 88,
      trend: "up"
    },
    materials: 18,
    discussions: 15,
    announcements: 2,
    color: "from-purple-500 to-purple-600"
  },
  {
    id: 3,
    name: "Organic Chemistry",
    code: "CHEM301",
    teacher: {
      name: "Dr. Emily Brown",
      avatar: "/api/placeholder/40/40",
      email: "emily.brown@edu.com",
      rating: 4.9
    },
    progress: 85,
    totalLessons: 18,
    completedLessons: 15,
    status: "Active",
    nextClass: "2024-02-06T10:00:00",
    description: "Organic compounds, reactions, and synthesis mechanisms",
    category: "Core",
    credits: 3,
    assignments: {
      pending: 0,
      submitted: 12,
      graded: 11
    },
    grades: {
      average: 92.1,
      lastTest: 95,
      trend: "up"
    },
    materials: 22,
    discussions: 31,
    announcements: 1,
    color: "from-green-500 to-green-600"
  },
  {
    id: 4,
    name: "Data Structures & Algorithms",
    code: "CS302",
    teacher: {
      name: "Dr. James Wilson",
      avatar: "/api/placeholder/40/40",
      email: "james.wilson@edu.com",
      rating: 4.7
    },
    progress: 90,
    totalLessons: 22,
    completedLessons: 20,
    status: "Active",
    nextClass: "2024-02-06T14:00:00",
    description: "Advanced algorithms, data structures, and complexity analysis",
    category: "Major",
    credits: 4,
    assignments: {
      pending: 1,
      submitted: 15,
      graded: 14
    },
    grades: {
      average: 89.7,
      lastTest: 87,
      trend: "down"
    },
    materials: 25,
    discussions: 42,
    announcements: 4,
    color: "from-orange-500 to-orange-600"
  },
  {
    id: 5,
    name: "Advanced English Literature",
    code: "ENG401",
    teacher: {
      name: "Ms. Lisa Davis",
      avatar: "/api/placeholder/40/40",
      email: "lisa.davis@edu.com",
      rating: 4.5
    },
    progress: 70,
    totalLessons: 16,
    completedLessons: 11,
    status: "Active",
    nextClass: "2024-02-07T13:00:00",
    description: "Modern literature, critical analysis, and creative writing",
    category: "Elective",
    credits: 3,
    assignments: {
      pending: 2,
      submitted: 7,
      graded: 5
    },
    grades: {
      average: 87.3,
      lastTest: 90,
      trend: "up"
    },
    materials: 12,
    discussions: 28,
    announcements: 2,
    color: "from-pink-500 to-pink-600"
  },
  {
    id: 6,
    name: "World History",
    code: "HIST301",
    teacher: {
      name: "Mr. David Taylor",
      avatar: "/api/placeholder/40/40",
      email: "david.taylor@edu.com",
      rating: 4.4
    },
    progress: 65,
    totalLessons: 15,
    completedLessons: 10,
    status: "Active",
    nextClass: "2024-02-08T09:00:00",
    description: "Global history, civilizations, and cultural developments",
    category: "Elective",
    credits: 3,
    assignments: {
      pending: 1,
      submitted: 6,
      graded: 5
    },
    grades: {
      average: 84.6,
      lastTest: 82,
      trend: "down"
    },
    materials: 14,
    discussions: 19,
    announcements: 1,
    color: "from-indigo-500 to-indigo-600"
  }
];

export default function LMSSubjects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState<typeof subjects[0] | null>(null);
  const { toast } = useToast();

  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || subject.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEnterCourse = (subject: typeof subjects[0]) => {
    toast({
      title: "Entering Course",
      description: `Opening ${subject.name} course materials...`,
    });
  };

  const handleJoinLiveClass = (subject: typeof subjects[0]) => {
    toast({
      title: "Joining Live Class",
      description: `Connecting to ${subject.name} live session...`,
    });
  };

  const handleViewAssignments = (subject: typeof subjects[0]) => {
    toast({
      title: "Loading Assignments",
      description: `Fetching assignments for ${subject.name}...`,
    });
  };

  const handleMessageTeacher = (teacher: typeof subjects[0]['teacher']) => {
    toast({
      title: "Opening Chat",
      description: `Starting conversation with ${teacher.name}...`,
    });
  };

  const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
  const averageProgress = Math.round(subjects.reduce((sum, subject) => sum + subject.progress, 0) / subjects.length);
  const totalAssignments = subjects.reduce((sum, subject) => sum + subject.assignments.pending, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            My Subjects
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your academic progress and access course materials
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="px-3 py-1">
            {subjects.length} Enrolled Courses
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Credits</p>
                <p className="text-2xl font-bold text-blue-700">{totalCredits}</p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Average Progress</p>
                <p className="text-2xl font-bold text-green-700">{averageProgress}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Pending Assignments</p>
                <p className="text-2xl font-bold text-orange-700">{totalAssignments}</p>
              </div>
              <PenTool className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Active Courses</p>
                <p className="text-2xl font-bold text-purple-700">{subjects.filter(s => s.status === "Active").length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search subjects or course codes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {["All", "Core", "Major", "Elective"].map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all duration-200"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subjects Grid */}
      <div className="grid gap-6">
        {filteredSubjects.map((subject) => (
          <Card key={subject.id} className="hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className={`h-2 bg-gradient-to-r ${subject.color}`} />
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {subject.name}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {subject.code}
                    </Badge>
                    <Badge 
                      variant={subject.category === "Core" ? "default" : subject.category === "Major" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {subject.category}
                    </Badge>
                  </div>
                  <CardDescription className="max-w-2xl">
                    {subject.description}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{subject.progress}%</div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Teacher Info */}
              <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={subject.teacher.avatar} />
                    <AvatarFallback>{subject.teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{subject.teacher.name}</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">{subject.teacher.rating}</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleMessageTeacher(subject.teacher)}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message
                </Button>
              </div>

              {/* Progress Section */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    Lessons: {subject.completedLessons}/{subject.totalLessons}
                  </span>
                  <span className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-600" />
                    {subject.credits} Credits
                  </span>
                </div>
                <Progress value={subject.progress} className="h-2" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{subject.assignments.submitted}</div>
                  <div className="text-xs text-blue-600">Submitted</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{subject.grades.average}%</div>
                  <div className="text-xs text-green-600">Average Grade</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-lg font-bold text-orange-600">{subject.assignments.pending}</div>
                  <div className="text-xs text-orange-600">Pending</div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    {subject.materials} Materials
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {subject.discussions} Discussions
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Next: {new Date(subject.nextClass).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className={`h-4 w-4 ${subject.grades.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                  <span className={subject.grades.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {subject.grades.trend === 'up' ? 'Improving' : 'Declining'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      className="flex-1 hover:scale-105 transition-transform"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Enter Course
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded bg-gradient-to-r ${subject.color}`} />
                        {subject.name} - Course Overview
                      </DialogTitle>
                      <DialogDescription>
                        Detailed information and resources for {subject.code}
                      </DialogDescription>
                    </DialogHeader>
                    
                    {selectedSubject && (
                      <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="overview">Overview</TabsTrigger>
                          <TabsTrigger value="materials">Materials</TabsTrigger>
                          <TabsTrigger value="assignments">Assignments</TabsTrigger>
                          <TabsTrigger value="grades">Grades</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="overview" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg">Course Information</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Course Code:</span>
                                  <span className="font-medium">{selectedSubject.code}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Credits:</span>
                                  <span className="font-medium">{selectedSubject.credits}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Category:</span>
                                  <Badge variant="outline">{selectedSubject.category}</Badge>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Progress:</span>
                                  <span className="font-medium">{selectedSubject.progress}%</span>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg">Performance</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Average Grade:</span>
                                  <span className="font-medium text-green-600">{selectedSubject.grades.average}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Last Test:</span>
                                  <span className="font-medium">{selectedSubject.grades.lastTest}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Trend:</span>
                                  <div className="flex items-center gap-1">
                                    <TrendingUp className={`h-4 w-4 ${selectedSubject.grades.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                                    <span className={selectedSubject.grades.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                                      {selectedSubject.grades.trend === 'up' ? 'Improving' : 'Declining'}
                                    </span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">Recent Activity</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                                  <CheckCircle className="h-5 w-5 text-blue-600" />
                                  <div>
                                    <p className="font-medium">Completed Lesson 18</p>
                                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                                  <Award className="h-5 w-5 text-green-600" />
                                  <div>
                                    <p className="font-medium">Assignment submitted</p>
                                    <p className="text-sm text-muted-foreground">1 day ago</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                                  <AlertCircle className="h-5 w-5 text-orange-600" />
                                  <div>
                                    <p className="font-medium">New assignment available</p>
                                    <p className="text-sm text-muted-foreground">2 days ago</p>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="materials">
                          <Card>
                            <CardHeader>
                              <CardTitle>Course Materials</CardTitle>
                              <CardDescription>Access lectures, notes, and resources</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                {Array.from({ length: 5 }, (_, i) => (
                                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                      <FileText className="h-5 w-5 text-primary" />
                                      <div>
                                        <p className="font-medium">Lecture {i + 1}: Introduction to Topic {i + 1}</p>
                                        <p className="text-sm text-muted-foreground">PDF • 2.5 MB</p>
                                      </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                      <Download className="h-4 w-4 mr-2" />
                                      Download
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="assignments">
                          <Card>
                            <CardHeader>
                              <CardTitle>Assignments</CardTitle>
                              <CardDescription>View and submit your assignments</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                {Array.from({ length: 4 }, (_, i) => (
                                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center gap-3">
                                      <PenTool className="h-5 w-5 text-orange-600" />
                                      <div>
                                        <p className="font-medium">Assignment {i + 1}</p>
                                        <p className="text-sm text-muted-foreground">
                                          Due: {new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toLocaleDateString()}
                                        </p>
                                      </div>
                                    </div>
                                    <Badge variant={i < 2 ? "destructive" : "default"}>
                                      {i < 2 ? "Pending" : "Submitted"}
                                    </Badge>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="grades">
                          <Card>
                            <CardHeader>
                              <CardTitle>Grade Summary</CardTitle>
                              <CardDescription>Your performance in this course</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4">
                                  <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">{selectedSubject.grades.average}%</div>
                                    <div className="text-sm text-green-600">Overall Average</div>
                                  </div>
                                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">{selectedSubject.grades.lastTest}%</div>
                                    <div className="text-sm text-blue-600">Latest Test</div>
                                  </div>
                                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                                    <div className="text-2xl font-bold text-purple-600">A-</div>
                                    <div className="text-sm text-purple-600">Letter Grade</div>
                                  </div>
                                </div>
                                
                                <div className="space-y-2">
                                  <h4 className="font-medium">Grade Breakdown</h4>
                                  {[
                                    { name: "Assignments", weight: 40, grade: 88 },
                                    { name: "Tests", weight: 35, grade: 92 },
                                    { name: "Participation", weight: 15, grade: 95 },
                                    { name: "Final Project", weight: 10, grade: 85 }
                                  ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                                      <span className="text-sm">{item.name} ({item.weight}%)</span>
                                      <span className="font-medium">{item.grade}%</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    )}
                  </DialogContent>
                </Dialog>

                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleJoinLiveClass(subject)}
                >
                  <Video className="h-4 w-4 mr-2" />
                  Join Live Class
                </Button>
                
                <Button 
                  variant="outline"
                  onClick={() => handleViewAssignments(subject)}
                >
                  <PenTool className="h-4 w-4 mr-2" />
                  Assignments ({subject.assignments.pending})
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSubjects.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No subjects found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}