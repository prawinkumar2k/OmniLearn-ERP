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
  Filter, 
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
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StudentsManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Mock student data
  const students = [
    {
      id: 1,
      studentId: "STU001",
      name: "Alice Johnson",
      email: "alice.johnson@school.edu",
      phone: "+1 (555) 123-4567",
      class: "Grade 12",
      section: "A",
      rollNumber: "12A001",
      status: "active",
      avatar: "/placeholder.svg",
      dateOfBirth: "2005-03-15",
      address: "123 Oak Street, Springfield, IL 62701",
      parentName: "Robert Johnson",
      parentPhone: "+1 (555) 123-4568",
      emergencyContact: "+1 (555) 123-4569",
      bloodGroup: "A+",
      enrollmentDate: "2021-08-15",
      gpa: 3.8,
      attendance: 95,
      totalCredits: 45,
      subjects: ["Mathematics", "Physics", "Chemistry", "English", "History"],
      disciplinaryRecords: 0,
      medicalConditions: "None",
      transportation: "School Bus",
      feeStatus: "paid",
      lastPayment: "2024-01-15"
    },
    {
      id: 2,
      studentId: "STU002",
      name: "Bob Smith",
      email: "bob.smith@school.edu",
      phone: "+1 (555) 234-5678",
      class: "Grade 11",
      section: "B",
      rollNumber: "11B015",
      status: "active",
      avatar: "/placeholder.svg",
      dateOfBirth: "2006-07-22",
      address: "456 Pine Avenue, Springfield, IL 62702",
      parentName: "Sarah Smith",
      parentPhone: "+1 (555) 234-5679",
      emergencyContact: "+1 (555) 234-5680",
      bloodGroup: "B+",
      enrollmentDate: "2022-08-20",
      gpa: 3.6,
      attendance: 88,
      totalCredits: 38,
      subjects: ["Mathematics", "Biology", "Chemistry", "English", "Geography"],
      disciplinaryRecords: 1,
      medicalConditions: "Mild Asthma",
      transportation: "Private",
      feeStatus: "pending",
      lastPayment: "2023-12-15"
    },
    {
      id: 3,
      studentId: "STU003",
      name: "Carol Davis",
      email: "carol.davis@school.edu",
      phone: "+1 (555) 345-6789",
      class: "Grade 10",
      section: "A",
      rollNumber: "10A008",
      status: "active",
      avatar: "/placeholder.svg",
      dateOfBirth: "2007-11-08",
      address: "789 Elm Drive, Springfield, IL 62703",
      parentName: "Michael Davis",
      parentPhone: "+1 (555) 345-6790",
      emergencyContact: "+1 (555) 345-6791",
      bloodGroup: "O+",
      enrollmentDate: "2023-08-25",
      gpa: 3.9,
      attendance: 97,
      totalCredits: 30,
      subjects: ["Mathematics", "Science", "English", "Social Studies", "Art"],
      disciplinaryRecords: 0,
      medicalConditions: "None",
      transportation: "School Bus",
      feeStatus: "paid",
      lastPayment: "2024-01-10"
    },
    {
      id: 4,
      studentId: "STU004",
      name: "David Wilson",
      email: "david.wilson@school.edu",
      phone: "+1 (555) 456-7890",
      class: "Grade 9",
      section: "C",
      rollNumber: "09C023",
      status: "inactive",
      avatar: "/placeholder.svg",
      dateOfBirth: "2008-04-12",
      address: "321 Maple Lane, Springfield, IL 62704",
      parentName: "Lisa Wilson",
      parentPhone: "+1 (555) 456-7891",
      emergencyContact: "+1 (555) 456-7892",
      bloodGroup: "AB+",
      enrollmentDate: "2023-09-01",
      gpa: 3.2,
      attendance: 72,
      totalCredits: 22,
      subjects: ["Mathematics", "Science", "English", "Physical Education", "Music"],
      disciplinaryRecords: 3,
      medicalConditions: "Food Allergies",
      transportation: "Private",
      feeStatus: "overdue",
      lastPayment: "2023-10-15"
    },
    {
      id: 5,
      studentId: "STU005",
      name: "Emma Thompson",
      email: "emma.thompson@school.edu",
      phone: "+1 (555) 567-8901",
      class: "Grade 12",
      section: "A",
      rollNumber: "12A007",
      status: "active",
      avatar: "/placeholder.svg",
      dateOfBirth: "2005-09-18",
      address: "654 Cedar Court, Springfield, IL 62705",
      parentName: "James Thompson",
      parentPhone: "+1 (555) 567-8902",
      emergencyContact: "+1 (555) 567-8903",
      bloodGroup: "A-",
      enrollmentDate: "2021-08-15",
      gpa: 4.0,
      attendance: 99,
      totalCredits: 48,
      subjects: ["Advanced Mathematics", "Physics", "Chemistry", "Biology", "English"],
      disciplinaryRecords: 0,
      medicalConditions: "None",
      transportation: "School Bus",
      feeStatus: "paid",
      lastPayment: "2024-01-20"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive': return 'bg-red-100 text-red-800 border-red-200';
      case 'suspended': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getFeeStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === "all" || student.class === selectedClass;
    const matchesStatus = selectedStatus === "all" || student.status === selectedStatus;
    
    return matchesSearch && matchesClass && matchesStatus;
  });

  const downloadStudentReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      totalStudents: students.length,
      activeStudents: students.filter(s => s.status === 'active').length,
      studentsData: filteredStudents,
      summary: {
        averageGPA: (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2),
        averageAttendance: Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length),
        paidFees: students.filter(s => s.feeStatus === 'paid').length,
        pendingFees: students.filter(s => s.feeStatus === 'pending').length,
        overdueFees: students.filter(s => s.feeStatus === 'overdue').length
      }
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'students-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Student management report has been downloaded successfully.",
    });
  };

  const handleAddStudent = () => {
    toast({
      title: "Add Student",
      description: "Add student functionality would be implemented here.",
    });
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    toast({
      title: "Edit Student",
      description: `Editing ${student.name}'s information.`,
    });
  };

  const handleDeleteStudent = (studentId) => {
    toast({
      title: "Delete Student",
      description: "Student deletion functionality would be implemented here.",
      variant: "destructive"
    });
  };

  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'active').length;
  const averageGPA = (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2);
  const averageAttendance = Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Management</h1>
          <p className="text-muted-foreground mt-1">Manage student records, enrollment, and academic progress</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={downloadStudentReport} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
          <Button onClick={handleAddStudent} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Student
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
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Active Students</p>
                <p className="text-2xl font-bold">{activeStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Average GPA</p>
                <p className="text-2xl font-bold">{averageGPA}</p>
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

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search">Search Students</Label>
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
              <Label htmlFor="class-filter">Class Filter</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="Grade 9">Grade 9</SelectItem>
                  <SelectItem value="Grade 10">Grade 10</SelectItem>
                  <SelectItem value="Grade 11">Grade 11</SelectItem>
                  <SelectItem value="Grade 12">Grade 12</SelectItem>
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
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStudents.map(student => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={student.avatar} alt={student.name} />
                    <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{student.name}</CardTitle>
                    <CardDescription>{student.studentId} • {student.rollNumber}</CardDescription>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" onClick={() => setSelectedStudent(student)}>
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={student.avatar} alt={student.name} />
                            <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h2 className="text-2xl font-bold">{student.name}</h2>
                            <p className="text-muted-foreground">{student.studentId} • {student.class} {student.section}</p>
                          </div>
                        </DialogTitle>
                      </DialogHeader>
                      
                      <Tabs defaultValue="overview" className="mt-4">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="overview">Overview</TabsTrigger>
                          <TabsTrigger value="academic">Academic</TabsTrigger>
                          <TabsTrigger value="personal">Personal</TabsTrigger>
                          <TabsTrigger value="records">Records</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="overview" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{student.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{student.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{student.address}</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground">Status</p>
                                <Badge variant="outline" className={getStatusColor(student.status)}>
                                  {student.status}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Fee Status</p>
                                <Badge variant="outline" className={getFeeStatusColor(student.feeStatus)}>
                                  {student.feeStatus}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">GPA</p>
                                <p className="font-semibold">{student.gpa}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Attendance</span>
                              <span>{student.attendance}%</span>
                            </div>
                            <Progress value={student.attendance} className="h-2" />
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="academic" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Total Credits</p>
                              <p className="font-semibold text-lg">{student.totalCredits}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Enrollment Date</p>
                              <p className="font-semibold">{new Date(student.enrollmentDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Current Subjects</p>
                            <div className="flex flex-wrap gap-2">
                              {student.subjects.map((subject, index) => (
                                <Badge key={index} variant="secondary">{subject}</Badge>
                              ))}
                            </div>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="personal" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Date of Birth</p>
                              <p className="font-semibold">{new Date(student.dateOfBirth).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Blood Group</p>
                              <p className="font-semibold">{student.bloodGroup}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Transportation</p>
                              <p className="font-semibold">{student.transportation}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Medical Conditions</p>
                              <p className="font-semibold">{student.medicalConditions}</p>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2">Parent/Guardian Information</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-semibold">{student.parentName}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Phone</p>
                                <p className="font-semibold">{student.parentPhone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Emergency Contact</p>
                                <p className="font-semibold">{student.emergencyContact}</p>
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="records" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Disciplinary Records</p>
                              <div className="flex items-center gap-2">
                                <p className="font-semibold text-lg">{student.disciplinaryRecords}</p>
                                {student.disciplinaryRecords > 0 && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Last Payment</p>
                              <p className="font-semibold">{new Date(student.lastPayment).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Class:</span>
                <span className="font-medium">{student.class} {student.section}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">GPA:</span>
                <span className="font-medium">{student.gpa}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant="outline" className={getStatusColor(student.status)}>
                  {student.status}
                </Badge>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Attendance</span>
                  <span>{student.attendance}%</span>
                </div>
                <Progress value={student.attendance} className="h-2" />
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => handleEditStudent(student)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleDeleteStudent(student.id)}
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

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Students Found</h3>
            <p className="text-muted-foreground">No students match your current search and filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentsManagement;