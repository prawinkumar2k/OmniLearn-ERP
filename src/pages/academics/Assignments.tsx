import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Download, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  Upload,
  Eye,
  Star,
  Users,
  BarChart3,
  TrendingUp
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Assignments = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("pending");

  // School-wide assignments data for Principal view
  const assignments = [
    {
      id: 1,
      title: "Mathematics Mid-term Project",
      subject: "Advanced Mathematics",
      subjectCode: "MATH301",
      instructor: "Dr. Sarah Johnson",
      description: "Comprehensive calculus and algebra project for all Grade 12 students",
      dueDate: "2024-02-28",
      submittedDate: null,
      status: "active",
      priority: "high",
      maxMarks: 50,
      totalStudents: 125,
      submitted: 89,
      graded: 45,
      averageScore: 78.5,
      attachments: ["project_guidelines.pdf"],
      estimatedTime: "4 hours",
      department: "Mathematics"
    },
    {
      id: 2,
      title: "Programming Assignment - Data Structures",
      subject: "Computer Science",
      subjectCode: "CS101",
      instructor: "Prof. Michael Chen",
      description: "Implementation of binary search trees and hash tables for CS students",
      dueDate: "2024-03-05",
      submittedDate: null,
      status: "active",
      priority: "medium",
      maxMarks: 100,
      totalStudents: 95,
      submitted: 72,
      graded: 28,
      averageScore: 82.3,
      attachments: ["requirements.pdf", "starter_code.zip"],
      estimatedTime: "8 hours",
      department: "Computer Science"
    },
    {
      id: 3,
      title: "Literature Analysis Essay",
      subject: "English Literature",
      subjectCode: "ENG205",
      instructor: "Dr. Emily Parker",
      description: "2000-word analysis of themes in Shakespeare's works",
      dueDate: "2024-02-25",
      submittedDate: "2024-02-23",
      status: "completed",
      priority: "medium",
      maxMarks: 75,
      totalStudents: 110,
      submitted: 110,
      graded: 110,
      averageScore: 76.8,
      attachments: ["essay_rubric.pdf"],
      estimatedTime: "6 hours",
      department: "English"
    },
    {
      id: 4,
      title: "Physics Lab Report - Pendulum Motion",
      subject: "Physics Laboratory",
      subjectCode: "PHY201L",
      instructor: "Dr. Robert Wilson",
      description: "Comprehensive analysis of pendulum motion experiments",
      dueDate: "2024-02-20",
      submittedDate: "2024-02-18",
      status: "completed",
      priority: "low",
      maxMarks: 30,
      totalStudents: 85,
      submitted: 85,
      graded: 85,
      averageScore: 84.2,
      attachments: ["lab_manual.pdf", "data_template.xlsx"],
      estimatedTime: "3 hours",
      department: "Physics"
    },
    {
      id: 5,
      title: "History Timeline Project",
      subject: "History of Science",
      subjectCode: "HIST180",
      instructor: "Prof. Linda Davis",
      description: "Interactive timeline of 20th century scientific discoveries",
      dueDate: "2024-03-10",
      submittedDate: null,
      status: "active",
      priority: "low",
      maxMarks: 60,
      totalStudents: 78,
      submitted: 25,
      graded: 0,
      averageScore: 0,
      attachments: ["project_guidelines.pdf"],
      estimatedTime: "5 hours",
      department: "History"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Clock className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'overdue':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const filterAssignments = (status: string) => {
    if (status === "all") return assignments;
    if (status === "pending") return assignments.filter(a => a.status === "active");
    if (status === "completed") return assignments.filter(a => a.status === "completed");
    return assignments.filter(a => a.status === status);
  };

  const downloadAssignmentReport = (assignment: any) => {
    const reportData = {
      assignment: assignment,
      submissionStats: {
        totalStudents: assignment.totalStudents,
        submitted: assignment.submitted,
        graded: assignment.graded,
        averageScore: assignment.averageScore,
        submissionRate: (assignment.submitted / assignment.totalStudents * 100).toFixed(1)
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `assignment-${assignment.id}-report.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: `Assignment report for "${assignment.title}" downloaded successfully.`,
    });
  };

  const downloadAllAssignments = () => {
    const reportData = {
      assignments: assignments,
      summary: {
        total: assignments.length,
        active: assignments.filter(a => a.status === "active").length,
        completed: assignments.filter(a => a.status === "completed").length,
        totalStudents: assignments.reduce((sum, a) => sum + a.totalStudents, 0),
        totalSubmissions: assignments.reduce((sum, a) => sum + a.submitted, 0),
        averageScore: Math.round(
          assignments
            .filter(a => a.averageScore > 0)
            .reduce((sum, a) => sum + a.averageScore, 0) /
          assignments.filter(a => a.averageScore > 0).length
        )
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'all-assignments-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Complete assignments report has been downloaded successfully.",
    });
  };

  const activeCount = assignments.filter(a => a.status === "active").length;
  const completedCount = assignments.filter(a => a.status === "completed").length;
  const totalStudents = assignments.reduce((sum, a) => sum + a.totalStudents, 0);
  const totalSubmissions = assignments.reduce((sum, a) => sum + a.submitted, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Assignment Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage school-wide assignments and submissions</p>
        </div>
        <Button onClick={downloadAllAssignments} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Assignments</p>
                <p className="text-2xl font-bold">{assignments.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{activeCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Submissions</p>
                <p className="text-2xl font-bold">{totalSubmissions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assignments List */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending">Active ({activeCount})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedCount})</TabsTrigger>
          <TabsTrigger value="all">All Assignments</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="space-y-4">
          <div className="space-y-4">
            {filterAssignments(activeTab).map(assignment => (
              <Card key={assignment.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="flex items-center gap-2">
                        {getStatusIcon(assignment.status)}
                        {assignment.title}
                      </CardTitle>
                      <CardDescription>
                        {assignment.subject} ({assignment.subjectCode}) • {assignment.instructor} • {assignment.department} Department
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className={getPriorityColor(assignment.priority)}>
                        {assignment.priority}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(assignment.status)}>
                        {assignment.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{assignment.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{assignment.totalStudents} Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-muted-foreground" />
                      <span>{assignment.submitted} Submitted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-muted-foreground" />
                      <span>Max: {assignment.maxMarks} marks</span>
                    </div>
                  </div>

                  {/* Submission Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Submission Progress</span>
                      <span>{assignment.submitted}/{assignment.totalStudents} ({Math.round(assignment.submitted / assignment.totalStudents * 100)}%)</span>
                    </div>
                    <Progress value={assignment.submitted / assignment.totalStudents * 100} className="h-2" />
                  </div>

                  {/* Grading Progress */}
                  {assignment.submitted > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Grading Progress</span>
                        <span>{assignment.graded}/{assignment.submitted} ({Math.round(assignment.graded / assignment.submitted * 100)}%)</span>
                      </div>
                      <Progress value={assignment.graded / assignment.submitted * 100} className="h-2" />
                    </div>
                  )}

                  {assignment.averageScore > 0 && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">
                          Average Score: {assignment.averageScore.toFixed(1)}/{assignment.maxMarks} ({Math.round(assignment.averageScore / assignment.maxMarks * 100)}%)
                        </span>
                      </div>
                    </div>
                  )}

                  {assignment.attachments.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Assignment Materials:</p>
                      <div className="flex flex-wrap gap-2">
                        {assignment.attachments.map((file, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => downloadAssignmentReport(assignment)}
                            className="flex items-center gap-1"
                          >
                            <FileText className="h-3 w-3" />
                            {file}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        View Submissions
                      </Button>
                      <Button size="sm" variant="outline" className="flex items-center gap-1">
                        <BarChart3 className="h-3 w-3" />
                        View Analytics
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => downloadAssignmentReport(assignment)}
                        className="flex items-center gap-1"
                      >
                        <Download className="h-3 w-3" />
                        Export Report
                      </Button>
                    </div>
                    
                    <div className="text-xs text-muted-foreground">
                      Est. time: {assignment.estimatedTime}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common assignment management tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Create New Assignment
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Assignment Analytics
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Student Performance
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Overdue Assignments
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Assignments;