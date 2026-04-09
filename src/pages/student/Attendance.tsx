import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, CheckCircle, XCircle, Clock, BookOpen, TrendingUp, AlertTriangle } from "lucide-react";

const attendanceData = [
  { subject: "Mathematics", present: 18, total: 20, percentage: 90 },
  { subject: "Physics", present: 16, total: 19, percentage: 84 },
  { subject: "Chemistry", present: 17, total: 18, percentage: 94 },
  { subject: "Computer Science", present: 15, total: 17, percentage: 88 },
  { subject: "English", present: 14, total: 16, percentage: 87 },
  { subject: "History", present: 12, total: 15, percentage: 80 },
];

const recentAttendance = [
  { date: "2024-02-01", subject: "Mathematics", status: "Present", time: "09:00 AM" },
  { date: "2024-02-01", subject: "Physics", status: "Present", time: "10:15 AM" },
  { date: "2024-02-01", subject: "Chemistry", status: "Absent", time: "11:30 AM" },
  { date: "2024-01-31", subject: "Computer Science", status: "Present", time: "09:00 AM" },
  { date: "2024-01-31", subject: "English", status: "Present", time: "10:15 AM" },
  { date: "2024-01-31", subject: "History", status: "Present", time: "11:30 AM" },
];

const getAttendanceColor = (percentage: number) => {
  if (percentage >= 90) return "text-green-600";
  if (percentage >= 75) return "text-orange-600";
  return "text-red-600";
};

const getAttendanceStatus = (percentage: number) => {
  if (percentage >= 90) return { text: "Excellent", variant: "default" as const, color: "bg-green-100 text-green-800 border-green-200" };
  if (percentage >= 75) return { text: "Good", variant: "secondary" as const, color: "bg-orange-100 text-orange-800 border-orange-200" };
  return { text: "Below Requirement", variant: "destructive" as const, color: "bg-red-100 text-red-800 border-red-200" };
};

export default function StudentAttendance() {
  const overallAttendance = Math.round(
    attendanceData.reduce((acc, subject) => acc + subject.percentage, 0) / attendanceData.length
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Attendance</h1>
        <p className="text-muted-foreground">Track your attendance across all subjects</p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Attendance</p>
                <p className={`text-2xl font-bold ${getAttendanceColor(overallAttendance)}`}>
                  {overallAttendance}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Classes Attended</p>
                <p className="text-2xl font-bold text-green-600">
                  {attendanceData.reduce((acc, subject) => acc + subject.present, 0)}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold text-primary">
                  {attendanceData.reduce((acc, subject) => acc + subject.total, 0)}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Classes Missed</p>
                <p className="text-2xl font-bold text-red-600">
                  {attendanceData.reduce((acc, subject) => acc + (subject.total - subject.present), 0)}
                </p>
              </div>
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Attendance</CardTitle>
          <CardDescription>Your attendance percentage for each subject</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceData.map((subject) => {
              const status = getAttendanceStatus(subject.percentage);
              return (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <span className="font-medium">{subject.subject}</span>
                      <Badge variant="outline" className={status.color}>
                        {status.text}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {subject.present}/{subject.total} classes
                      </span>
                      <span className={`font-semibold ${getAttendanceColor(subject.percentage)}`}>
                        {subject.percentage}%
                      </span>
                    </div>
                  </div>
                  <Progress value={subject.percentage} className="h-2" />
                  {subject.percentage < 75 && (
                    <div className="flex items-center gap-2 text-sm text-red-600">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Below minimum requirement (75%)</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance</CardTitle>
          <CardDescription>Your attendance for the last few classes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAttendance.map((record, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{new Date(record.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span className="font-medium">{record.subject}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{record.time}</span>
                  </div>
                  <Badge
                    variant={record.status === "Present" ? "default" : "destructive"}
                    className={
                      record.status === "Present"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : ""
                    }
                  >
                    {record.status === "Present" ? (
                      <CheckCircle className="h-3 w-3 mr-1" />
                    ) : (
                      <XCircle className="h-3 w-3 mr-1" />
                    )}
                    {record.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}