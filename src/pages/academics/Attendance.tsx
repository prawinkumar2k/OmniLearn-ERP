import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Download, 
  Calendar,
  TrendingUp,
  AlertTriangle,
  User,
  Users,
  BarChart3,
  FileText
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Attendance = () => {
  const { toast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState("current");

  // School-wide attendance data for Principal view
  const attendanceData = {
    summary: {
      overallPercentage: 89.2,
      totalStudents: 1250,
      presentToday: 1115,
      absentToday: 135,
      minimumRequired: 75,
      criticalCases: 45
    },
    gradeWise: [
      {
        grade: "Grade 12",
        totalStudents: 250,
        present: 228,
        absent: 22,
        percentage: 91.2,
        status: "excellent"
      },
      {
        grade: "Grade 11",
        totalStudents: 275,
        present: 245,
        absent: 30,
        percentage: 89.1,
        status: "good"
      },
      {
        grade: "Grade 10",
        totalStudents: 300,
        present: 267,
        absent: 33,
        percentage: 89.0,
        status: "good"
      },
      {
        grade: "Grade 9",
        totalStudents: 280,
        present: 250,
        absent: 30,
        percentage: 89.3,
        status: "good"
      },
      {
        grade: "Grade 8",
        totalStudents: 145,
        present: 125,
        absent: 20,
        percentage: 86.2,
        status: "warning"
      }
    ],
    subjectWise: [
      {
        id: 1,
        subject: "Advanced Mathematics",
        instructor: "Dr. Sarah Johnson",
        totalClasses: 24,
        averageAttendance: 91.7,
        status: "excellent",
        grade: "Grade 12",
        enrolledStudents: 125
      },
      {
        id: 2,
        subject: "Computer Science",
        instructor: "Prof. Michael Chen",
        totalClasses: 20,
        averageAttendance: 88.5,
        status: "good",
        grade: "Grade 11",
        enrolledStudents: 95
      },
      {
        id: 3,
        subject: "English Literature",
        instructor: "Dr. Emily Parker",
        totalClasses: 18,
        averageAttendance: 92.3,
        status: "excellent",
        grade: "Grade 11",
        enrolledStudents: 110
      },
      {
        id: 4,
        subject: "Physics Laboratory",
        instructor: "Dr. Robert Wilson",
        totalClasses: 12,
        averageAttendance: 73.8,
        status: "critical",
        grade: "Grade 12",
        enrolledStudents: 85
      },
      {
        id: 5,
        subject: "History",
        instructor: "Prof. Linda Davis",
        totalClasses: 16,
        averageAttendance: 86.5,
        status: "good",
        grade: "Grade 10",
        enrolledStudents: 78
      }
    ],
    criticalStudents: [
      {
        id: 1,
        name: "John Smith",
        grade: "Grade 12",
        studentId: "ST12001",
        overallAttendance: 68.2,
        absentDays: 15,
        status: "critical",
        lastPresent: "2024-02-20"
      },
      {
        id: 2,
        name: "Emily Johnson",
        grade: "Grade 11",
        studentId: "ST11045",
        overallAttendance: 72.1,
        absentDays: 12,
        status: "warning",
        lastPresent: "2024-02-22"
      },
      {
        id: 3,
        name: "Michael Davis",
        grade: "Grade 10",
        studentId: "ST10089",
        overallAttendance: 69.8,
        absentDays: 18,
        status: "critical",
        lastPresent: "2024-02-19"
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'good':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAttendanceIcon = (status: string) => {
    return status === 'present' ? 
      <CheckCircle className="h-4 w-4 text-green-500" /> :
      <XCircle className="h-4 w-4 text-red-500" />;
  };

  const getAttendanceStatus = (percentage: number) => {
    if (percentage >= 90) return 'excellent';
    if (percentage >= 80) return 'good';
    if (percentage >= 75) return 'warning';
    return 'critical';
  };

  const downloadAttendanceReport = () => {
    const reportData = {
      period: selectedPeriod,
      summary: attendanceData.summary,
      gradeWise: attendanceData.gradeWise,
      subjectWise: attendanceData.subjectWise,
      criticalStudents: attendanceData.criticalStudents,
      generatedAt: new Date().toISOString(),
      schoolDetails: {
        name: "Springfield High School",
        reportType: "Principal's Attendance Report",
        academicYear: "2023-2024"
      }
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'school-attendance-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "School attendance report has been downloaded successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">School Attendance Management</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage school-wide attendance patterns and student performance</p>
        </div>
        <Button onClick={downloadAttendanceReport} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{attendanceData.summary.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Overall Rate</p>
                <p className="text-2xl font-bold">{attendanceData.summary.overallPercentage}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Present Today</p>
                <p className="text-2xl font-bold">{attendanceData.summary.presentToday}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <XCircle className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Absent Today</p>
                <p className="text-2xl font-bold">{attendanceData.summary.absentToday}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Critical Cases</p>
                <p className="text-2xl font-bold">{attendanceData.summary.criticalCases}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            School Attendance Overview
          </CardTitle>
          <CardDescription>Current attendance status across the entire school</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Overall School Attendance</span>
              <span>{attendanceData.summary.overallPercentage}% ({attendanceData.summary.presentToday}/{attendanceData.summary.totalStudents})</span>
            </div>
            <Progress value={attendanceData.summary.overallPercentage} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Minimum Required: {attendanceData.summary.minimumRequired}%</span>
              <span className={attendanceData.summary.overallPercentage >= attendanceData.summary.minimumRequired ? 'text-green-600' : 'text-red-600'}>
                {attendanceData.summary.overallPercentage >= attendanceData.summary.minimumRequired ? 'Meeting Standards' : 'Below Standards'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analytics */}
      <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
        <TabsList>
          <TabsTrigger value="current">Grade-wise Analysis</TabsTrigger>
          <TabsTrigger value="subjects">Subject-wise Analysis</TabsTrigger>
          <TabsTrigger value="critical">Critical Cases</TabsTrigger>
        </TabsList>
        
        <TabsContent value="current" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Grade-wise Attendance</CardTitle>
              <CardDescription>Attendance breakdown by grade levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceData.gradeWise.map((grade, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{grade.grade}</h4>
                        <p className="text-sm text-muted-foreground">{grade.totalStudents} total students</p>
                      </div>
                      <Badge variant="outline" className={getStatusColor(getAttendanceStatus(grade.percentage))}>
                        {grade.percentage}%
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Present</p>
                        <p className="font-medium text-green-600">{grade.present}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Absent</p>
                        <p className="font-medium text-red-600">{grade.absent}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Rate</p>
                        <p className="font-medium">{grade.percentage}%</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Attendance Progress</span>
                        <span>{grade.present}/{grade.totalStudents} students</span>
                      </div>
                      <Progress value={grade.percentage} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm" variant="outline">Send Alerts</Button>
                      <Button size="sm">Generate Report</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="subjects">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Attendance</CardTitle>
              <CardDescription>Attendance patterns across different subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceData.subjectWise.map(subject => (
                  <div key={subject.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{subject.subject}</h4>
                        <p className="text-sm text-muted-foreground">{subject.instructor} • {subject.grade} • {subject.enrolledStudents} students</p>
                      </div>
                      <Badge variant="outline" className={getStatusColor(getAttendanceStatus(subject.averageAttendance))}>
                        {subject.averageAttendance}%
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Classes</p>
                        <p className="font-medium">{subject.totalClasses}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Enrolled Students</p>
                        <p className="font-medium">{subject.enrolledStudents}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Avg Attendance</p>
                        <p className="font-medium">{subject.averageAttendance}%</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subject Performance</span>
                        <span>{subject.averageAttendance}% average</span>
                      </div>
                      <Progress value={subject.averageAttendance} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className={subject.averageAttendance >= 75 ? 'text-green-600' : 'text-red-600'}>
                        {subject.averageAttendance >= 75 ? '✓ Above minimum' : '⚠ Below minimum requirement'}
                      </span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Contact Instructor</Button>
                        <Button size="sm" variant="outline">View Analytics</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="critical">
          <Card>
            <CardHeader>
              <CardTitle>Critical Attendance Cases</CardTitle>
              <CardDescription>Students requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attendanceData.criticalStudents.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg bg-red-50 border-red-200">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.studentId} • {student.grade}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className={getStatusColor(student.status)}>
                        {student.overallAttendance}%
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {student.absentDays} days absent
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Last present: {new Date(student.lastPresent).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Contact Parents</Button>
                      <Button size="sm">Send Alert</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Actions</CardTitle>
          <CardDescription>Common attendance management tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Generate Monthly Report
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Send Parent Alerts
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export for Board Review
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Student Counseling List
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendance;