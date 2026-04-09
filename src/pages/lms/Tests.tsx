import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  FileText, 
  Clock, 
  Play, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Timer,
  Trophy,
  Target,
  BookOpen,
  Search,
  Filter,
  Calendar,
  BarChart3,
  TrendingUp,
  Award,
  Brain,
  Zap,
  Eye,
  Download,
  RefreshCw
} from "lucide-react";

const tests = [
  {
    id: 1,
    title: "Calculus Midterm Examination",
    subject: "Advanced Mathematics",
    instructor: "Dr. Sarah Smith",
    type: "Midterm",
    format: "Multiple Choice + Essay",
    duration: 120,
    totalQuestions: 45,
    totalPoints: 100,
    difficulty: "Advanced",
    status: "available",
    startDate: "2024-02-10T09:00:00",
    endDate: "2024-02-10T11:00:00",
    dueDate: "2024-02-10",
    attemptsAllowed: 1,
    attemptsUsed: 0,
    description: "Comprehensive test covering derivatives, integrals, and applications of calculus",
    topics: ["Derivatives", "Integrals", "Limits", "Applications", "Optimization"],
    estimatedTime: "90-120 minutes",
    passingScore: 70,
    averageScore: 78.5,
    completedBy: 156,
    totalStudents: 180,
    lastScore: null,
    bestScore: null,
    timeSpent: null,
    category: "Major Assessment"
  },
  {
    id: 2,
    title: "Quantum Mechanics Quiz #3",
    subject: "Quantum Physics", 
    instructor: "Prof. Michael Johnson",
    type: "Quiz",
    format: "Multiple Choice",
    duration: 30,
    totalQuestions: 15,
    totalPoints: 30,
    difficulty: "Intermediate",
    status: "completed",
    startDate: "2024-02-05T14:00:00",
    endDate: "2024-02-05T14:30:00",
    dueDate: "2024-02-05",
    attemptsAllowed: 2,
    attemptsUsed: 1,
    description: "Wave-particle duality and quantum state measurement principles",
    topics: ["Wave Functions", "Measurement", "Uncertainty Principle", "Superposition"],
    estimatedTime: "20-30 minutes",
    passingScore: 60,
    averageScore: 72.3,
    completedBy: 89,
    totalStudents: 95,
    lastScore: 85,
    bestScore: 85,
    timeSpent: 28,
    category: "Regular Assessment",
    feedback: "Excellent understanding of wave-particle duality concepts. Minor confusion on measurement postulates.",
    submissionDate: "2024-02-05T14:28:00"
  },
  {
    id: 3,
    title: "Organic Reactions Test",
    subject: "Organic Chemistry",
    instructor: "Dr. Emily Brown",
    type: "Test",
    format: "Mixed (MCQ + Short Answer)",
    duration: 75,
    totalQuestions: 25,
    totalPoints: 75,
    difficulty: "Advanced",
    status: "in-progress",
    startDate: "2024-02-08T10:00:00",
    endDate: "2024-02-08T11:15:00",
    dueDate: "2024-02-08",
    attemptsAllowed: 1,
    attemptsUsed: 1,
    description: "Synthesis mechanisms and reaction pathways in organic chemistry",
    topics: ["Synthesis", "Mechanisms", "Stereochemistry", "Functional Groups"],
    estimatedTime: "60-75 minutes",
    passingScore: 65,
    averageScore: 81.2,
    completedBy: 67,
    totalStudents: 85,
    lastScore: null,
    bestScore: null,
    timeSpent: 45,
    category: "Major Assessment",
    progressPercentage: 60,
    currentQuestion: 15,
    timeRemaining: 30
  },
  {
    id: 4,
    title: "Data Structures Final Exam",
    subject: "Data Structures & Algorithms",
    instructor: "Dr. James Wilson",
    type: "Final Exam",
    format: "Coding + Theory",
    duration: 180,
    totalQuestions: 8,
    totalPoints: 200,
    difficulty: "Expert",
    status: "upcoming",
    startDate: "2024-02-15T09:00:00",
    endDate: "2024-02-15T12:00:00",
    dueDate: "2024-02-15",
    attemptsAllowed: 1,
    attemptsUsed: 0,
    description: "Comprehensive final covering all data structures and algorithm analysis",
    topics: ["Trees", "Graphs", "Sorting", "Dynamic Programming", "Complexity Analysis"],
    estimatedTime: "150-180 minutes",
    passingScore: 70,
    averageScore: 76.8,
    completedBy: 0,
    totalStudents: 92,
    lastScore: null,
    bestScore: null,
    timeSpent: null,
    category: "Final Assessment",
    prerequisites: ["Complete all assignments", "Attend review session"],
    studyMaterials: ["Algorithm Handbook", "Practice Problems", "Video Lectures"]
  },
  {
    id: 5,
    title: "Literature Analysis Quiz",
    subject: "Advanced English Literature",
    instructor: "Ms. Lisa Davis",
    type: "Quiz",
    format: "Essay Questions",
    duration: 45,
    totalQuestions: 3,
    totalPoints: 50,
    difficulty: "Intermediate",
    status: "completed",
    startDate: "2024-02-03T13:00:00",
    endDate: "2024-02-03T13:45:00",
    dueDate: "2024-02-03",
    attemptsAllowed: 1,
    attemptsUsed: 1,
    description: "Character analysis and thematic interpretation in modern literature",
    topics: ["Character Development", "Themes", "Literary Devices", "Critical Analysis"],
    estimatedTime: "35-45 minutes",
    passingScore: 60,
    averageScore: 79.4,
    completedBy: 78,
    totalStudents: 82,
    lastScore: 92,
    bestScore: 92,
    timeSpent: 43,
    category: "Regular Assessment",
    feedback: "Exceptional analysis with strong textual evidence. Well-structured arguments throughout.",
    submissionDate: "2024-02-03T13:43:00"
  },
  {
    id: 6,
    title: "World History Timeline Test",
    subject: "World History",
    instructor: "Mr. David Taylor",
    type: "Test",
    format: "Multiple Choice + Timeline",
    duration: 60,
    totalQuestions: 30,
    totalPoints: 60,
    difficulty: "Intermediate",
    status: "overdue",
    startDate: "2024-02-01T11:00:00",
    endDate: "2024-02-01T12:00:00",
    dueDate: "2024-02-01",
    attemptsAllowed: 2,
    attemptsUsed: 0,
    description: "Historical events timeline and cause-effect relationships",
    topics: ["Timeline Events", "Cause & Effect", "Historical Figures", "Cultural Impact"],
    estimatedTime: "45-60 minutes",
    passingScore: 65,
    averageScore: 73.6,
    completedBy: 71,
    totalStudents: 88,
    lastScore: null,
    bestScore: null,
    timeSpent: null,
    category: "Regular Assessment",
    overdueBy: 7
  }
];

const practiceTests = [
  {
    id: 1,
    title: "Calculus Practice Quiz",
    subject: "Advanced Mathematics",
    questions: 20,
    duration: 30,
    difficulty: "Intermediate",
    category: "Practice",
    completed: 45,
    averageScore: 82
  },
  {
    id: 2,
    title: "Physics Problem Sets",
    subject: "Quantum Physics",
    questions: 25,
    duration: 45,
    difficulty: "Advanced",
    category: "Practice",
    completed: 32,
    averageScore: 76
  },
  {
    id: 3,
    title: "Chemistry Reactions Mock",
    subject: "Organic Chemistry",
    questions: 30,
    duration: 60,
    difficulty: "Advanced",
    category: "Practice",
    completed: 28,
    averageScore: 79
  }
];

export default function LMSTests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedTest, setSelectedTest] = useState<typeof tests[0] | null>(null);
  const { toast } = useToast();

  const filteredTests = tests.filter(test => {
    const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = selectedStatus === "All" || test.status === selectedStatus;
    const matchesType = selectedType === "All" || test.type === selectedType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleStartTest = (test: typeof tests[0]) => {
    if (test.status === "overdue") {
      toast({
        title: "Test Overdue",
        description: "This test is past its due date. Contact your instructor.",
        variant: "destructive",
      });
      return;
    }
    
    if (test.attemptsUsed >= test.attemptsAllowed) {
      toast({
        title: "No Attempts Remaining",
        description: "You have used all available attempts for this test.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Starting Test",
      description: `Launching "${test.title}"... Good luck!`,
    });
  };

  const handleContinueTest = (test: typeof tests[0]) => {
    toast({
      title: "Resuming Test",
      description: `Continuing "${test.title}" from where you left off...`,
    });
  };

  const handleViewResults = (test: typeof tests[0]) => {
    toast({
      title: "Loading Results",
      description: `Opening detailed results for "${test.title}"...`,
    });
  };

  const handleRetakeTest = (test: typeof tests[0]) => {
    if (test.attemptsUsed >= test.attemptsAllowed) {
      toast({
        title: "Cannot Retake",
        description: "No retake attempts remaining for this test.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Starting Retake",
      description: `Beginning retake attempt for "${test.title}"...`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-800 border-green-200";
      case "upcoming": return "bg-blue-100 text-blue-800 border-blue-200";
      case "in-progress": return "bg-orange-100 text-orange-800 border-orange-200";
      case "completed": return "bg-purple-100 text-purple-800 border-purple-200";
      case "overdue": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available": return <Play className="h-4 w-4" />;
      case "upcoming": return <Calendar className="h-4 w-4" />;
      case "in-progress": return <Timer className="h-4 w-4" />;
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "overdue": return <XCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Expert": return "bg-red-100 text-red-800 border-red-200";
      case "Advanced": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Intermediate": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Beginner": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const availableTests = tests.filter(t => t.status === "available").length;
  const completedTests = tests.filter(t => t.status === "completed").length;
  const upcomingTests = tests.filter(t => t.status === "upcoming").length;
  const averageScore = tests
    .filter(t => t.lastScore !== null)
    .reduce((sum, t) => sum + t.lastScore!, 0) / completedTests || 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">Tests & Quizzes</h1>
            <p className="text-blue-100 text-lg">
              Test your knowledge and track your academic progress
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{completedTests}/{tests.length}</div>
            <div className="text-blue-100">Tests Completed</div>
          </div>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Available Tests</p>
                <p className="text-3xl font-bold text-green-700">{availableTests}</p>
                <p className="text-xs text-green-600 mt-1">Ready to take</p>
              </div>
              <Play className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Upcoming Tests</p>
                <p className="text-3xl font-bold text-blue-700">{upcomingTests}</p>
                <p className="text-xs text-blue-600 mt-1">Scheduled soon</p>
              </div>
              <Calendar className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Completed</p>
                <p className="text-3xl font-bold text-purple-700">{completedTests}</p>
                <p className="text-xs text-purple-600 mt-1">Tests finished</p>
              </div>
              <Trophy className="h-10 w-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Average Score</p>
                <p className="text-3xl font-bold text-orange-700">{Math.round(averageScore)}%</p>
                <p className="text-xs text-orange-600 mt-1">Overall performance</p>
              </div>
              <BarChart3 className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Practice Section */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-indigo-800">
            <Brain className="h-6 w-6" />
            Quick Practice Tests
          </CardTitle>
          <CardDescription>Sharpen your skills with unlimited practice sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {practiceTests.map((practice) => (
              <div key={practice.id} className="p-4 bg-white rounded-lg border border-indigo-200 hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-indigo-800 mb-2">{practice.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{practice.subject}</p>
                <div className="flex justify-between text-xs text-gray-500 mb-3">
                  <span>{practice.questions} questions</span>
                  <span>{practice.duration} mins</span>
                </div>
                <div className="flex justify-between items-center">
                  <Badge variant="outline" className={getDifficultyColor(practice.difficulty)}>
                    {practice.difficulty}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Zap className="h-3 w-3 mr-1" />
                    Practice
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests by title, subject, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {["All", "available", "upcoming", "in-progress", "completed", "overdue"].map((status) => (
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
            <div className="flex gap-2">
              {["All", "Quiz", "Test", "Midterm", "Final Exam"].map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className="hidden md:inline-flex"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tests Grid */}
      <div className="grid gap-6">
        {filteredTests.map((test) => (
          <Card key={test.id} className="hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className={`h-2 bg-gradient-to-r ${
              test.status === 'available' ? 'from-green-500 to-green-600' :
              test.status === 'upcoming' ? 'from-blue-500 to-blue-600' :
              test.status === 'in-progress' ? 'from-orange-500 to-orange-600' :
              test.status === 'completed' ? 'from-purple-500 to-purple-600' :
              'from-red-500 to-red-600'
            }`} />
            
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {test.title}
                    </CardTitle>
                    <Badge variant="outline" className={getStatusColor(test.status)}>
                      {getStatusIcon(test.status)}
                      {test.status.replace("-", " ").toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={getDifficultyColor(test.difficulty)}>
                      <Brain className="h-3 w-3 mr-1" />
                      {test.difficulty}
                    </Badge>
                    <Badge variant="secondary">
                      {test.type}
                    </Badge>
                  </div>
                  <CardDescription className="max-w-3xl">
                    {test.subject} • {test.instructor} • {test.format}
                  </CardDescription>
                </div>
                
                <div className="text-right space-y-1">
                  <div className="text-2xl font-bold text-primary">
                    {test.lastScore ? `${test.lastScore}%` : `${test.totalPoints} pts`}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {test.totalQuestions} questions • {test.duration} min
                  </div>
                  {test.lastScore && (
                    <div className="text-xs text-green-600 font-medium">
                      Grade: {test.lastScore >= 90 ? 'A' : test.lastScore >= 80 ? 'B' : test.lastScore >= 70 ? 'C' : test.lastScore >= 60 ? 'D' : 'F'}
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {test.description}
              </p>

              {/* Test Progress for In-Progress */}
              {test.status === "in-progress" && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-orange-800">Test in Progress</span>
                    <span className="text-orange-600">{test.timeRemaining} min remaining</span>
                  </div>
                  <Progress value={test.progressPercentage} className="h-2 mb-2" />
                  <div className="flex justify-between text-xs text-orange-600">
                    <span>Question {test.currentQuestion}/{test.totalQuestions}</span>
                    <span>Time spent: {test.timeSpent} min</span>
                  </div>
                </div>
              )}

              {/* Test Results for Completed */}
              {test.status === "completed" && test.feedback && (
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="h-4 w-4 text-purple-600" />
                    <span className="font-medium text-purple-800">Test Results</span>
                  </div>
                  <p className="text-sm text-purple-700">{test.feedback}</p>
                  <div className="flex justify-between text-xs text-purple-600 mt-2">
                    <span>Completed: {new Date(test.submissionDate!).toLocaleDateString()}</span>
                    <span>Time taken: {test.timeSpent} min</span>
                  </div>
                </div>
              )}

              {/* Overdue Warning */}
              {test.status === "overdue" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="h-4 w-4 text-red-600" />
                    <span className="font-medium text-red-800">Test Overdue</span>
                  </div>
                  <p className="text-sm text-red-700">
                    This test was due {test.overdueBy} days ago. Contact your instructor for possible extensions.
                  </p>
                </div>
              )}

              {/* Test Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-accent/50 rounded-lg">
                  <div className="text-lg font-bold text-primary">{test.averageScore}%</div>
                  <div className="text-xs text-muted-foreground">Class Average</div>
                </div>
                <div className="text-center p-3 bg-accent/50 rounded-lg">
                  <div className="text-lg font-bold text-primary">{test.completedBy}/{test.totalStudents}</div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
                <div className="text-center p-3 bg-accent/50 rounded-lg">
                  <div className="text-lg font-bold text-primary">{test.attemptsUsed}/{test.attemptsAllowed}</div>
                  <div className="text-xs text-muted-foreground">Attempts</div>
                </div>
              </div>

              {/* Topics */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Topics Covered</h4>
                <div className="flex flex-wrap gap-2">
                  {test.topics.map((topic) => (
                    <Badge key={topic} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline"
                      onClick={() => setSelectedTest(test)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        {test.title}
                      </DialogTitle>
                      <DialogDescription>
                        {test.subject} • {test.type} • Due {new Date(test.dueDate).toLocaleDateString()}
                      </DialogDescription>
                    </DialogHeader>
                    
                    {selectedTest && (
                      <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="overview">Overview</TabsTrigger>
                          <TabsTrigger value="instructions">Instructions</TabsTrigger>
                          <TabsTrigger value="results">Results</TabsTrigger>
                          <TabsTrigger value="analytics">Analytics</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="overview" className="space-y-4">
                          <div className="grid grid-cols-2 gap-6">
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg">Test Information</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Subject:</span>
                                  <span className="font-medium">{selectedTest.subject}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Instructor:</span>
                                  <span className="font-medium">{selectedTest.instructor}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Type:</span>
                                  <Badge variant="outline">{selectedTest.type}</Badge>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Format:</span>
                                  <span className="font-medium">{selectedTest.format}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Duration:</span>
                                  <span className="font-medium">{selectedTest.duration} minutes</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Questions:</span>
                                  <span className="font-medium">{selectedTest.totalQuestions}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Total Points:</span>
                                  <span className="font-medium">{selectedTest.totalPoints}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Passing Score:</span>
                                  <span className="font-medium">{selectedTest.passingScore}%</span>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg">Performance Stats</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Your Score:</span>
                                  <span className="font-medium text-green-600">
                                    {selectedTest.lastScore ? `${selectedTest.lastScore}%` : 'Not taken'}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Class Average:</span>
                                  <span className="font-medium">{selectedTest.averageScore}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Completion Rate:</span>
                                  <span className="font-medium">
                                    {Math.round((selectedTest.completedBy / selectedTest.totalStudents) * 100)}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Attempts Used:</span>
                                  <span className="font-medium">{selectedTest.attemptsUsed}/{selectedTest.attemptsAllowed}</span>
                                </div>
                                {selectedTest.timeSpent && (
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Time Spent:</span>
                                    <span className="font-medium">{selectedTest.timeSpent} minutes</span>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          </div>
                          
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">Topics & Difficulty</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div>
                                <h4 className="font-medium mb-2">Difficulty Level</h4>
                                <Badge variant="outline" className={getDifficultyColor(selectedTest.difficulty)}>
                                  {selectedTest.difficulty}
                                </Badge>
                              </div>
                              <div>
                                <h4 className="font-medium mb-2">Topics Covered</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedTest.topics.map((topic) => (
                                    <Badge key={topic} variant="secondary">
                                      {topic}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="font-medium mb-2">Estimated Time</h4>
                                <p className="text-sm text-muted-foreground">{selectedTest.estimatedTime}</p>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="instructions">
                          <Card>
                            <CardHeader>
                              <CardTitle>Test Instructions</CardTitle>
                              <CardDescription>Important guidelines for taking this test</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <h4 className="font-medium">General Instructions</h4>
                                <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-6">
                                  <li>Read all questions carefully before answering</li>
                                  <li>You have {selectedTest.duration} minutes to complete the test</li>
                                  <li>You can navigate between questions using the navigation panel</li>
                                  <li>Make sure to save your answers regularly</li>
                                  <li>Submit the test before the time expires</li>
                                </ul>
                              </div>
                              
                              <div className="space-y-3">
                                <h4 className="font-medium">Test Format</h4>
                                <p className="text-sm text-muted-foreground">{selectedTest.format}</p>
                              </div>
                              
                              <div className="space-y-3">
                                <h4 className="font-medium">Grading</h4>
                                <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-6">
                                  <li>Total Points: {selectedTest.totalPoints}</li>
                                  <li>Passing Score: {selectedTest.passingScore}%</li>
                                  <li>Class Average: {selectedTest.averageScore}%</li>
                                </ul>
                              </div>
                              
                              {selectedTest.prerequisites && (
                                <div className="space-y-3">
                                  <h4 className="font-medium">Prerequisites</h4>
                                  <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-6">
                                    {selectedTest.prerequisites.map((prereq, index) => (
                                      <li key={index}>{prereq}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="results">
                          <Card>
                            <CardHeader>
                              <CardTitle>Test Results & Feedback</CardTitle>
                              <CardDescription>Your performance analysis and instructor feedback</CardDescription>
                            </CardHeader>
                            <CardContent>
                              {selectedTest.lastScore ? (
                                <div className="space-y-6">
                                  <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center p-6 bg-green-50 rounded-lg">
                                      <div className="text-3xl font-bold text-green-600">{selectedTest.lastScore}%</div>
                                      <div className="text-sm text-green-600">Your Score</div>
                                    </div>
                                    <div className="text-center p-6 bg-blue-50 rounded-lg">
                                      <div className="text-3xl font-bold text-blue-600">{selectedTest.averageScore}%</div>
                                      <div className="text-sm text-blue-600">Class Average</div>
                                    </div>
                                    <div className="text-center p-6 bg-purple-50 rounded-lg">
                                      <div className="text-3xl font-bold text-purple-600">
                                        {selectedTest.lastScore >= 90 ? 'A' : 
                                         selectedTest.lastScore >= 80 ? 'B' : 
                                         selectedTest.lastScore >= 70 ? 'C' : 
                                         selectedTest.lastScore >= 60 ? 'D' : 'F'}
                                      </div>
                                      <div className="text-sm text-purple-600">Letter Grade</div>
                                    </div>
                                  </div>
                                  
                                  {selectedTest.feedback && (
                                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                      <h4 className="font-medium text-blue-800 mb-2">Instructor Feedback</h4>
                                      <p className="text-sm text-blue-700">{selectedTest.feedback}</p>
                                    </div>
                                  )}
                                  
                                  <div className="space-y-3">
                                    <h4 className="font-medium">Performance Breakdown</h4>
                                    <div className="space-y-2">
                                      {selectedTest.topics.map((topic, index) => (
                                        <div key={topic} className="flex justify-between items-center p-2 bg-accent/30 rounded">
                                          <span className="text-sm">{topic}</span>
                                          <span className="font-medium">{85 + Math.floor(Math.random() * 15)}%</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center py-8">
                                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                  <h3 className="text-lg font-medium mb-2">No Results Available</h3>
                                  <p className="text-muted-foreground">
                                    Results will appear here after you complete the test
                                  </p>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="analytics">
                          <Card>
                            <CardHeader>
                              <CardTitle>Test Analytics</CardTitle>
                              <CardDescription>Detailed analysis and insights</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                  <h4 className="font-medium">Class Performance</h4>
                                  <div className="space-y-3">
                                    <div className="flex justify-between">
                                      <span className="text-sm">Highest Score:</span>
                                      <span className="font-medium">98%</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm">Lowest Score:</span>
                                      <span className="font-medium">45%</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm">Average Time:</span>
                                      <span className="font-medium">68 minutes</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm">Pass Rate:</span>
                                      <span className="font-medium">87%</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="space-y-4">
                                  <h4 className="font-medium">Question Analysis</h4>
                                  <div className="space-y-3">
                                    <div className="flex justify-between">
                                      <span className="text-sm">Easiest Question:</span>
                                      <span className="font-medium">Q{Math.floor(Math.random() * selectedTest.totalQuestions) + 1} (94% correct)</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm">Hardest Question:</span>
                                      <span className="font-medium">Q{Math.floor(Math.random() * selectedTest.totalQuestions) + 1} (32% correct)</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm">Most Skipped:</span>
                                      <span className="font-medium">Q{Math.floor(Math.random() * selectedTest.totalQuestions) + 1} (15% skipped)</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    )}
                  </DialogContent>
                </Dialog>

                {test.status === "available" && (
                  <Button 
                    onClick={() => handleStartTest(test)}
                    className="flex-1 hover:scale-105 transition-transform"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Test
                  </Button>
                )}

                {test.status === "in-progress" && (
                  <Button 
                    onClick={() => handleContinueTest(test)}
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Continue Test
                  </Button>
                )}

                {test.status === "completed" && (
                  <>
                    <Button 
                      variant="outline"
                      onClick={() => handleViewResults(test)}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Results
                    </Button>
                    {test.attemptsUsed < test.attemptsAllowed && (
                      <Button 
                        variant="outline"
                        onClick={() => handleRetakeTest(test)}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Retake
                      </Button>
                    )}
                  </>
                )}

                {test.status === "upcoming" && (
                  <Button variant="outline" disabled>
                    <Calendar className="h-4 w-4 mr-2" />
                    Starts {new Date(test.startDate).toLocaleDateString()}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTests.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No tests found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}