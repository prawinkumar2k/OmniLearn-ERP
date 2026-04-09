import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { 
  MessageSquare, 
  Download, 
  Star, 
  User, 
  Calendar,
  ThumbsUp,
  ThumbsDown,
  Send,
  Eye,
  TrendingUp,
  BarChart3,
  Users,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Feedback = () => {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [responseText, setResponseText] = useState("");

  // School-wide feedback data for Principal view
  const teacherFeedback = [
    {
      id: 1,
      teacher: "Dr. Sarah Johnson",
      subject: "Advanced Mathematics",
      department: "Mathematics",
      averageRating: 4.6,
      totalFeedbacks: 125,
      positivePercentage: 92,
      recentFeedback: "Excellent teaching methodology and clear explanations. Students appreciate the extra practice sessions.",
      status: "excellent",
      lastUpdated: "2024-02-20"
    },
    {
      id: 2,
      teacher: "Prof. Michael Chen",
      subject: "Computer Science",
      department: "Computer Science",
      averageRating: 4.3,
      totalFeedbacks: 95,
      positivePercentage: 87,
      recentFeedback: "Very knowledgeable instructor. Lab sessions are well-organized and practical.",
      status: "good",
      lastUpdated: "2024-02-18"
    },
    {
      id: 3,
      teacher: "Dr. Emily Parker",
      subject: "English Literature",
      department: "English",
      averageRating: 4.8,
      totalFeedbacks: 110,
      positivePercentage: 95,
      recentFeedback: "Inspiring teacher who makes literature come alive. Excellent discussion facilitation.",
      status: "excellent",
      lastUpdated: "2024-02-15"
    },
    {
      id: 4,
      teacher: "Dr. Robert Wilson",
      subject: "Physics Laboratory",
      department: "Physics",
      averageRating: 3.9,
      totalFeedbacks: 85,
      positivePercentage: 76,
      recentFeedback: "Lab experiments are good but sometimes rushed. Could benefit from more time allocation.",
      status: "needs_improvement",
      lastUpdated: "2024-02-12"
    }
  ];

  const courseFeedback = [
    {
      id: 1,
      course: "Advanced Mathematics",
      code: "MATH301",
      instructor: "Dr. Sarah Johnson",
      enrolledStudents: 125,
      feedbackReceived: 89,
      averageRating: 4.4,
      courseRating: 4.2,
      instructorRating: 4.6,
      difficultyRating: 4.1,
      workloadRating: 3.8,
      recommendations: 92,
      status: "good"
    },
    {
      id: 2,
      course: "Computer Science Fundamentals",
      code: "CS101",
      instructor: "Prof. Michael Chen",
      enrolledStudents: 95,
      feedbackReceived: 78,
      averageRating: 4.2,
      courseRating: 4.0,
      instructorRating: 4.3,
      difficultyRating: 3.9,
      workloadRating: 4.1,
      recommendations: 85,
      status: "good"
    },
    {
      id: 3,
      course: "English Literature",
      code: "ENG205",
      instructor: "Dr. Emily Parker",
      enrolledStudents: 110,
      feedbackReceived: 95,
      averageRating: 4.7,
      courseRating: 4.6,
      instructorRating: 4.8,
      difficultyRating: 3.7,
      workloadRating: 3.9,
      recommendations: 98,
      status: "excellent"
    }
  ];

  const pendingResponses = [
    {
      id: 1,
      studentName: "Anonymous Student",
      course: "Physics Laboratory",
      instructor: "Dr. Robert Wilson",
      feedback: "The lab equipment is outdated and some experiments don't work properly. This affects our learning experience significantly.",
      rating: 2.5,
      date: "2024-02-18",
      category: "facilities",
      priority: "high",
      department: "Physics"
    },
    {
      id: 2,
      studentName: "John Smith",
      course: "Advanced Mathematics",
      instructor: "Dr. Sarah Johnson",
      feedback: "Could we have more practice problems for differential equations? The current homework doesn't provide enough practice.",
      rating: 4.0,
      date: "2024-02-15",
      category: "curriculum",
      priority: "medium",
      department: "Mathematics"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'good':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'needs_improvement':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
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

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />);
    }

    return stars;
  };

  const respondToFeedback = (feedbackId: number) => {
    if (!responseText.trim()) {
      toast({
        title: "Please enter a response",
        description: "Response text cannot be empty.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Response Sent",
      description: "Your response has been sent to the relevant department and student.",
    });
    setResponseText("");
  };

  const downloadFeedbackReport = () => {
    const reportData = {
      teacherFeedback: teacherFeedback,
      courseFeedback: courseFeedback,
      pendingResponses: pendingResponses,
      summary: {
        totalTeachers: teacherFeedback.length,
        totalCourses: courseFeedback.length,
        totalFeedbacks: teacherFeedback.reduce((sum, t) => sum + t.totalFeedbacks, 0),
        averageTeacherRating: (teacherFeedback.reduce((sum, t) => sum + t.averageRating, 0) / teacherFeedback.length).toFixed(1),
        averageCourseRating: (courseFeedback.reduce((sum, c) => sum + c.averageRating, 0) / courseFeedback.length).toFixed(1),
        pendingResponses: pendingResponses.length,
        overallSatisfaction: 89.5
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'school-feedback-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Comprehensive feedback report has been downloaded successfully.",
    });
  };

  const averageTeacherRating = teacherFeedback.reduce((sum, t) => sum + t.averageRating, 0) / teacherFeedback.length;
  const averageCourseRating = courseFeedback.reduce((sum, c) => sum + c.averageRating, 0) / courseFeedback.length;
  const totalFeedbacks = teacherFeedback.reduce((sum, t) => sum + t.totalFeedbacks, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Feedback Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage school-wide feedback from students and parents</p>
        </div>
        <Button onClick={downloadFeedbackReport} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Feedbacks</p>
                <p className="text-2xl font-bold">{totalFeedbacks}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Teacher Rating</p>
                <p className="text-2xl font-bold">{averageTeacherRating.toFixed(1)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Course Rating</p>
                <p className="text-2xl font-bold">{averageCourseRating.toFixed(1)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{pendingResponses.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
                <p className="text-2xl font-bold">89.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Management Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="teachers">Teacher Feedback ({teacherFeedback.length})</TabsTrigger>
          <TabsTrigger value="courses">Course Feedback ({courseFeedback.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending Responses ({pendingResponses.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Overall Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators across the school</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Student Satisfaction</span>
                      <span>89.5%</span>
                    </div>
                    <Progress value={89.5} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Teaching Quality</span>
                      <span>91.2%</span>
                    </div>
                    <Progress value={91.2} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Course Content</span>
                      <span>87.8%</span>
                    </div>
                    <Progress value={87.8} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Facilities</span>
                      <span>82.4%</span>
                    </div>
                    <Progress value={82.4} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Teachers</CardTitle>
                <CardDescription>Highest rated instructors this semester</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teacherFeedback
                    .sort((a, b) => b.averageRating - a.averageRating)
                    .slice(0, 3)
                    .map((teacher, index) => (
                    <div key={teacher.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium">{teacher.teacher}</h4>
                          <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {renderStars(teacher.averageRating)}
                        </div>
                        <span className="text-sm font-medium">{teacher.averageRating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="teachers" className="space-y-4">
          <div className="space-y-4">
            {teacherFeedback.map(teacher => (
              <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        {teacher.teacher}
                      </CardTitle>
                      <CardDescription>
                        {teacher.subject} • {teacher.department} Department
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className={getStatusColor(teacher.status)}>
                      {teacher.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Average Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {renderStars(teacher.averageRating)}
                        </div>
                        <span className="font-medium">{teacher.averageRating}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Feedback</p>
                      <p className="font-medium">{teacher.totalFeedbacks}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Positive Rate</p>
                      <p className="font-medium">{teacher.positivePercentage}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Last Updated</p>
                      <p className="font-medium">{new Date(teacher.lastUpdated).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Recent Student Feedback:</p>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-blue-800 text-sm">{teacher.recentFeedback}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline">View All Feedback</Button>
                    <Button size="sm" variant="outline">Send Message</Button>
                    <Button size="sm">Performance Review</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="courses" className="space-y-4">
          <div className="space-y-4">
            {courseFeedback.map(course => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        {course.course}
                      </CardTitle>
                      <CardDescription>
                        {course.code} • {course.instructor} • {course.enrolledStudents} students
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className={getStatusColor(course.status)}>
                      {course.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Course Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {renderStars(course.courseRating)}
                        </div>
                        <span className="font-medium">{course.courseRating}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Instructor Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {renderStars(course.instructorRating)}
                        </div>
                        <span className="font-medium">{course.instructorRating}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Response Rate</p>
                      <p className="font-medium">{Math.round(course.feedbackReceived / course.enrolledStudents * 100)}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Recommendations</p>
                      <p className="font-medium">{course.recommendations}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Difficulty Level</span>
                        <span>{course.difficultyRating}/5</span>
                      </div>
                      <Progress value={course.difficultyRating * 20} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Workload</span>
                        <span>{course.workloadRating}/5</span>
                      </div>
                      <Progress value={course.workloadRating * 20} className="h-2" />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline">Course Analytics</Button>
                    <Button size="sm" variant="outline">Curriculum Review</Button>
                    <Button size="sm">Export Report</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          <div className="space-y-4">
            {pendingResponses.map(feedback => (
              <Card key={feedback.id} className="hover:shadow-lg transition-shadow border-orange-200 bg-orange-50/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-orange-500" />
                        Feedback from {feedback.studentName}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {feedback.instructor} • {feedback.course}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(feedback.date).toLocaleDateString()}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className={getPriorityColor(feedback.priority)}>
                        {feedback.priority}
                      </Badge>
                      <Badge variant="outline">
                        {feedback.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Rating:</span>
                    <div className="flex items-center gap-1">
                      {renderStars(feedback.rating)}
                      <span className="text-sm text-muted-foreground ml-2">({feedback.rating}/5)</span>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <p className="text-gray-800">{feedback.feedback}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Administrative Response:</label>
                    <Textarea
                      placeholder="Enter your response to address this feedback..."
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm"
                      onClick={() => respondToFeedback(feedback.id)}
                      className="flex items-center gap-1"
                    >
                      <Send className="h-3 w-3" />
                      Send Response
                    </Button>
                    <Button size="sm" variant="outline">Escalate to Department</Button>
                    <Button size="sm" variant="outline">Mark as Resolved</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Feedback Management Tools</CardTitle>
          <CardDescription>Administrative tools for feedback analysis and response</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Generate Analytics
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Faculty Performance Review
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Student Survey
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Improvement Plans
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Feedback;