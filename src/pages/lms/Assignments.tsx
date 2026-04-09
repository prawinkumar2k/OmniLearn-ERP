import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  PenTool, 
  Calendar, 
  Clock, 
  FileText, 
  Upload, 
  Download, 
  CheckCircle, 
  AlertCircle,
  XCircle,
  Star,
  Search,
  Filter,
  BookOpen,
  Award,
  Target,
  TrendingUp
} from "lucide-react";

const assignments = [
  {
    id: 1,
    title: "Calculus Problem Set #3",
    subject: "Advanced Mathematics",
    instructor: "Dr. Sarah Smith",
    dueDate: "2024-02-08",
    assignedDate: "2024-01-25",
    status: "pending",
    priority: "high",
    maxPoints: 100,
    submittedPoints: null,
    description: "Solve problems related to derivatives, limits, and applications of calculus in real-world scenarios.",
    instructions: "Complete all 15 problems showing detailed work. Submit as PDF with clear handwriting or typed solutions.",
    requirements: [
      "Show all work and steps",
      "Include graphs where applicable", 
      "Cite any external resources used",
      "Submit in PDF format"
    ],
    attachments: [
      { name: "Problem_Set_3.pdf", size: "2.3 MB", type: "pdf" },
      { name: "Formula_Sheet.pdf", size: "0.8 MB", type: "pdf" }
    ],
    estimatedTime: "4-6 hours",
    difficulty: "Advanced",
    category: "Problem Set",
    submissionCount: 0,
    maxSubmissions: 3
  },
  {
    id: 2,
    title: "Quantum Mechanics Lab Report",
    subject: "Quantum Physics",
    instructor: "Prof. Michael Johnson",
    dueDate: "2024-02-12",
    assignedDate: "2024-01-28",
    status: "in-progress",
    priority: "medium",
    maxPoints: 150,
    submittedPoints: null,
    description: "Write a comprehensive lab report on the wave-particle duality experiment conducted in class.",
    instructions: "Include methodology, data analysis, conclusions, and discussion of quantum mechanical principles observed.",
    requirements: [
      "Minimum 2000 words",
      "Include experimental data tables",
      "Reference at least 5 academic sources",
      "Follow APA formatting guidelines"
    ],
    attachments: [
      { name: "Lab_Guidelines.pdf", size: "1.5 MB", type: "pdf" },
      { name: "Data_Template.xlsx", size: "0.3 MB", type: "excel" },
      { name: "Sample_Report.pdf", size: "3.2 MB", type: "pdf" }
    ],
    estimatedTime: "8-12 hours",
    difficulty: "Advanced",
    category: "Lab Report",
    submissionCount: 1,
    maxSubmissions: 2,
    lastSubmission: "2024-02-01",
    feedback: "Good start on methodology section. Need more detailed analysis of results."
  },
  {
    id: 3,
    title: "Organic Synthesis Mechanism",
    subject: "Organic Chemistry",
    instructor: "Dr. Emily Brown",
    dueDate: "2024-02-05",
    assignedDate: "2024-01-22",
    status: "submitted",
    priority: "high",
    maxPoints: 80,
    submittedPoints: 72,
    description: "Draw detailed reaction mechanisms for the synthesis of aspirin from salicylic acid.",
    instructions: "Show all intermediate steps, electron movement, and explain the role of each reagent.",
    requirements: [
      "Draw complete mechanism",
      "Label all intermediates",
      "Explain stereochemistry",
      "Calculate theoretical yield"
    ],
    attachments: [
      { name: "Mechanism_Template.pdf", size: "1.2 MB", type: "pdf" },
      { name: "Reference_Materials.pdf", size: "4.1 MB", type: "pdf" }
    ],
    estimatedTime: "3-4 hours",
    difficulty: "Intermediate",
    category: "Mechanism",
    submissionCount: 1,
    maxSubmissions: 2,
    submissionDate: "2024-02-04",
    feedback: "Excellent mechanism drawing. Minor error in stereochemistry explanation. Grade: 72/80 (90%)",
    grade: "A-"
  },
  {
    id: 4,
    title: "Binary Search Tree Implementation",
    subject: "Data Structures & Algorithms",
    instructor: "Dr. James Wilson",
    dueDate: "2024-02-15",
    assignedDate: "2024-02-01",
    status: "pending",
    priority: "high",
    maxPoints: 120,
    submittedPoints: null,
    description: "Implement a balanced binary search tree with insertion, deletion, and search operations.",
    instructions: "Code in Python or Java. Include unit tests and performance analysis. Document time complexity.",
    requirements: [
      "Implement all CRUD operations",
      "Include balancing mechanism",
      "Write comprehensive tests",
      "Document code thoroughly",
      "Analyze time/space complexity"
    ],
    attachments: [
      { name: "BST_Starter_Code.zip", size: "5.2 MB", type: "zip" },
      { name: "Test_Cases.py", size: "1.1 MB", type: "python" },
      { name: "Requirements.pdf", size: "2.8 MB", type: "pdf" }
    ],
    estimatedTime: "10-15 hours",
    difficulty: "Advanced",
    category: "Programming",
    submissionCount: 0,
    maxSubmissions: 5
  },
  {
    id: 5,
    title: "Literary Analysis Essay",
    subject: "Advanced English Literature",
    instructor: "Ms. Lisa Davis",
    dueDate: "2024-02-10",
    assignedDate: "2024-01-20",
    status: "submitted",
    priority: "medium",
    maxPoints: 100,
    submittedPoints: 88,
    description: "Analyze the themes of isolation and redemption in Charles Dickens' 'A Christmas Carol'.",
    instructions: "1500-2000 word essay with clear thesis, supporting arguments, and textual evidence.",
    requirements: [
      "1500-2000 words",
      "Clear thesis statement",
      "Minimum 6 quotes from text",
      "MLA format and citations",
      "Works cited page"
    ],
    attachments: [
      { name: "Essay_Guidelines.pdf", size: "0.9 MB", type: "pdf" },
      { name: "Citation_Guide.pdf", size: "1.3 MB", type: "pdf" }
    ],
    estimatedTime: "6-8 hours",
    difficulty: "Intermediate",
    category: "Essay",
    submissionCount: 1,
    maxSubmissions: 1,
    submissionDate: "2024-02-09",
    feedback: "Strong analysis with good textual support. Could benefit from deeper exploration of redemption theme.",
    grade: "B+"
  },
  {
    id: 6,
    title: "World War II Impact Analysis",
    subject: "World History",
    instructor: "Mr. David Taylor",
    dueDate: "2024-02-20",
    assignedDate: "2024-02-05",
    status: "pending",
    priority: "low",
    maxPoints: 90,
    submittedPoints: null,
    description: "Research and analyze the social, economic, and political impacts of WWII on three different countries.",
    instructions: "Choose three countries from different continents. Compare pre-war and post-war conditions.",
    requirements: [
      "Minimum 2500 words",
      "Primary source documents",
      "Statistical data analysis",
      "Chicago style citations",
      "Bibliography with 10+ sources"
    ],
    attachments: [
      { name: "Research_Framework.pdf", size: "2.1 MB", type: "pdf" },
      { name: "Primary_Sources_Database.pdf", size: "1.8 MB", type: "pdf" }
    ],
    estimatedTime: "12-16 hours",
    difficulty: "Advanced",
    category: "Research Paper",
    submissionCount: 0,
    maxSubmissions: 2
  }
];

export default function LMSAssignments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedAssignment, setSelectedAssignment] = useState<typeof assignments[0] | null>(null);
  const { toast } = useToast();

  const subjects = Array.from(new Set(assignments.map(assignment => assignment.subject)));
  
  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "All" || assignment.status === selectedStatus;
    const matchesSubject = selectedSubject === "All" || assignment.subject === selectedSubject;
    return matchesSearch && matchesStatus && matchesSubject;
  });

  const handleSubmitAssignment = (assignment: typeof assignments[0]) => {
    toast({
      title: "Opening Submission Portal",
      description: `Preparing submission form for "${assignment.title}"...`,
    });
  };

  const handleDownloadAttachment = (attachment: typeof assignments[0]['attachments'][0], assignmentTitle: string) => {
    toast({
      title: "Downloading",
      description: `Downloading ${attachment.name} from ${assignmentTitle}...`,
    });
  };

  const handleViewFeedback = (assignment: typeof assignments[0]) => {
    toast({
      title: "Loading Feedback",
      description: `Opening detailed feedback for "${assignment.title}"...`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-orange-100 text-orange-800 border-orange-200";
      case "in-progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "submitted": return "bg-green-100 text-green-800 border-green-200";
      case "overdue": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <AlertCircle className="h-4 w-4" />;
      case "in-progress": return <Clock className="h-4 w-4" />;
      case "submitted": return <CheckCircle className="h-4 w-4" />;
      case "overdue": return <XCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-600";
      case "medium": return "text-orange-600";
      case "low": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Advanced": return "bg-red-100 text-red-800 border-red-200";
      case "Intermediate": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Beginner": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const pendingAssignments = assignments.filter(a => a.status === "pending").length;
  const inProgressAssignments = assignments.filter(a => a.status === "in-progress").length;
  const submittedAssignments = assignments.filter(a => a.status === "submitted").length;
  const averageGrade = assignments
    .filter(a => a.submittedPoints !== null)
    .reduce((sum, a) => sum + (a.submittedPoints! / a.maxPoints * 100), 0) / submittedAssignments || 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
            Assignments
          </h1>
          <p className="text-muted-foreground mt-2">
            Track, submit, and manage your academic assignments
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          {assignments.length} Total Assignments
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-lg transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Pending</p>
                <p className="text-2xl font-bold text-orange-700">{pendingAssignments}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">In Progress</p>
                <p className="text-2xl font-bold text-blue-700">{inProgressAssignments}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-lg transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Submitted</p>
                <p className="text-2xl font-bold text-green-700">{submittedAssignments}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Average Grade</p>
                <p className="text-2xl font-bold text-purple-700">{Math.round(averageGrade)}%</p>
              </div>
              <Award className="h-8 w-8 text-purple-600" />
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
                placeholder="Search assignments by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {["All", "pending", "in-progress", "submitted"].map((status) => (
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
              <Button
                variant={selectedSubject === "All" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSubject("All")}
              >
                All Subjects
              </Button>
              {subjects.slice(0, 2).map((subject) => (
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
          </div>
        </CardContent>
      </Card>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map((assignment) => {
          const daysUntilDue = getDaysUntilDue(assignment.dueDate);
          const isOverdue = daysUntilDue < 0;
          const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;

          return (
            <Card key={assignment.id} className="hover:shadow-lg transition-all duration-300 overflow-hidden group">
              <div className={`h-1 bg-gradient-to-r ${
                assignment.priority === 'high' ? 'from-red-500 to-red-600' :
                assignment.priority === 'medium' ? 'from-orange-500 to-orange-600' :
                'from-green-500 to-green-600'
              }`} />
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {assignment.title}
                      </CardTitle>
                      <Badge variant="outline" className={getStatusColor(assignment.status)}>
                        {getStatusIcon(assignment.status)}
                        {assignment.status.replace("-", " ").toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={getDifficultyColor(assignment.difficulty)}>
                        {assignment.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {assignment.category}
                      </Badge>
                    </div>
                    <CardDescription className="max-w-3xl">
                      {assignment.subject} • {assignment.instructor}
                    </CardDescription>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <div className="text-2xl font-bold text-primary">
                      {assignment.submittedPoints ? 
                        `${assignment.submittedPoints}/${assignment.maxPoints}` : 
                        `${assignment.maxPoints} pts`
                      }
                    </div>
                    {assignment.submittedPoints && (
                      <div className="text-sm text-muted-foreground">
                        {Math.round((assignment.submittedPoints / assignment.maxPoints) * 100)}% • {assignment.grade}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {assignment.description}
                </p>

                {/* Due Date and Priority */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className={`${isOverdue ? 'text-red-600 font-medium' : isDueSoon ? 'text-orange-600 font-medium' : ''}`}>
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{assignment.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className={`h-4 w-4 ${getPriorityColor(assignment.priority)}`} />
                      <span className={`capitalize ${getPriorityColor(assignment.priority)}`}>
                        {assignment.priority} Priority
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {isOverdue ? (
                      <span className="text-red-600 font-medium">Overdue by {Math.abs(daysUntilDue)} days</span>
                    ) : daysUntilDue === 0 ? (
                      <span className="text-orange-600 font-medium">Due Today</span>
                    ) : daysUntilDue === 1 ? (
                      <span className="text-orange-600 font-medium">Due Tomorrow</span>
                    ) : (
                      <span className="text-muted-foreground">{daysUntilDue} days remaining</span>
                    )}
                  </div>
                </div>

                {/* Submission Info */}
                <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                  <div className="flex items-center gap-4 text-sm">
                    <span>Submissions: {assignment.submissionCount}/{assignment.maxSubmissions}</span>
                    {assignment.submissionCount > 0 && (
                      <span className="text-muted-foreground">
                        Last: {assignment.lastSubmission ? new Date(assignment.lastSubmission).toLocaleDateString() : 'N/A'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{assignment.attachments.length} files</span>
                  </div>
                </div>

                {/* Feedback Section */}
                {assignment.feedback && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Instructor Feedback</span>
                    </div>
                    <p className="text-sm text-blue-700">{assignment.feedback}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        className="flex-1"
                        onClick={() => setSelectedAssignment(assignment)}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <PenTool className="h-5 w-5 text-primary" />
                          {assignment.title}
                        </DialogTitle>
                        <DialogDescription>
                          {assignment.subject} • Due {new Date(assignment.dueDate).toLocaleDateString()}
                        </DialogDescription>
                      </DialogHeader>
                      
                      {selectedAssignment && (
                        <Tabs defaultValue="details" className="w-full">
                          <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="details">Details</TabsTrigger>
                            <TabsTrigger value="submit">Submit</TabsTrigger>
                            <TabsTrigger value="attachments">Files</TabsTrigger>
                            <TabsTrigger value="feedback">Feedback</TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="details" className="space-y-4">
                            <Card>
                              <CardHeader>
                                <CardTitle className="text-lg">Assignment Details</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="space-y-3">
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Subject:</span>
                                      <span className="font-medium">{selectedAssignment.subject}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Instructor:</span>
                                      <span className="font-medium">{selectedAssignment.instructor}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Due Date:</span>
                                      <span className="font-medium">{new Date(selectedAssignment.dueDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Points:</span>
                                      <span className="font-medium">{selectedAssignment.maxPoints}</span>
                                    </div>
                                  </div>
                                  <div className="space-y-3">
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Priority:</span>
                                      <Badge variant="outline" className={`capitalize ${getPriorityColor(selectedAssignment.priority)}`}>
                                        {selectedAssignment.priority}
                                      </Badge>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Difficulty:</span>
                                      <Badge variant="outline" className={getDifficultyColor(selectedAssignment.difficulty)}>
                                        {selectedAssignment.difficulty}
                                      </Badge>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Est. Time:</span>
                                      <span className="font-medium">{selectedAssignment.estimatedTime}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Category:</span>
                                      <span className="font-medium">{selectedAssignment.category}</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="space-y-2">
                                  <h4 className="font-medium">Description</h4>
                                  <p className="text-sm text-muted-foreground">{selectedAssignment.description}</p>
                                </div>
                                
                                <div className="space-y-2">
                                  <h4 className="font-medium">Instructions</h4>
                                  <p className="text-sm text-muted-foreground">{selectedAssignment.instructions}</p>
                                </div>
                                
                                <div className="space-y-2">
                                  <h4 className="font-medium">Requirements</h4>
                                  <ul className="text-sm text-muted-foreground space-y-1">
                                    {selectedAssignment.requirements.map((req, index) => (
                                      <li key={index} className="flex items-center gap-2">
                                        <CheckCircle className="h-3 w-3 text-green-600" />
                                        {req}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>
                          
                          <TabsContent value="submit">
                            <Card>
                              <CardHeader>
                                <CardTitle>Submit Assignment</CardTitle>
                                <CardDescription>
                                  Upload your completed assignment files
                                </CardDescription>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="space-y-4">
                                  <div>
                                    <label className="text-sm font-medium">Assignment Comments (Optional)</label>
                                    <Textarea 
                                      placeholder="Add any comments or notes about your submission..."
                                      className="mt-2"
                                    />
                                  </div>
                                  
                                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-lg font-medium mb-2">Drag & drop files here</p>
                                    <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                                    <Button variant="outline">
                                      <Upload className="h-4 w-4 mr-2" />
                                      Choose Files
                                    </Button>
                                  </div>
                                  
                                  <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>Submissions: {selectedAssignment.submissionCount}/{selectedAssignment.maxSubmissions}</span>
                                    <span>Max file size: 25MB</span>
                                  </div>
                                  
                                  <Button 
                                    className="w-full" 
                                    onClick={() => handleSubmitAssignment(selectedAssignment)}
                                    disabled={selectedAssignment.submissionCount >= selectedAssignment.maxSubmissions}
                                  >
                                    <Upload className="h-4 w-4 mr-2" />
                                    Submit Assignment
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>
                          
                          <TabsContent value="attachments">
                            <Card>
                              <CardHeader>
                                <CardTitle>Assignment Files</CardTitle>
                                <CardDescription>Download resources and reference materials</CardDescription>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3">
                                  {selectedAssignment.attachments.map((attachment, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                                      <div className="flex items-center gap-3">
                                        <FileText className="h-5 w-5 text-primary" />
                                        <div>
                                          <p className="font-medium">{attachment.name}</p>
                                          <p className="text-sm text-muted-foreground">{attachment.type.toUpperCase()} • {attachment.size}</p>
                                        </div>
                                      </div>
                                      <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => handleDownloadAttachment(attachment, selectedAssignment.title)}
                                      >
                                        <Download className="h-4 w-4 mr-2" />
                                        Download
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </TabsContent>
                          
                          <TabsContent value="feedback">
                            <Card>
                              <CardHeader>
                                <CardTitle>Feedback & Grades</CardTitle>
                                <CardDescription>View instructor feedback and grading details</CardDescription>
                              </CardHeader>
                              <CardContent>
                                {selectedAssignment.submittedPoints ? (
                                  <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4">
                                      <div className="text-center p-4 bg-green-50 rounded-lg">
                                        <div className="text-2xl font-bold text-green-600">
                                          {selectedAssignment.submittedPoints}/{selectedAssignment.maxPoints}
                                        </div>
                                        <div className="text-sm text-green-600">Points Earned</div>
                                      </div>
                                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                                        <div className="text-2xl font-bold text-blue-600">
                                          {Math.round((selectedAssignment.submittedPoints / selectedAssignment.maxPoints) * 100)}%
                                        </div>
                                        <div className="text-sm text-blue-600">Percentage</div>
                                      </div>
                                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                                        <div className="text-2xl font-bold text-purple-600">{selectedAssignment.grade}</div>
                                        <div className="text-sm text-purple-600">Letter Grade</div>
                                      </div>
                                    </div>
                                    
                                    {selectedAssignment.feedback && (
                                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <h4 className="font-medium text-blue-800 mb-2">Instructor Feedback</h4>
                                        <p className="text-sm text-blue-700">{selectedAssignment.feedback}</p>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <div className="text-center py-8">
                                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                    <h3 className="text-lg font-medium mb-2">No Feedback Yet</h3>
                                    <p className="text-muted-foreground">
                                      Feedback will appear here after submission and grading
                                    </p>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          </TabsContent>
                        </Tabs>
                      )}
                    </DialogContent>
                  </Dialog>

                  {assignment.status !== "submitted" && (
                    <Button 
                      variant="outline"
                      onClick={() => handleSubmitAssignment(assignment)}
                      disabled={assignment.submissionCount >= assignment.maxSubmissions}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Submit
                    </Button>
                  )}

                  {assignment.feedback && (
                    <Button 
                      variant="outline"
                      onClick={() => handleViewFeedback(assignment)}
                    >
                      <Star className="h-4 w-4 mr-2" />
                      View Feedback
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredAssignments.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <PenTool className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No assignments found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}