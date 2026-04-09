import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  Clock, 
  TrendingUp, 
  MessageSquare, 
  FileText,
  Award,
  Bell,
  ChevronRight,
  BarChart3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for teacher dashboard
const teacherStats = {
  totalStudents: 156,
  activeClasses: 8,
  pendingAssignments: 12,
  avgAttendance: 87.5,
  completedLessons: 45,
  totalLessons: 52
};

const recentClasses = [
  {
    id: "CLASS-001",
    subject: "Mathematics",
    class: "10-A",
    time: "09:00 AM",
    students: 32,
    attendance: 28,
    status: "completed"
  },
  {
    id: "CLASS-002", 
    subject: "Physics",
    class: "11-B",
    time: "11:00 AM",
    students: 28,
    attendance: 25,
    status: "ongoing"
  },
  {
    id: "CLASS-003",
    subject: "Mathematics",
    class: "12-C",
    time: "02:00 PM",
    students: 30,
    attendance: null,
    status: "upcoming"
  }
];

const pendingTasks = [
  {
    id: "TASK-001",
    title: "Grade Mathematics Assignment 3",
    class: "10-A",
    dueDate: "2024-02-15",
    priority: "high",
    type: "grading"
  },
  {
    id: "TASK-002",
    title: "Prepare Physics Lab Materials",
    class: "11-B", 
    dueDate: "2024-02-16",
    priority: "medium",
    type: "preparation"
  },
  {
    id: "TASK-003",
    title: "Submit Monthly Progress Report",
    class: "All Classes",
    dueDate: "2024-02-20",
    priority: "low",
    type: "report"
  }
];

const notifications = [
  {
    id: "NOTIF-001",
    title: "Staff Meeting Tomorrow",
    message: "Monthly staff meeting scheduled for 3:00 PM in Conference Room A",
    time: "2 hours ago",
    type: "meeting"
  },
  {
    id: "NOTIF-002",
    title: "New Assignment Submitted",
    message: "Student John Doe submitted Physics Assignment 2",
    time: "4 hours ago", 
    type: "assignment"
  },
  {
    id: "NOTIF-003",
    title: "Parent Meeting Request",
    message: "Mrs. Smith requested a meeting regarding her daughter's progress",
    time: "6 hours ago",
    type: "parent"
  }
];

export default function TeacherDashboard() {
  const { toast } = useToast();

  const handleTaskComplete = (taskId: string) => {
    toast({
      title: "Task Completed",
      description: "Task has been marked as completed.",
    });
  };

  const handleViewClass = (classId: string) => {
    toast({
      title: "Opening Class",
      description: "Redirecting to class details.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800 border-green-300";
      case "ongoing": return "bg-blue-100 text-blue-800 border-blue-300";
      case "upcoming": return "bg-orange-100 text-orange-800 border-orange-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800 border-red-300";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Teaching Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back! Here's your teaching overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Schedule
          </Button>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Create Lesson
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Students</p>
                <p className="text-2xl font-bold text-blue-800">{teacherStats.totalStudents}</p>
                <p className="text-xs text-blue-600">across all classes</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Active Classes</p>
                <p className="text-2xl font-bold text-green-800">{teacherStats.activeClasses}</p>
                <p className="text-xs text-green-600">this semester</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Pending Tasks</p>
                <p className="text-2xl font-bold text-orange-800">{teacherStats.pendingAssignments}</p>
                <p className="text-xs text-orange-600">assignments to grade</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <CheckSquare className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Attendance</p>
                <p className="text-2xl font-bold text-purple-800">{teacherStats.avgAttendance}%</p>
                <p className="text-xs text-purple-600">average this month</p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="classes">Today's Classes</TabsTrigger>
          <TabsTrigger value="tasks">Pending Tasks</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Lesson Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Curriculum Progress
                </CardTitle>
                <CardDescription>Track your lesson completion across subjects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{Math.round((teacherStats.completedLessons / teacherStats.totalLessons) * 100)}%</span>
                  </div>
                  <Progress value={(teacherStats.completedLessons / teacherStats.totalLessons) * 100} />
                  <p className="text-xs text-muted-foreground">
                    {teacherStats.completedLessons} of {teacherStats.totalLessons} lessons completed
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Mathematics</span>
                    <span className="text-sm">15/18 lessons</span>
                  </div>
                  <Progress value={83} />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Physics</span>
                    <span className="text-sm">12/16 lessons</span>
                  </div>
                  <Progress value={75} />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Chemistry</span>
                    <span className="text-sm">18/18 lessons</span>
                  </div>
                  <Progress value={100} />
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Frequently used tools and actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <CheckSquare className="h-4 w-4" />
                  Mark Attendance
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <FileText className="h-4 w-4" />
                  Create Assignment
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Send Announcement
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Award className="h-4 w-4" />
                  Grade Assignments
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <BarChart3 className="h-4 w-4" />
                  View Analytics
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="classes" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentClasses.map((classItem) => (
              <Card key={classItem.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{classItem.subject}</CardTitle>
                      <CardDescription>Class {classItem.class}</CardDescription>
                    </div>
                    <Badge variant="outline" className={getStatusColor(classItem.status)}>
                      {classItem.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{classItem.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{classItem.students} students enrolled</span>
                  </div>
                  {classItem.attendance !== null && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckSquare className="h-4 w-4 text-muted-foreground" />
                      <span>{classItem.attendance}/{classItem.students} present</span>
                    </div>
                  )}
                  <Button 
                    size="sm" 
                    className="w-full mt-3"
                    onClick={() => handleViewClass(classItem.id)}
                  >
                    View Class Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <div className="space-y-4">
            {pendingTasks.map((task) => (
              <Card key={task.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{task.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Class: {task.class}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                        </div>
                        <Badge variant="outline" className={getPriorityColor(task.priority)}>
                          {task.priority} priority
                        </Badge>
                      </div>
                    </div>
                    <Button 
                      size="sm"
                      onClick={() => handleTaskComplete(task.id)}
                    >
                      Complete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <div className="space-y-4">
            {notifications.map((notification) => (
              <Card key={notification.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Bell className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{notification.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}