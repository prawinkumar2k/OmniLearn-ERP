import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Calendar, 
  BarChart3, 
  Settings, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Edit, 
  Trash2, 
  Play, 
  Pause, 
  Star,
  Clock,
  FileText,
  Video,
  Image,
  MessageSquare,
  TrendingUp,
  Award,
  Bell,
  Globe,
  Shield,
  Database
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LMSManagement() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Mock data
  const dashboardStats = {
    totalCourses: 156,
    activeStudents: 2847,
    instructors: 89,
    completionRate: 78,
    totalLessons: 1234,
    avgRating: 4.6,
    monthlyRevenue: 156780,
    newEnrollments: 324
  };

  const coursesData = [
    {
      id: "C001",
      title: "Advanced React Development",
      instructor: "Dr. Sarah Johnson",
      students: 145,
      progress: 85,
      status: "active",
      category: "Programming",
      rating: 4.8,
      duration: "12 weeks",
      price: 299,
      createdAt: "2024-01-15",
      thumbnail: "/placeholder.svg",
      lessons: 24,
      assignments: 8,
      completionRate: 87
    },
    {
      id: "C002", 
      title: "Digital Marketing Mastery",
      instructor: "Prof. Michael Chen",
      students: 89,
      progress: 92,
      status: "active",
      category: "Marketing",
      rating: 4.5,
      duration: "8 weeks",
      price: 199,
      createdAt: "2024-01-20",
      thumbnail: "/placeholder.svg",
      lessons: 16,
      assignments: 5,
      completionRate: 91
    },
    {
      id: "C003",
      title: "Data Science Fundamentals",
      instructor: "Dr. Emily Rodriguez",
      students: 201,
      progress: 65,
      status: "draft",
      category: "Data Science",
      rating: 4.7,
      duration: "16 weeks",
      price: 399,
      createdAt: "2024-01-25",
      thumbnail: "/placeholder.svg",
      lessons: 32,
      assignments: 12,
      completionRate: 73
    },
    {
      id: "C004",
      title: "UI/UX Design Principles",
      instructor: "Alex Thompson",
      students: 167,
      progress: 78,
      status: "active",
      category: "Design",
      rating: 4.6,
      duration: "10 weeks",
      price: 249,
      createdAt: "2024-02-01",
      thumbnail: "/placeholder.svg",
      lessons: 20,
      assignments: 6,
      completionRate: 82
    },
    {
      id: "C005",
      title: "Cybersecurity Essentials",
      instructor: "Dr. James Wilson",
      students: 76,
      progress: 45,
      status: "archived",
      category: "Security",
      rating: 4.4,
      duration: "14 weeks",
      price: 349,
      createdAt: "2024-02-10",
      thumbnail: "/placeholder.svg",
      lessons: 28,
      assignments: 10,
      completionRate: 68
    }
  ];

  const instructorsData = [
    {
      id: "I001",
      name: "Dr. Sarah Johnson",
      email: "sarah.j@university.edu",
      courses: 8,
      students: 1024,
      rating: 4.8,
      status: "active",
      department: "Computer Science",
      experience: "10 years",
      specialization: "Web Development, React"
    },
    {
      id: "I002",
      name: "Prof. Michael Chen", 
      email: "m.chen@business.edu",
      courses: 5,
      students: 687,
      rating: 4.5,
      status: "active",
      department: "Business",
      experience: "8 years",
      specialization: "Digital Marketing, SEO"
    },
    {
      id: "I003",
      name: "Dr. Emily Rodriguez",
      email: "emily.r@datascience.edu",
      courses: 6,
      students: 892,
      rating: 4.7,
      status: "active",
      department: "Data Science",
      experience: "12 years",
      specialization: "Machine Learning, Analytics"
    }
  ];

  const studentsData = [
    {
      id: "S001",
      name: "Alice Johnson",
      email: "alice@student.com",
      courses: 3,
      progress: 85,
      status: "active",
      joinDate: "2024-01-15",
      completedCourses: 8,
      currentGrade: "A"
    },
    {
      id: "S002",
      name: "Bob Wilson",
      email: "bob@student.com", 
      courses: 2,
      progress: 72,
      status: "active",
      joinDate: "2024-01-20",
      completedCourses: 5,
      currentGrade: "B+"
    },
    {
      id: "S003",
      name: "Carol Davis",
      email: "carol@student.com",
      courses: 4,
      progress: 93,
      status: "active",
      joinDate: "2024-01-10",
      completedCourses: 12,
      currentGrade: "A+"
    }
  ];

  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || course.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || course.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      active: "default",
      draft: "secondary",
      archived: "outline",
      suspended: "destructive"
    };
    return variants[status] || "secondary";
  };

  const handleAction = (action: string, itemId: string, itemName: string) => {
    toast({
      title: `${action} Action`,
      description: `${action} completed for ${itemName}.`,
    });
  };

  const handleBulkAction = (action: string) => {
    toast({
      title: `Bulk ${action}`,
      description: `${action} has been applied to selected items.`,
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold gradient-text">LMS Management Hub</h1>
          <p className="text-muted-foreground mt-1">Comprehensive learning management system control center</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Import Content
          </Button>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-gradient-to-r from-primary to-primary/80">
                <Plus className="h-4 w-4" />
                Create Course
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Course</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="course-title">Course Title</Label>
                    <Input id="course-title" placeholder="Enter course title" />
                  </div>
                  <div>
                    <Label htmlFor="course-category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="programming">Programming</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="course-description">Description</Label>
                  <Textarea id="course-description" placeholder="Course description" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="course-price">Price ($)</Label>
                    <Input id="course-price" type="number" placeholder="299" />
                  </div>
                  <div>
                    <Label htmlFor="course-duration">Duration</Label>
                    <Input id="course-duration" placeholder="12 weeks" />
                  </div>
                  <div>
                    <Label htmlFor="course-level">Level</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="published" />
                  <Label htmlFor="published">Publish immediately</Label>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  handleAction("Create", "new", "New Course");
                  setIsCreateModalOpen(false);
                }}>
                  Create Course
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        <Card className="col-span-1 md:col-span-2 lg:col-span-1 xl:col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Courses</p>
                <p className="text-2xl font-bold">{dashboardStats.totalCourses}</p>
              </div>
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Students</p>
                <p className="text-2xl font-bold text-blue-600">{dashboardStats.activeStudents.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Instructors</p>
                <p className="text-2xl font-bold text-green-600">{dashboardStats.instructors}</p>
              </div>
              <GraduationCap className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completion Rate</p>
                <p className="text-2xl font-bold text-purple-600">{dashboardStats.completionRate}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Lessons</p>
                <p className="text-2xl font-bold text-orange-600">{dashboardStats.totalLessons}</p>
              </div>
              <FileText className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold text-yellow-600">{dashboardStats.avgRating}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-lg font-bold text-green-600">${dashboardStats.monthlyRevenue.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Monthly Revenue</p>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 hover-scale">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-lg font-bold text-blue-600">{dashboardStats.newEnrollments}</p>
              <p className="text-xs text-muted-foreground">New Enrollments</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Management Interface */}
      <Card className="bg-gradient-to-br from-background to-secondary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            LMS Management Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="courses" className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="courses" className="gap-2">
                <BookOpen className="h-4 w-4" />
                Courses
              </TabsTrigger>
              <TabsTrigger value="instructors" className="gap-2">
                <GraduationCap className="h-4 w-4" />
                Instructors
              </TabsTrigger>
              <TabsTrigger value="students" className="gap-2">
                <Users className="h-4 w-4" />
                Students
              </TabsTrigger>
              <TabsTrigger value="content" className="gap-2">
                <FileText className="h-4 w-4" />
                Content
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Courses Management */}
            <TabsContent value="courses" className="space-y-4">
              <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search courses..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Programming">Programming</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                      <SelectItem value="Marketing">Marketing</SelectItem>
                      <SelectItem value="Security">Security</SelectItem>
                      <SelectItem value="Data Science">Data Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("Export")}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleBulkAction("Archive")}>
                    Archive Selected
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Card key={course.id} className="hover-scale group cursor-pointer border-2 border-transparent hover:border-primary/20 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                            {course.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
                        </div>
                        <Badge variant={getStatusBadge(course.status)} className="ml-2">
                          {course.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{course.students} students</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{course.lessons} lessons</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Course Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">${course.price}</span>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => handleAction("View", course.id, course.title)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Edit", course.id, course.title)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Delete", course.id, course.title)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Instructors Management */}
            <TabsContent value="instructors" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Instructor Management</h3>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Instructor
                </Button>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Instructor</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Courses</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {instructorsData.map((instructor) => (
                    <TableRow key={instructor.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <p className="font-medium">{instructor.name}</p>
                          <p className="text-sm text-muted-foreground">{instructor.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{instructor.department}</TableCell>
                      <TableCell>{instructor.courses}</TableCell>
                      <TableCell>{instructor.students}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{instructor.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(instructor.status)}>
                          {instructor.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => handleAction("View", instructor.id, instructor.name)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Edit", instructor.id, instructor.name)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Message", instructor.id, instructor.name)}>
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Students Management */}
            <TabsContent value="students" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Student Management</h3>
                <div className="flex gap-2">
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export Students
                  </Button>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Student
                  </Button>
                </div>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Enrolled Courses</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentsData.map((student) => (
                    <TableRow key={student.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{student.courses}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={student.progress} className="h-2 w-20" />
                          <span className="text-sm">{student.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">{student.currentGrade}</Badge>
                      </TableCell>
                      <TableCell>{student.joinDate}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(student.status)}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => handleAction("View", student.id, student.name)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Edit", student.id, student.name)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAction("Message", student.id, student.name)}>
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Content Management */}
            <TabsContent value="content" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="hover-scale cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Video className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Video Library</h3>
                    <p className="text-sm text-muted-foreground mb-4">Manage course videos and lectures</p>
                    <Button variant="outline" size="sm">Manage Videos</Button>
                  </CardContent>
                </Card>
                
                <Card className="hover-scale cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Documents</h3>
                    <p className="text-sm text-muted-foreground mb-4">Course materials and resources</p>
                    <Button variant="outline" size="sm">Manage Docs</Button>
                  </CardContent>
                </Card>
                
                <Card className="hover-scale cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Image className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Media Assets</h3>
                    <p className="text-sm text-muted-foreground mb-4">Images, graphics, and media files</p>
                    <Button variant="outline" size="sm">Manage Media</Button>
                  </CardContent>
                </Card>
                
                <Card className="hover-scale cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Certificates</h3>
                    <p className="text-sm text-muted-foreground mb-4">Course completion certificates</p>
                    <Button variant="outline" size="sm">Manage Certs</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics */}
            <TabsContent value="analytics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Course Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Completion Rate</span>
                        <span className="font-semibold">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Engagement Rate</span>
                        <span className="font-semibold">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Revenue Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-green-600">$156,780</div>
                      <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>+12.5% from last month</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">User Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-blue-600">2,847</div>
                      <p className="text-sm text-muted-foreground">Active Students</p>
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>+324 new this month</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Settings */}
            <TabsContent value="settings" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Platform Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Course Auto-Approval</Label>
                        <p className="text-sm text-muted-foreground">Automatically approve new courses</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Send email updates to users</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Public Course Catalog</Label>
                        <p className="text-sm text-muted-foreground">Allow public browsing</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">Require 2FA for instructors</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>IP Restrictions</Label>
                        <p className="text-sm text-muted-foreground">Restrict access by IP</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Content Protection</Label>
                        <p className="text-sm text-muted-foreground">Prevent downloading</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}