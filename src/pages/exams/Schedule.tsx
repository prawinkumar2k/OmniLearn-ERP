import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarDays, Clock, MapPin, BookOpen, Search, Filter, Calendar, AlertTriangle, CheckCircle2, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock exam schedule data
const examSchedule = [
  {
    id: "EXAM-001",
    subject: "Mathematics",
    code: "MATH101",
    date: "2024-05-15",
    time: "09:00 AM - 12:00 PM",
    duration: "3 hours",
    room: "Hall A-101",
    building: "Academic Block A",
    examType: "Mid Term",
    semester: "Spring 2024",
    instructor: "Dr. Sarah Johnson",
    totalMarks: 100,
    instructions: "Bring calculator and drawing instruments",
    status: "upcoming",
    seatingPlan: "Available"
  },
  {
    id: "EXAM-002",
    subject: "Physics",
    code: "PHY101",
    date: "2024-05-17",
    time: "02:00 PM - 05:00 PM",
    duration: "3 hours",
    room: "Hall B-205",
    building: "Science Block B",
    examType: "Mid Term",
    semester: "Spring 2024",
    instructor: "Prof. Michael Chen",
    totalMarks: 100,
    instructions: "Formula sheet will be provided",
    status: "upcoming",
    seatingPlan: "Available"
  },
  {
    id: "EXAM-003",
    subject: "Chemistry",
    code: "CHEM101",
    date: "2024-05-20",
    time: "10:00 AM - 01:00 PM",
    duration: "3 hours",
    room: "Lab Complex C-301",
    building: "Science Block C",
    examType: "Practical",
    semester: "Spring 2024",
    instructor: "Dr. Emily Rodriguez",
    totalMarks: 50,
    instructions: "Lab coat and safety goggles mandatory",
    status: "upcoming",
    seatingPlan: "Lab Stations"
  },
  {
    id: "EXAM-004",
    subject: "Computer Science",
    code: "CS101",
    date: "2024-05-22",
    time: "09:00 AM - 11:00 AM",
    duration: "2 hours",
    room: "Computer Lab D-101",
    building: "Technology Block D",
    examType: "Practical",
    semester: "Spring 2024",
    instructor: "Prof. David Park",
    totalMarks: 75,
    instructions: "Programming environment pre-configured",
    status: "upcoming",
    seatingPlan: "System Allocation"
  },
  {
    id: "EXAM-005",
    subject: "English Literature",
    code: "ENG101",
    date: "2024-05-25",
    time: "02:00 PM - 05:00 PM",
    duration: "3 hours",
    room: "Hall A-203",
    building: "Academic Block A",
    examType: "Final",
    semester: "Spring 2024",
    instructor: "Dr. Lisa Thompson",
    totalMarks: 100,
    instructions: "Reference books not allowed",
    status: "upcoming",
    seatingPlan: "Available"
  },
  {
    id: "EXAM-006",
    subject: "History",
    code: "HIST101",
    date: "2024-04-10",
    time: "10:00 AM - 01:00 PM",
    duration: "3 hours",
    room: "Hall B-101",
    building: "Arts Block B",
    examType: "Mid Term",
    semester: "Spring 2024",
    instructor: "Prof. Robert Wilson",
    totalMarks: 100,
    instructions: "Maps and timeline charts provided",
    status: "completed",
    seatingPlan: "Available"
  }
];

const examStats = {
  total: 12,
  upcoming: 5,
  completed: 6,
  inProgress: 1
};

export default function ExamsSchedule() {
  const [searchTerm, setSearchTerm] = useState("");
  const [examTypeFilter, setExamTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedView, setSelectedView] = useState("upcoming");
  const { toast } = useToast();

  const filteredExams = examSchedule.filter(exam => {
    const matchesSearch = exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = examTypeFilter === "all" || exam.examType.toLowerCase() === examTypeFilter.toLowerCase();
    const matchesStatus = statusFilter === "all" || exam.status === statusFilter;
    const matchesView = selectedView === "all" || exam.status === selectedView;
    return matchesSearch && matchesType && matchesStatus && matchesView;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming": return "bg-blue-100 text-blue-800 border-blue-300";
      case "completed": return "bg-green-100 text-green-800 border-green-300";
      case "in-progress": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getExamTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "mid term": return "bg-orange-100 text-orange-800 border-orange-300";
      case "final": return "bg-red-100 text-red-800 border-red-300";
      case "practical": return "bg-purple-100 text-purple-800 border-purple-300";
      case "quiz": return "bg-teal-100 text-teal-800 border-teal-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleDownloadAdmitCard = (examId: string) => {
    toast({
      title: "Admit Card Downloaded",
      description: `Admit card for ${examId} has been downloaded successfully.`,
    });
  };

  const handleViewSeatingPlan = (examId: string) => {
    toast({
      title: "Seating Plan",
      description: `Opening seating plan for ${examId}.`,
    });
  };

  const isExamSoon = (examDate: string) => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = exam.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays >= 0;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exam Schedule</h1>
          <p className="text-muted-foreground mt-2">Stay updated with your examination timetable</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Download Schedule
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Exams</p>
                <p className="text-2xl font-bold text-blue-800">{examStats.total}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Upcoming</p>
                <p className="text-2xl font-bold text-orange-800">{examStats.upcoming}</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <Calendar className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Completed</p>
                <p className="text-2xl font-bold text-green-800">{examStats.completed}</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-800">{examStats.inProgress}</p>
              </div>
              <div className="p-3 bg-yellow-200 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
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
            Filter Exams
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by subject or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={examTypeFilter} onValueChange={setExamTypeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Exam Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="mid term">Mid Term</SelectItem>
                <SelectItem value="final">Final</SelectItem>
                <SelectItem value="practical">Practical</SelectItem>
                <SelectItem value="quiz">Quiz</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Exam Schedule Tabs */}
      <Tabs value={selectedView} onValueChange={setSelectedView} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">Upcoming Exams</TabsTrigger>
          <TabsTrigger value="completed">Completed Exams</TabsTrigger>
          <TabsTrigger value="all">All Exams</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedView} className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredExams.map((exam) => (
              <Card key={exam.id} className={`hover:shadow-lg transition-shadow ${
                isExamSoon(exam.date) ? 'border-orange-300 bg-orange-50' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{exam.subject}</CardTitle>
                      <CardDescription className="font-mono">{exam.code}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getExamTypeColor(exam.examType)}>
                        {exam.examType}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(exam.status)}>
                        {exam.status}
                      </Badge>
                      {isExamSoon(exam.date) && (
                        <Badge variant="outline" className="bg-orange-100 text-orange-800 border-orange-300">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Soon
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarDays className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">{new Date(exam.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span>{exam.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-red-600" />
                      <span>{exam.room}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <BookOpen className="h-4 w-4 text-purple-600" />
                      <span>{exam.duration}</span>
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Exam Details</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p><span className="font-medium">Instructor:</span> {exam.instructor}</p>
                      <p><span className="font-medium">Building:</span> {exam.building}</p>
                      <p><span className="font-medium">Total Marks:</span> {exam.totalMarks}</p>
                      <p><span className="font-medium">Instructions:</span> {exam.instructions}</p>
                    </div>
                  </div>

                  {exam.status === "upcoming" && (
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleDownloadAdmitCard(exam.id)}
                      >
                        Download Admit Card
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleViewSeatingPlan(exam.id)}
                      >
                        Seating Plan
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Exams Found</h3>
                <p className="text-muted-foreground text-center">
                  No exams match your current filters. Try adjusting your search criteria.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}