import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Book, 
  Download, 
  Clock, 
  User, 
  Award, 
  TrendingUp,
  Calendar,
  FileText,
  Star
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Subjects = () => {
  const { toast } = useToast();
  const [selectedSemester, setSelectedSemester] = useState("current");

  // School subjects data for Principal view
  const subjects = [
    {
      id: 1,
      name: "Advanced Mathematics",
      code: "MATH301",
      instructor: "Dr. Sarah Johnson",
      credits: 4,
      semester: "Spring 2024",
      totalStudents: 125,
      grade: "B+",
      averageGrade: "B+",
      averageAttendance: 87,
      description: "Advanced calculus, linear algebra, and differential equations",
      schedule: "Mon, Wed, Fri - 10:00 AM",
      room: "Room 201",
      status: "active",
      budget: 15000,
      resources: ["Textbooks", "Online Platform", "Lab Equipment"],
      department: "Mathematics"
    },
    {
      id: 2,
      name: "Computer Science Fundamentals",
      code: "CS101",
      instructor: "Prof. Michael Chen",
      credits: 3,
      semester: "Spring 2024",
      totalStudents: 98,
      progress: 68,
      grade: "B+",
      averageGrade: "B+",
      attendance: 88,
      averageAttendance: 88,
      description: "Introduction to programming, algorithms, and data structures",
      schedule: "Tue, Thu - 2:00 PM",
      room: "Lab 15",
      status: "active",
      budget: 12000,
      resources: ["Computers", "Software Licenses", "Online Resources"],
      department: "Computer Science",
      assignments: 10,
      completedAssignments: 7,
      upcomingExam: "Project submission on Feb 28, 2024"
    },
    {
      id: 3,
      name: "English Literature",
      code: "ENG205",
      instructor: "Dr. Emily Parker",
      credits: 3,
      semester: "Spring 2024",
      totalStudents: 87,
      progress: 82,
      grade: "A",
      averageGrade: "A",
      attendance: 95,
      averageAttendance: 95,
      description: "Study of classical and contemporary literature",
      schedule: "Mon, Wed - 11:00 AM",
      room: "Room 105",
      status: "active",
      budget: 8500,
      resources: ["Books", "Digital Library Access", "Writing Materials"],
      department: "English",
      assignments: 6,
      completedAssignments: 5,
      upcomingExam: "Essay submission on Mar 1, 2024"
    },
    {
      id: 4,
      name: "Physics Laboratory",
      code: "PHY201L",
      instructor: "Dr. Robert Wilson",
      credits: 2,
      semester: "Spring 2024",
      totalStudents: 76,
      progress: 60,
      grade: "B",
      averageGrade: "B",
      attendance: 85,
      averageAttendance: 85,
      description: "Hands-on physics experiments and lab work",
      schedule: "Fri - 1:00 PM",
      room: "Physics Lab 1",
      status: "active",
      budget: 18000,
      resources: ["Lab Equipment", "Safety Gear", "Measurement Tools"],
      department: "Physics",
      assignments: 12,
      completedAssignments: 8,
      upcomingExam: "Lab practical on Mar 5, 2024"
    },
    {
      id: 5,
      name: "History of Science",
      code: "HIST180",
      instructor: "Prof. Linda Davis",
      credits: 3,
      semester: "Spring 2024",
      totalStudents: 102,
      progress: 90,
      grade: "A+",
      averageGrade: "A+",
      attendance: 98,
      averageAttendance: 98,
      description: "Evolution of scientific thought through history",
      schedule: "Tue, Thu - 9:00 AM",
      room: "Room 301",
      status: "active",
      budget: 6000,
      resources: ["Historical Documents", "Digital Archives", "Research Materials"],
      department: "History",
      assignments: 5,
      completedAssignments: 5,
      upcomingExam: "Final exam on Mar 15, 2024"
    }
  ];

  const getGradeColor = (grade: string) => {
    if (!grade) return 'bg-gray-100 text-gray-800 border-gray-200';
    if (grade.startsWith('A')) return 'bg-green-100 text-green-800 border-green-200';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const downloadSubjectReport = () => {
    const reportData = {
      semester: "Spring 2024",
      subjects: subjects,
      summary: {
        totalCredits: subjects.reduce((sum, subject) => sum + subject.credits, 0),
        averageGrade: "B+",
        averageAttendance: Math.round(subjects.reduce((sum, subject) => sum + (subject.averageAttendance || subject.attendance || 0), 0) / subjects.length),
        totalAssignments: subjects.reduce((sum, subject) => sum + (subject.assignments || 0), 0),
        completedAssignments: subjects.reduce((sum, subject) => sum + (subject.completedAssignments || 0), 0)
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'subjects-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Subjects report has been downloaded successfully.",
    });
  };

  const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
  const averageProgress = Math.round(subjects.reduce((sum, subject) => sum + (subject.progress || 0), 0) / subjects.length);
  const averageAttendance = Math.round(subjects.reduce((sum, subject) => sum + (subject.averageAttendance || subject.attendance || 0), 0) / subjects.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subject Management</h1>
          <p className="text-muted-foreground mt-1">Manage all school subjects, instructors, and curriculum</p>
        </div>
        <Button onClick={downloadSubjectReport} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Book className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Subjects</p>
                <p className="text-2xl font-bold">{subjects.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Credits</p>
                <p className="text-2xl font-bold">{totalCredits}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold">{averageProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Attendance</p>
                <p className="text-2xl font-bold">{averageAttendance}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subjects List */}
      <Tabs value={selectedSemester} onValueChange={setSelectedSemester}>
        <TabsList>
          <TabsTrigger value="current">Current Semester</TabsTrigger>
          <TabsTrigger value="all">All Subjects</TabsTrigger>
        </TabsList>
        
        <TabsContent value="current" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {subjects.map(subject => (
              <Card key={subject.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Book className="h-5 w-5" />
                        {subject.name}
                      </CardTitle>
                      <CardDescription>{subject.code} • {subject.credits} Credits</CardDescription>
                    </div>
                    <Badge variant="outline" className={getGradeColor(subject.grade)}>
                      {subject.grade}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{subject.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{subject.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{subject.schedule}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Students</p>
                      <p className="font-medium text-lg">{subject.totalStudents}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Avg Grade</p>
                      <p className="font-medium text-lg">{subject.averageGrade}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Average Attendance</span>
                      <span>{subject.averageAttendance}%</span>
                    </div>
                    <Progress value={subject.averageAttendance} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Department</p>
                      <p className="font-medium">{subject.department}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Budget</p>
                      <p className="font-medium">${subject.budget?.toLocaleString() || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline">Edit Subject</Button>
                    <Button size="sm" variant="outline">View Analytics</Button>
                    <Button size="sm">Manage Enrollment</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Subjects</CardTitle>
              <CardDescription>Complete list of all enrolled subjects across semesters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjects.map(subject => (
                  <div key={subject.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Book className="h-8 w-8 text-primary" />
                      <div>
                        <h4 className="font-medium">{subject.name}</h4>
                        <p className="text-sm text-muted-foreground">{subject.code} • {subject.instructor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className={getGradeColor(subject.grade)}>
                        {subject.grade}
                      </Badge>
                      <div className="text-right">
                        <p className="text-sm font-medium">{subject.credits} Credits</p>
                        <p className="text-xs text-muted-foreground">{subject.semester}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Subjects;