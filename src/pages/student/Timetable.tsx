import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User, BookOpen } from "lucide-react";

const timetableData = [
  {
    day: "Monday",
    classes: [
      { time: "09:00-10:00", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "Lecture" },
      { time: "10:15-11:15", subject: "Physics", teacher: "Prof. Johnson", room: "Lab 201", type: "Lab" },
      { time: "11:30-12:30", subject: "Chemistry", teacher: "Dr. Brown", room: "Room 102", type: "Lecture" },
      { time: "14:00-15:00", subject: "English", teacher: "Ms. Davis", room: "Room 103", type: "Tutorial" },
    ]
  },
  {
    day: "Tuesday",
    classes: [
      { time: "09:00-10:00", subject: "Computer Science", teacher: "Dr. Wilson", room: "Lab 301", type: "Lab" },
      { time: "10:15-11:15", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "Tutorial" },
      { time: "11:30-12:30", subject: "Physics", teacher: "Prof. Johnson", room: "Room 104", type: "Lecture" },
      { time: "14:00-15:00", subject: "History", teacher: "Mr. Taylor", room: "Room 105", type: "Lecture" },
    ]
  },
  {
    day: "Wednesday",
    classes: [
      { time: "09:00-10:00", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab 202", type: "Lab" },
      { time: "10:15-11:15", subject: "English", teacher: "Ms. Davis", room: "Room 103", type: "Lecture" },
      { time: "11:30-12:30", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "Lecture" },
      { time: "14:00-15:00", subject: "Physical Education", teacher: "Coach Miller", room: "Gymnasium", type: "Practical" },
    ]
  },
  {
    day: "Thursday",
    classes: [
      { time: "09:00-10:00", subject: "Computer Science", teacher: "Dr. Wilson", room: "Room 106", type: "Lecture" },
      { time: "10:15-11:15", subject: "Physics", teacher: "Prof. Johnson", room: "Lab 201", type: "Lab" },
      { time: "11:30-12:30", subject: "History", teacher: "Mr. Taylor", room: "Room 105", type: "Tutorial" },
      { time: "14:00-15:00", subject: "Chemistry", teacher: "Dr. Brown", room: "Room 102", type: "Lecture" },
    ]
  },
  {
    day: "Friday",
    classes: [
      { time: "09:00-10:00", subject: "English", teacher: "Ms. Davis", room: "Room 103", type: "Lecture" },
      { time: "10:15-11:15", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101", type: "Tutorial" },
      { time: "11:30-12:30", subject: "Computer Science", teacher: "Dr. Wilson", room: "Lab 301", type: "Lab" },
      { time: "14:00-15:00", subject: "Study Period", teacher: "-", room: "Library", type: "Self Study" },
    ]
  }
];

const getTypeColor = (type: string) => {
  switch (type) {
    case "Lecture": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Lab": return "bg-green-100 text-green-800 border-green-200";
    case "Tutorial": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Practical": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Self Study": return "bg-gray-100 text-gray-800 border-gray-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function StudentTimetable() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Timetable</h1>
        <p className="text-muted-foreground">Your weekly class schedule</p>
      </div>

      <div className="grid gap-4">
        {timetableData.map((day) => (
          <Card key={day.day}>
            <CardHeader>
              <CardTitle className="text-xl text-primary">{day.day}</CardTitle>
              <CardDescription>{day.classes.length} classes scheduled</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {day.classes.map((classItem, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-sm font-medium min-w-[100px]">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {classItem.time}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-foreground">{classItem.subject}</span>
                      </div>
                      
                      <Badge variant="outline" className={getTypeColor(classItem.type)}>
                        {classItem.type}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {classItem.teacher}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {classItem.room}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Class Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {["Lecture", "Lab", "Tutorial", "Practical", "Self Study"].map((type) => (
              <Badge key={type} variant="outline" className={getTypeColor(type)}>
                {type}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}