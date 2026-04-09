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
  Check, 
  X,
  Clock,
  UserPlus,
  FileText,
  Calendar,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdmissionsDashboard = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [selectedApplication, setSelectedApplication] = useState(null);

  // Mock admission applications data
  const applications = [
    {
      id: 1,
      applicationId: "APP001",
      studentName: "Alex Johnson",
      parentName: "Michael Johnson",
      email: "michael.johnson@email.com",
      phone: "+1 (555) 123-4567",
      address: "123 Main Street, Springfield, IL 62701",
      dateOfBirth: "2008-03-15",
      gradeApplying: "Grade 9",
      previousSchool: "Springfield Middle School",
      applicationDate: "2024-01-15",
      status: "pending",
      avatar: "/placeholder.svg",
      documents: ["Birth Certificate", "Academic Transcripts", "Medical Records"],
      testScore: 85,
      interviewDate: "2024-02-20",
      interviewStatus: "scheduled",
      admissionFee: 500,
      feeStatus: "paid",
      priority: "high",
      gpa: 3.8,
      extracurriculars: ["Basketball", "Debate Club", "Volunteer Work"],
      emergencyContact: "+1 (555) 123-4568",
      medicalConditions: "None",
      specialRequirements: "None"
    },
    {
      id: 2,
      applicationId: "APP002",
      studentName: "Emma Davis",
      parentName: "Sarah Davis",
      email: "sarah.davis@email.com",
      phone: "+1 (555) 234-5678",
      address: "456 Oak Avenue, Springfield, IL 62702",
      dateOfBirth: "2009-07-22",
      gradeApplying: "Grade 8",
      previousSchool: "Lincoln Elementary",
      applicationDate: "2024-01-20",
      status: "approved",
      avatar: "/placeholder.svg",
      documents: ["Birth Certificate", "Academic Transcripts", "Medical Records", "Recommendation Letter"],
      testScore: 92,
      interviewDate: "2024-02-15",
      interviewStatus: "completed",
      admissionFee: 500,
      feeStatus: "paid",
      priority: "medium",
      gpa: 4.0,
      extracurriculars: ["Science Club", "Art Club", "Piano"],
      emergencyContact: "+1 (555) 234-5679",
      medicalConditions: "Mild Asthma",
      specialRequirements: "Inhaler access"
    },
    {
      id: 3,
      applicationId: "APP003",
      studentName: "Ryan Smith",
      parentName: "David Smith",
      email: "david.smith@email.com",
      phone: "+1 (555) 345-6789",
      address: "789 Pine Street, Springfield, IL 62703",
      dateOfBirth: "2007-11-08",
      gradeApplying: "Grade 10",
      previousSchool: "Central High School",
      applicationDate: "2024-01-25",
      status: "rejected",
      avatar: "/placeholder.svg",
      documents: ["Birth Certificate", "Academic Transcripts"],
      testScore: 65,
      interviewDate: "2024-02-18",
      interviewStatus: "completed",
      admissionFee: 500,
      feeStatus: "pending",
      priority: "low",
      gpa: 2.8,
      extracurriculars: ["Football"],
      emergencyContact: "+1 (555) 345-6790",
      medicalConditions: "None",
      specialRequirements: "None"
    },
    {
      id: 4,
      applicationId: "APP004",
      studentName: "Sophia Wilson",
      parentName: "Lisa Wilson",
      email: "lisa.wilson@email.com",
      phone: "+1 (555) 456-7890",
      address: "321 Elm Drive, Springfield, IL 62704",
      dateOfBirth: "2008-04-12",
      gradeApplying: "Grade 9",
      previousSchool: "Washington Middle School",
      applicationDate: "2024-02-01",
      status: "under_review",
      avatar: "/placeholder.svg",
      documents: ["Birth Certificate", "Academic Transcripts", "Medical Records", "Recommendation Letter"],
      testScore: 88,
      interviewDate: "2024-02-25",
      interviewStatus: "scheduled",
      admissionFee: 500,
      feeStatus: "paid",
      priority: "high",
      gpa: 3.9,
      extracurriculars: ["Tennis", "Math Olympiad", "Community Service"],
      emergencyContact: "+1 (555) 456-7891",
      medicalConditions: "Food Allergies",
      specialRequirements: "Nut-free environment"
    },
    {
      id: 5,
      applicationId: "APP005",
      studentName: "James Thompson",
      parentName: "Robert Thompson",
      email: "robert.thompson@email.com",
      phone: "+1 (555) 567-8901",
      address: "654 Cedar Court, Springfield, IL 62705",
      dateOfBirth: "2009-09-18",
      gradeApplying: "Grade 8",
      previousSchool: "Roosevelt Elementary",
      applicationDate: "2024-02-05",
      status: "waitlisted",
      avatar: "/placeholder.svg",
      documents: ["Birth Certificate", "Academic Transcripts", "Medical Records"],
      testScore: 78,
      interviewDate: "2024-02-22",
      interviewStatus: "completed",
      admissionFee: 500,
      feeStatus: "paid",
      priority: "medium",
      gpa: 3.5,
      extracurriculars: ["Chess Club", "Swimming"],
      emergencyContact: "+1 (555) 567-8902",
      medicalConditions: "None",
      specialRequirements: "None"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'under_review': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'waitlisted': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getInterviewStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.parentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || app.status === selectedStatus;
    const matchesGrade = selectedGrade === "all" || app.gradeApplying === selectedGrade;
    
    return matchesSearch && matchesStatus && matchesGrade;
  });

  const downloadAdmissionsReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      totalApplications: applications.length,
      applicationsData: filteredApplications,
      summary: {
        pending: applications.filter(a => a.status === 'pending').length,
        underReview: applications.filter(a => a.status === 'under_review').length,
        approved: applications.filter(a => a.status === 'approved').length,
        rejected: applications.filter(a => a.status === 'rejected').length,
        waitlisted: applications.filter(a => a.status === 'waitlisted').length,
        averageTestScore: Math.round(applications.reduce((sum, a) => sum + a.testScore, 0) / applications.length),
        totalRevenue: applications.filter(a => a.feeStatus === 'paid').length * 500,
        gradeDistribution: {
          "Grade 8": applications.filter(a => a.gradeApplying === 'Grade 8').length,
          "Grade 9": applications.filter(a => a.gradeApplying === 'Grade 9').length,
          "Grade 10": applications.filter(a => a.gradeApplying === 'Grade 10').length,
          "Grade 11": applications.filter(a => a.gradeApplying === 'Grade 11').length,
          "Grade 12": applications.filter(a => a.gradeApplying === 'Grade 12').length
        }
      }
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'admissions-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Admissions report has been downloaded successfully.",
    });
  };

  const handleApproveApplication = (applicationId) => {
    toast({
      title: "Application Approved",
      description: `Application ${applicationId} has been approved.`,
    });
  };

  const handleRejectApplication = (applicationId) => {
    toast({
      title: "Application Rejected",
      description: `Application ${applicationId} has been rejected.`,
      variant: "destructive"
    });
  };

  const handleScheduleInterview = (applicationId) => {
    toast({
      title: "Interview Scheduled",
      description: `Interview scheduled for application ${applicationId}.`,
    });
  };

  const totalApplications = applications.length;
  const pendingApplications = applications.filter(a => a.status === 'pending').length;
  const approvedApplications = applications.filter(a => a.status === 'approved').length;
  const averageTestScore = Math.round(applications.reduce((sum, a) => sum + a.testScore, 0) / applications.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admissions Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage student applications, interviews, and enrollment process</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={downloadAdmissionsReport} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Application
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Applications</p>
                <p className="text-2xl font-bold">{totalApplications}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold">{pendingApplications}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold">{approvedApplications}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Test Score</p>
                <p className="text-2xl font-bold">{averageTestScore}</p>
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
              <Label htmlFor="search">Search Applications</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by student name, application ID, or parent..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="status-filter">Status Filter</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="waitlisted">Waitlisted</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="grade-filter">Grade Filter</Label>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="Grade 8">Grade 8</SelectItem>
                  <SelectItem value="Grade 9">Grade 9</SelectItem>
                  <SelectItem value="Grade 10">Grade 10</SelectItem>
                  <SelectItem value="Grade 11">Grade 11</SelectItem>
                  <SelectItem value="Grade 12">Grade 12</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredApplications.map(application => (
          <Card key={application.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={application.avatar} alt={application.studentName} />
                    <AvatarFallback>{application.studentName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{application.studentName}</CardTitle>
                    <CardDescription>{application.applicationId} • {application.gradeApplying}</CardDescription>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" onClick={() => setSelectedApplication(application)}>
                      View
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-3">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={application.avatar} alt={application.studentName} />
                          <AvatarFallback>{application.studentName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-2xl font-bold">{application.studentName}</h2>
                          <p className="text-muted-foreground">{application.applicationId} • Applying for {application.gradeApplying}</p>
                        </div>
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="overview" className="mt-4">
                      <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="academic">Academic</TabsTrigger>
                        <TabsTrigger value="personal">Personal</TabsTrigger>
                        <TabsTrigger value="documents">Documents</TabsTrigger>
                        <TabsTrigger value="interview">Interview</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="overview" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Application Status</p>
                              <Badge variant="outline" className={getStatusColor(application.status)}>
                                {application.status.replace('_', ' ')}
                              </Badge>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Priority</p>
                              <Badge variant="outline" className={getPriorityColor(application.priority)}>
                                {application.priority}
                              </Badge>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Application Date</p>
                              <p className="font-semibold">{new Date(application.applicationDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Test Score</p>
                              <p className="font-semibold text-lg">{application.testScore}/100</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">GPA</p>
                              <p className="font-semibold text-lg">{application.gpa}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Fee Status</p>
                              <Badge variant="outline" className={application.feeStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                {application.feeStatus}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Application Progress</span>
                            <span>{application.testScore}%</span>
                          </div>
                          <Progress value={application.testScore} className="h-2" />
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="academic" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Previous School</p>
                            <p className="font-semibold">{application.previousSchool}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Current GPA</p>
                            <p className="font-semibold text-lg">{application.gpa}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Test Score</p>
                            <p className="font-semibold text-lg">{application.testScore}/100</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Grade Applying For</p>
                            <p className="font-semibold">{application.gradeApplying}</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Extracurricular Activities</p>
                          <div className="flex flex-wrap gap-2">
                            {application.extracurriculars.map((activity, index) => (
                              <Badge key={index} variant="secondary">{activity}</Badge>
                            ))}
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="personal" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Date of Birth</p>
                            <p className="font-semibold">{new Date(application.dateOfBirth).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Parent/Guardian</p>
                            <p className="font-semibold">{application.parentName}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{application.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{application.phone}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                          <span className="text-sm">{application.address}</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Emergency Contact</p>
                            <p className="font-semibold">{application.emergencyContact}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Medical Conditions</p>
                            <p className="font-semibold">{application.medicalConditions}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-sm text-muted-foreground">Special Requirements</p>
                            <p className="font-semibold">{application.specialRequirements}</p>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="documents" className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-3">Submitted Documents</p>
                          <div className="space-y-2">
                            {application.documents.map((doc, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span className="font-medium">{doc}</span>
                                </div>
                                <Badge variant="outline" className="bg-green-100 text-green-800">
                                  Verified
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="p-4 bg-muted rounded-lg">
                          <p className="text-sm text-muted-foreground">Document Status</p>
                          <p className="font-semibold text-green-600">All required documents submitted and verified</p>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="interview" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Interview Date</p>
                            <p className="font-semibold">{new Date(application.interviewDate).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Interview Status</p>
                            <Badge variant="outline" className={getInterviewStatusColor(application.interviewStatus)}>
                              {application.interviewStatus}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="p-4 bg-muted rounded-lg">
                          <h4 className="font-semibold mb-2">Interview Notes</h4>
                          <p className="text-sm text-muted-foreground">
                            {application.interviewStatus === 'completed' 
                              ? "Student demonstrated strong academic potential and good communication skills. Recommended for admission."
                              : "Interview scheduled. Please ensure all preparation materials are ready."}
                          </p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Parent:</span>
                <span className="font-medium">{application.parentName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Test Score:</span>
                <span className="font-medium">{application.testScore}/100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant="outline" className={getStatusColor(application.status)}>
                  {application.status.replace('_', ' ')}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Priority:</span>
                <Badge variant="outline" className={getPriorityColor(application.priority)}>
                  {application.priority}
                </Badge>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Application Progress</span>
                  <span>{application.testScore}%</span>
                </div>
                <Progress value={application.testScore} className="h-2" />
              </div>
              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleApproveApplication(application.applicationId)}
                  className="text-green-600 hover:text-green-700 hover:bg-green-50"
                >
                  <Check className="h-4 w-4 mr-1" />
                  Approve
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleRejectApplication(application.applicationId)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <X className="h-4 w-4 mr-1" />
                  Reject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Applications Found</h3>
            <p className="text-muted-foreground">No applications match your current search and filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdmissionsDashboard;