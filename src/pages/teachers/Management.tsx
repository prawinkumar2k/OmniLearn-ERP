import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Search, 
  Download, 
  Plus, 
  Edit, 
  Trash2, 
  GraduationCap,
  BookOpen,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Star,
  TrendingUp,
  FileText,
  UserCheck
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TeachersManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Mock teacher data
  const teachers = [
    {
      id: 1,
      employeeId: "TCH001",
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@school.edu",
      phone: "+1 (555) 123-4567",
      department: "Mathematics",
      position: "Senior Teacher",
      qualification: "Ph.D. in Mathematics",
      experience: 12,
      status: "active",
      avatar: "/placeholder.svg",
      dateOfJoining: "2012-08-15",
      address: "456 Academic Lane, Springfield, IL 62701",
      emergencyContact: "+1 (555) 123-4568",
      subjects: ["Advanced Calculus", "Statistics", "Algebra II"],
      classesAssigned: ["Grade 11A", "Grade 12A", "Grade 12B"],
      salary: 65000,
      rating: 4.8,
      totalStudents: 89,
      performanceScore: 95,
      attendanceRate: 98,
      coursesCompleted: 24,
      certifications: ["Advanced Teaching Certificate", "Math Specialist"],
      lastEvaluation: "2024-01-15",
      nextEvaluation: "2024-07-15"
    },
    {
      id: 2,
      employeeId: "TCH002",
      name: "Prof. Michael Chen",
      email: "michael.chen@school.edu",
      phone: "+1 (555) 234-5678",
      department: "Computer Science",
      position: "Department Head",
      qualification: "M.S. in Computer Science",
      experience: 15,
      status: "active",
      avatar: "/placeholder.svg",
      dateOfJoining: "2009-09-01",
      address: "789 Tech Street, Springfield, IL 62702",
      emergencyContact: "+1 (555) 234-5679",
      subjects: ["Programming Fundamentals", "Data Structures", "AI Basics"],
      classesAssigned: ["Grade 10C", "Grade 11B", "Grade 12C"],
      salary: 78000,
      rating: 4.9,
      totalStudents: 76,
      performanceScore: 97,
      attendanceRate: 96,
      coursesCompleted: 32,
      certifications: ["CS Teaching License", "AI Certification", "Project Management"],
      lastEvaluation: "2024-01-10",
      nextEvaluation: "2024-07-10"
    },
    {
      id: 3,
      employeeId: "TCH003",
      name: "Ms. Emily Parker",
      email: "emily.parker@school.edu",
      phone: "+1 (555) 345-6789",
      department: "English",
      position: "Senior Teacher",
      qualification: "M.A. in English Literature",
      experience: 8,
      status: "active",
      avatar: "/placeholder.svg",
      dateOfJoining: "2016-08-20",
      address: "321 Literature Ave, Springfield, IL 62703",
      emergencyContact: "+1 (555) 345-6790",
      subjects: ["English Literature", "Creative Writing", "Public Speaking"],
      classesAssigned: ["Grade 9A", "Grade 10A", "Grade 11A"],
      salary: 58000,
      rating: 4.7,
      totalStudents: 92,
      performanceScore: 93,
      attendanceRate: 99,
      coursesCompleted: 18,
      certifications: ["ESL Certification", "Creative Writing Workshop"],
      lastEvaluation: "2024-01-05",
      nextEvaluation: "2024-07-05"
    },
    {
      id: 4,
      employeeId: "TCH004",
      name: "Dr. Robert Wilson",
      email: "robert.wilson@school.edu",
      phone: "+1 (555) 456-7890",
      department: "Physics",
      position: "Lab Coordinator",
      qualification: "Ph.D. in Physics",
      experience: 20,
      status: "active",
      avatar: "/placeholder.svg",
      dateOfJoining: "2004-09-15",
      address: "654 Science Blvd, Springfield, IL 62704",
      emergencyContact: "+1 (555) 456-7891",
      subjects: ["Physics Lab", "Advanced Physics", "Applied Mechanics"],
      classesAssigned: ["Grade 11C", "Grade 12A", "Grade 12B"],
      salary: 72000,
      rating: 4.6,
      totalStudents: 67,
      performanceScore: 91,
      attendanceRate: 94,
      coursesCompleted: 45,
      certifications: ["Lab Safety Coordinator", "Research Methods"],
      lastEvaluation: "2023-12-20",
      nextEvaluation: "2024-06-20"
    },
    {
      id: 5,
      employeeId: "TCH005",
      name: "Ms. Lisa Davis",
      email: "lisa.davis@school.edu",
      phone: "+1 (555) 567-8901",
      department: "Art",
      position: "Art Teacher",
      qualification: "B.F.A. in Fine Arts",
      experience: 6,
      status: "on_leave",
      avatar: "/placeholder.svg",
      dateOfJoining: "2018-08-25",
      address: "987 Creative Way, Springfield, IL 62705",
      emergencyContact: "+1 (555) 567-8902",
      subjects: ["Visual Arts", "Digital Design", "Art History"],
      classesAssigned: ["Grade 9B", "Grade 10B"],
      salary: 48000,
      rating: 4.5,
      totalStudents: 45,
      performanceScore: 88,
      attendanceRate: 92,
      coursesCompleted: 12,
      certifications: ["Digital Arts Certificate"],
      lastEvaluation: "2023-11-15",
      nextEvaluation: "2024-05-15"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'on_leave': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'inactive': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || teacher.department === selectedDepartment;
    const matchesStatus = selectedStatus === "all" || teacher.status === selectedStatus;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const downloadTeachersReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      totalTeachers: teachers.length,
      activeTeachers: teachers.filter(t => t.status === 'active').length,
      teachersData: filteredTeachers,
      summary: {
        averageExperience: Math.round(teachers.reduce((sum, t) => sum + t.experience, 0) / teachers.length),
        averageRating: (teachers.reduce((sum, t) => sum + t.rating, 0) / teachers.length).toFixed(1),
        averagePerformance: Math.round(teachers.reduce((sum, t) => sum + t.performanceScore, 0) / teachers.length),
        averageAttendance: Math.round(teachers.reduce((sum, t) => sum + t.attendanceRate, 0) / teachers.length),
        departmentDistribution: {
          Mathematics: teachers.filter(t => t.department === 'Mathematics').length,
          'Computer Science': teachers.filter(t => t.department === 'Computer Science').length,
          English: teachers.filter(t => t.department === 'English').length,
          Physics: teachers.filter(t => t.department === 'Physics').length,
          Art: teachers.filter(t => t.department === 'Art').length
        }
      }
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'teachers-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Teacher management report has been downloaded successfully.",
    });
  };

  const handleAddTeacher = () => {
    toast({
      title: "Add Teacher",
      description: "Add teacher functionality would be implemented here.",
    });
  };

  const handleEditTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    toast({
      title: "Edit Teacher",
      description: `Editing ${teacher.name}'s information.`,
    });
  };

  const handleDeleteTeacher = (teacherId) => {
    toast({
      title: "Delete Teacher",
      description: "Teacher deletion functionality would be implemented here.",
      variant: "destructive"
    });
  };

  const totalTeachers = teachers.length;
  const activeTeachers = teachers.filter(t => t.status === 'active').length;
  const averageRating = (teachers.reduce((sum, t) => sum + t.rating, 0) / teachers.length).toFixed(1);
  const averageExperience = Math.round(teachers.reduce((sum, t) => sum + t.experience, 0) / teachers.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Teacher Management</h1>
          <p className="text-muted-foreground mt-1">Manage faculty records, performance, and assignments</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={downloadTeachersReport} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
          <Button onClick={handleAddTeacher} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Teacher
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Teachers</p>
                <p className="text-2xl font-bold">{totalTeachers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <UserCheck className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Active Teachers</p>
                <p className="text-2xl font-bold">{activeTeachers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Star className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
                <p className="text-2xl font-bold">{averageRating}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Experience</p>
                <p className="text-2xl font-bold">{averageExperience}y</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Teachers</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by name, ID, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="department-filter">Department Filter</Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-52">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Art">Art</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status-filter">Status Filter</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on_leave">On Leave</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teachers List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTeachers.map(teacher => (
          <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={teacher.avatar} alt={teacher.name} />
                    <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{teacher.name}</CardTitle>
                    <CardDescription>{teacher.employeeId} • {teacher.position}</CardDescription>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" onClick={() => setSelectedTeacher(teacher)}>
                      View
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={teacher.avatar} alt={teacher.name} />
                          <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-2xl font-bold">{teacher.name}</h2>
                          <p className="text-muted-foreground">{teacher.employeeId} • {teacher.department}</p>
                        </div>
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="overview" className="mt-4">
                      <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="academic">Academic</TabsTrigger>
                        <TabsTrigger value="performance">Performance</TabsTrigger>
                        <TabsTrigger value="personal">Personal</TabsTrigger>
                        <TabsTrigger value="evaluation">Evaluation</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="overview" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{teacher.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{teacher.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{teacher.address}</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Status</p>
                              <Badge variant="outline" className={getStatusColor(teacher.status)}>
                                {teacher.status.replace('_', ' ')}
                              </Badge>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Experience</p>
                              <p className="font-semibold">{teacher.experience} years</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Rating</p>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">{teacher.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="academic" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Qualification</p>
                            <p className="font-semibold">{teacher.qualification}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Total Students</p>
                            <p className="font-semibold text-lg">{teacher.totalStudents}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Courses Completed</p>
                            <p className="font-semibold">{teacher.coursesCompleted}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Date of Joining</p>
                            <p className="font-semibold">{new Date(teacher.dateOfJoining).toLocaleDateString()}</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Subjects Teaching</p>
                          <div className="flex flex-wrap gap-2">
                            {teacher.subjects.map((subject, index) => (
                              <Badge key={index} variant="secondary">{subject}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Classes Assigned</p>
                          <div className="flex flex-wrap gap-2">
                            {teacher.classesAssigned.map((className, index) => (
                              <Badge key={index} variant="outline">{className}</Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Certifications</p>
                          <div className="flex flex-wrap gap-2">
                            {teacher.certifications.map((cert, index) => (
                              <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">{cert}</Badge>
                            ))}
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="performance" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Performance Score</span>
                              <span>{teacher.performanceScore}%</span>
                            </div>
                            <Progress value={teacher.performanceScore} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Attendance Rate</span>
                              <span>{teacher.attendanceRate}%</span>
                            </div>
                            <Progress value={teacher.attendanceRate} className="h-2" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{teacher.totalStudents}</p>
                            <p className="text-sm text-muted-foreground">Total Students</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{teacher.coursesCompleted}</p>
                            <p className="text-sm text-muted-foreground">Courses Completed</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-primary">{teacher.rating}</p>
                            <p className="text-sm text-muted-foreground">Rating</p>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="personal" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Emergency Contact</p>
                            <p className="font-semibold">{teacher.emergencyContact}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Salary</p>
                            <p className="font-semibold">${teacher.salary.toLocaleString()}</p>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="evaluation" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Last Evaluation</p>
                            <p className="font-semibold">{new Date(teacher.lastEvaluation).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Next Evaluation</p>
                            <p className="font-semibold">{new Date(teacher.nextEvaluation).toLocaleDateString()}</p>
                          </div>
                        </div>
                        
                        <div className="p-4 bg-muted rounded-lg">
                          <h4 className="font-semibold mb-2">Performance Summary</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm">Overall Score:</span>
                              <span className="font-medium">{teacher.performanceScore}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Student Rating:</span>
                              <span className="font-medium">{teacher.rating}/5.0</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Attendance:</span>
                              <span className="font-medium">{teacher.attendanceRate}%</span>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Department:</span>
                <span className="font-medium">{teacher.department}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Experience:</span>
                <span className="font-medium">{teacher.experience} years</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Students:</span>
                <span className="font-medium">{teacher.totalStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant="outline" className={getStatusColor(teacher.status)}>
                  {teacher.status.replace('_', ' ')}
                </Badge>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Performance</span>
                  <span>{teacher.performanceScore}%</span>
                </div>
                <Progress value={teacher.performanceScore} className="h-2" />
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => handleEditTeacher(teacher)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleDeleteTeacher(teacher.id)}
                  className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTeachers.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Teachers Found</h3>
            <p className="text-muted-foreground">No teachers match your current search and filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeachersManagement;