import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckSquare, 
  FileText, 
  Search, 
  Filter,
  BookOpen,
  UserCheck,
  TrendingUp,
  MessageSquare,
  Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for assigned classes
const assignedClasses = [
  {
    id: "CLASS-001",
    subject: "Mathematics",
    class: "10-A",
    section: "A",
    students: 32,
    schedule: [
      { day: "Monday", time: "09:00-10:00" },
      { day: "Wednesday", time: "11:00-12:00" },
      { day: "Friday", time: "02:00-03:00" }
    ],
    room: "Room 101",
    avgAttendance: 87.5,
    completedLessons: 15,
    totalLessons: 18,
    nextClass: "2024-02-15T09:00:00",
    syllabus: "Advanced Algebra and Trigonometry",
    classRepresentative: "John Doe"
  },
  {
    id: "CLASS-002",
    subject: "Physics",
    class: "11-B",
    section: "B", 
    students: 28,
    schedule: [
      { day: "Tuesday", time: "10:00-11:00" },
      { day: "Thursday", time: "09:00-10:00" },
      { day: "Saturday", time: "11:00-12:00" }
    ],
    room: "Lab 205",
    avgAttendance: 92.3,
    completedLessons: 12,
    totalLessons: 16,
    nextClass: "2024-02-15T10:00:00",
    syllabus: "Mechanics and Thermodynamics",
    classRepresentative: "Sarah Smith"
  },
  {
    id: "CLASS-003",
    subject: "Mathematics",
    class: "12-C",
    section: "C",
    students: 30,
    schedule: [
      { day: "Monday", time: "11:00-12:00" },
      { day: "Wednesday", time: "02:00-03:00" },
      { day: "Friday", time: "10:00-11:00" }
    ],
    room: "Room 203",
    avgAttendance: 85.0,
    completedLessons: 18,
    totalLessons: 18,
    nextClass: "2024-02-15T11:00:00",
    syllabus: "Calculus and Statistics",
    classRepresentative: "Michael Johnson"
  }
];

const recentActivities = [
  {
    id: "ACT-001",
    type: "attendance",
    class: "10-A",
    action: "Marked attendance",
    time: "2 hours ago",
    details: "28/32 students present"
  },
  {
    id: "ACT-002", 
    type: "assignment",
    class: "11-B",
    action: "Created assignment",
    time: "1 day ago",
    details: "Physics Chapter 5 Problems"
  },
  {
    id: "ACT-003",
    type: "grading",
    class: "12-C", 
    action: "Graded assignments",
    time: "2 days ago",
    details: "25 assignments graded"
  }
];

export default function TeacherClasses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const { toast } = useToast();

  const filteredClasses = assignedClasses.filter(classItem => {
    const matchesSearch = classItem.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classItem.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === "all" || classItem.subject === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  const handleMarkAttendance = (classId: string) => {
    toast({
      title: "Attendance Marked",
      description: "Student attendance has been recorded successfully.",
    });
  };

  const handleCreateAssignment = (classId: string) => {
    toast({
      title: "Assignment Created",
      description: "New assignment has been created for the class.",
    });
  };

  const handleSendAnnouncement = (classId: string) => {
    toast({
      title: "Announcement Sent",
      description: "Announcement has been sent to all students.",
    });
  };

  const getProgressColor = (completed: number, total: number) => {
    const percentage = (completed / total) * 100;
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Assigned Classes</h1>
          <p className="text-muted-foreground mt-2">Manage your classes and track student progress</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Assignment
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Classes</p>
                <p className="text-2xl font-bold text-blue-800">{assignedClasses.length}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Total Students</p>
                <p className="text-2xl font-bold text-green-800">
                  {assignedClasses.reduce((sum, cls) => sum + cls.students, 0)}
                </p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Avg Attendance</p>
                <p className="text-2xl font-bold text-orange-800">
                  {Math.round(assignedClasses.reduce((sum, cls) => sum + cls.avgAttendance, 0) / assignedClasses.length)}%
                </p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Completed Lessons</p>
                <p className="text-2xl font-bold text-purple-800">
                  {assignedClasses.reduce((sum, cls) => sum + cls.completedLessons, 0)}
                </p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <CheckSquare className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Classes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by class or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="Mathematics">Mathematics</SelectItem>
                <SelectItem value="Physics">Physics</SelectItem>
                <SelectItem value="Chemistry">Chemistry</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="activities">Recent Activities</TabsTrigger>
        </TabsList>

        <TabsContent value="classes" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredClasses.map((classItem) => (
              <Card key={classItem.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{classItem.subject}</CardTitle>
                      <CardDescription>Class {classItem.class} - Section {classItem.section}</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-300">
                      {classItem.students} students
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-lg font-bold text-green-800">{classItem.avgAttendance}%</p>
                      <p className="text-sm text-green-600">Avg Attendance</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-lg font-bold text-purple-800">
                        {classItem.completedLessons}/{classItem.totalLessons}
                      </p>
                      <p className="text-sm text-purple-600">Lessons</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Next: {new Date(classItem.nextClass).toLocaleDateString()} at {new Date(classItem.nextClass).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>CR: {classItem.classRepresentative}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span>{classItem.room}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleMarkAttendance(classItem.id)}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Attendance
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedClass(classItem)}
                        >
                          View Details
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleCreateAssignment(classItem.id)}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Assignment
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleSendAnnouncement(classItem.id)}
                    >
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activities" className="space-y-4">
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <Card key={activity.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                      {activity.type === "attendance" && <UserCheck className="h-4 w-4 text-blue-600" />}
                      {activity.type === "assignment" && <FileText className="h-4 w-4 text-blue-600" />}
                      {activity.type === "grading" && <CheckSquare className="h-4 w-4 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{activity.action}</h3>
                        <span className="text-sm text-muted-foreground">{activity.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">Class {activity.class} - {activity.details}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Class Details Dialog */}
      <Dialog open={!!selectedClass} onOpenChange={() => setSelectedClass(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Class Details - {selectedClass?.subject}</DialogTitle>
            <DialogDescription>Class {selectedClass?.class} - Section {selectedClass?.section}</DialogDescription>
          </DialogHeader>
          {selectedClass && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Schedule</h4>
                  <div className="space-y-2">
                    {selectedClass.schedule.map((schedule: any, index: number) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{schedule.day}</span>
                        <span>{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Class Info</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Room:</span> {selectedClass.room}</p>
                    <p><span className="font-medium">Students:</span> {selectedClass.students}</p>
                    <p><span className="font-medium">CR:</span> {selectedClass.classRepresentative}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Syllabus</h4>
                <p className="text-sm text-muted-foreground">{selectedClass.syllabus}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setSelectedClass(null)} variant="outline">Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}