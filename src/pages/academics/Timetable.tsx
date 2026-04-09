import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Download, 
  Clock, 
  MapPin, 
  User, 
  ChevronLeft,
  ChevronRight,
  Filter,
  Users,
  Building,
  BookOpen,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Timetable = () => {
  const { toast } = useToast();
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // School-wide timetable data for Principal view
  const timetableData = {
    Monday: [
      {
        id: 1,
        subject: "Advanced Mathematics",
        code: "MATH301",
        instructor: "Dr. Sarah Johnson",
        time: "09:00 - 10:30",
        room: "Room 201",
        type: "Lecture",
        duration: 90,
        students: 125,
        capacity: 150,
        grade: "Grade 12"
      },
      {
        id: 2,
        subject: "English Literature",
        code: "ENG205",
        instructor: "Dr. Emily Parker",
        time: "11:00 - 12:30",
        room: "Room 105",
        type: "Seminar",
        duration: 90,
        students: 110,
        capacity: 120,
        grade: "Grade 11"
      },
      {
        id: 3,
        subject: "Computer Science Lab",
        code: "CS101L",
        instructor: "Prof. Michael Chen",
        time: "14:00 - 15:30",
        room: "Lab 15",
        type: "Lab",
        duration: 90,
        students: 95,
        capacity: 100,
        grade: "Grade 10"
      }
    ],
    Tuesday: [
      {
        id: 4,
        subject: "History of Science",
        code: "HIST180",
        instructor: "Prof. Linda Davis",
        time: "09:00 - 10:30",
        room: "Room 301",
        type: "Lecture",
        duration: 90,
        students: 78,
        capacity: 90,
        grade: "Grade 12"
      },
      {
        id: 5,
        subject: "Physics Laboratory",
        code: "PHY201L",
        instructor: "Dr. Robert Wilson",
        time: "13:00 - 16:00",
        room: "Physics Lab 1",
        type: "Lab",
        duration: 180,
        students: 85,
        capacity: 90,
        grade: "Grade 11"
      }
    ],
    Wednesday: [
      {
        id: 6,
        subject: "Chemistry",
        code: "CHEM201",
        instructor: "Dr. Maria Garcia",
        time: "09:00 - 10:30",
        room: "Chemistry Lab",
        type: "Lab",
        duration: 90,
        students: 102,
        capacity: 120,
        grade: "Grade 12"
      },
      {
        id: 7,
        subject: "Biology",
        code: "BIO301",
        instructor: "Dr. James Smith",
        time: "11:00 - 12:30",
        room: "Biology Lab",
        type: "Practical",
        duration: 90,
        students: 88,
        capacity: 100,
        grade: "Grade 11"
      }
    ],
    Thursday: [
      {
        id: 8,
        subject: "Faculty Meeting",
        code: "ADMIN",
        instructor: "Principal",
        time: "14:00 - 15:30",
        room: "Conference Room",
        type: "Meeting",
        duration: 90,
        students: 45,
        capacity: 50,
        grade: "Faculty"
      }
    ],
    Friday: [
      {
        id: 9,
        subject: "School Assembly",
        code: "ASSEMBLY",
        instructor: "Principal",
        time: "09:00 - 10:00",
        room: "Main Auditorium",
        type: "Assembly",
        duration: 60,
        students: 1250,
        capacity: 1500,
        grade: "All Grades"
      },
      {
        id: 10,
        subject: "Sports Activities",
        code: "SPORTS",
        instructor: "PE Department",
        time: "15:00 - 17:00",
        room: "Sports Complex",
        type: "Activity",
        duration: 120,
        students: 800,
        capacity: 1000,
        grade: "All Grades"
      }
    ],
    Saturday: [
      {
        id: 11,
        subject: "Parent-Teacher Conference",
        code: "PTC",
        instructor: "All Faculty",
        time: "09:00 - 17:00",
        room: "All Classrooms",
        type: "Conference",
        duration: 480,
        students: 300,
        capacity: 500,
        grade: "All Grades"
      }
    ],
    Sunday: []
  };

  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'lecture':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'lab':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'practical':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'seminar':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'meeting':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'assembly':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'activity':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'conference':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getWeekDates = (date: Date) => {
    const week = [];
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay() + 1); // Start from Monday

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentWeek(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setDate(prev.getDate() - 7);
      } else {
        newDate.setDate(prev.getDate() + 7);
      }
      return newDate;
    });
  };

  const downloadTimetable = () => {
    const weekDates = getWeekDates(currentWeek);
    const timetableReport = {
      week: `${weekDates[0].toDateString()} - ${weekDates[6].toDateString()}`,
      schedule: timetableData,
      summary: {
        totalClasses: Object.values(timetableData).flat().length,
        totalStudents: Object.values(timetableData).flat().reduce((sum, c) => sum + c.students, 0),
        subjects: [...new Set(Object.values(timetableData).flat().map(c => c.subject))],
        instructors: [...new Set(Object.values(timetableData).flat().map(c => c.instructor))],
        rooms: [...new Set(Object.values(timetableData).flat().map(c => c.room))],
        utilization: Math.round(
          Object.values(timetableData).flat().reduce((sum, c) => sum + (c.students / c.capacity), 0) /
          Object.values(timetableData).flat().length * 100
        )
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(timetableReport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'school-timetable-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Timetable Downloaded",
      description: "School timetable report has been downloaded successfully.",
    });
  };

  const weekDates = getWeekDates(currentWeek);
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const totalClasses = Object.values(timetableData).flat().length;
  const totalStudents = Object.values(timetableData).flat().reduce((sum, c) => sum + c.students, 0);
  const uniqueSubjects = [...new Set(Object.values(timetableData).flat().map(c => c.subject))].length;
  const roomUtilization = Math.round(
    Object.values(timetableData).flat().reduce((sum, c) => sum + (c.students / c.capacity), 0) /
    Object.values(timetableData).flat().length * 100
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">School Timetable Management</h1>
          <p className="text-muted-foreground mt-1">Manage and monitor school-wide class schedules and room utilization</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter by Grade
          </Button>
          <Button onClick={downloadTimetable} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold">{totalClasses}</p>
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
              <BookOpen className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Subjects</p>
                <p className="text-2xl font-bold">{uniqueSubjects}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Building className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Room Utilization</p>
                <p className="text-2xl font-bold">{roomUtilization}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Week Navigation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                School Schedule Overview
              </CardTitle>
              <CardDescription>
                {weekDates[0].toDateString()} - {weekDates[6].toDateString()}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateWeek('prev')}>
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentWeek(new Date())}>
                This Week
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateWeek('next')}>
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop Timetable Grid */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-8 gap-2">
              {/* Time column header */}
              <div className="font-medium text-center p-2">Time</div>
              
              {/* Day headers */}
              {daysOfWeek.map((day, index) => (
                <div key={day} className="font-medium text-center p-2">
                  <div>{day}</div>
                  <div className="text-xs text-muted-foreground">
                    {weekDates[index].getDate()}/{weekDates[index].getMonth() + 1}
                  </div>
                </div>
              ))}

              {/* Time slots and classes */}
              {timeSlots.map(time => (
                <>
                  <div key={time} className="font-medium text-center p-2 bg-muted/50 rounded">
                    {time}
                  </div>
                  {daysOfWeek.map(day => {
                    const dayClasses = timetableData[day as keyof typeof timetableData] || [];
                    const classAtTime = dayClasses.find(cls => cls.time.startsWith(time));
                    
                    return (
                      <div key={`${day}-${time}`} className="p-1 min-h-[80px]">
                        {classAtTime && (
                          <div className="p-2 rounded-lg border bg-card shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className="font-medium text-sm">{classAtTime.subject}</div>
                            <div className="text-xs text-muted-foreground">{classAtTime.code}</div>
                            <div className="flex items-center gap-1 mt-1">
                              <MapPin className="h-3 w-3" />
                              <span className="text-xs">{classAtTime.room}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              <span className="text-xs">{classAtTime.students}/{classAtTime.capacity}</span>
                            </div>
                            <Badge variant="outline" className={`${getTypeColor(classAtTime.type)} text-xs mt-1`}>
                              {classAtTime.type}
                            </Badge>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>

          {/* Mobile Timetable List */}
          <div className="lg:hidden space-y-4">
            {daysOfWeek.map((day, index) => {
              const dayClasses = timetableData[day as keyof typeof timetableData] || [];
              const isToday = weekDates[index].toDateString() === new Date().toDateString();
              
              return (
                <Card key={day} className={isToday ? 'ring-2 ring-primary' : ''}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <span>{day}</span>
                      <span className="text-sm font-normal text-muted-foreground">
                        {weekDates[index].getDate()}/{weekDates[index].getMonth() + 1}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {dayClasses.length > 0 ? (
                      dayClasses.map(cls => (
                        <div key={cls.id} className="p-3 border rounded-lg space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{cls.subject}</h4>
                              <p className="text-sm text-muted-foreground">{cls.code} • {cls.grade}</p>
                            </div>
                            <Badge variant="outline" className={getTypeColor(cls.type)}>
                              {cls.type}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {cls.time}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {cls.room}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {cls.instructor}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {cls.students}/{cls.capacity} students
                            </div>
                          </div>
                          <div className="flex gap-2 pt-2">
                            <Button size="sm" variant="outline">Edit Class</Button>
                            <Button size="sm" variant="outline">View Details</Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-4">No classes scheduled</p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Timetable Management</CardTitle>
          <CardDescription>Administrative actions for timetable management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Create New Schedule
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              Room Management
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Instructor Assignment
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Academic Calendar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Timetable;