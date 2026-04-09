import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Award, BookOpen, Download, Eye, Search, Filter, Medal, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock exam results data
const examResults = [
  {
    id: "RESULT-001",
    subject: "Mathematics",
    code: "MATH101",
    examType: "Mid Term",
    semester: "Spring 2024",
    examDate: "2024-04-15",
    resultDate: "2024-04-25",
    totalMarks: 100,
    obtainedMarks: 87,
    grade: "A",
    gpa: 3.7,
    percentage: 87,
    rank: 5,
    totalStudents: 45,
    instructor: "Dr. Sarah Johnson",
    status: "published",
    breakdown: {
      theory: { total: 70, obtained: 62 },
      practical: { total: 30, obtained: 25 }
    }
  },
  {
    id: "RESULT-002",
    subject: "Physics",
    code: "PHY101",
    examType: "Mid Term",
    semester: "Spring 2024",
    examDate: "2024-04-17",
    resultDate: "2024-04-27",
    totalMarks: 100,
    obtainedMarks: 92,
    grade: "A+",
    gpa: 4.0,
    percentage: 92,
    rank: 2,
    totalStudents: 48,
    instructor: "Prof. Michael Chen",
    status: "published",
    breakdown: {
      theory: { total: 70, obtained: 65 },
      practical: { total: 30, obtained: 27 }
    }
  },
  {
    id: "RESULT-003",
    subject: "Chemistry",
    code: "CHEM101",
    examType: "Practical",
    semester: "Spring 2024",
    examDate: "2024-04-20",
    resultDate: "2024-04-28",
    totalMarks: 50,
    obtainedMarks: 43,
    grade: "A",
    gpa: 3.6,
    percentage: 86,
    rank: 8,
    totalStudents: 42,
    instructor: "Dr. Emily Rodriguez",
    status: "published",
    breakdown: {
      practical: { total: 50, obtained: 43 }
    }
  },
  {
    id: "RESULT-004",
    subject: "Computer Science",
    code: "CS101",
    examType: "Practical",
    semester: "Spring 2024",
    examDate: "2024-04-22",
    resultDate: "2024-05-01",
    totalMarks: 75,
    obtainedMarks: 68,
    grade: "A",
    gpa: 3.5,
    percentage: 90.7,
    rank: 3,
    totalStudents: 40,
    instructor: "Prof. David Park",
    status: "published",
    breakdown: {
      practical: { total: 75, obtained: 68 }
    }
  },
  {
    id: "RESULT-005",
    subject: "English Literature",
    code: "ENG101",
    examType: "Final",
    semester: "Spring 2024",
    examDate: "2024-04-25",
    resultDate: "pending",
    totalMarks: 100,
    obtainedMarks: null,
    grade: null,
    gpa: null,
    percentage: null,
    rank: null,
    totalStudents: 50,
    instructor: "Dr. Lisa Thompson",
    status: "pending",
    breakdown: null
  }
];

const overallStats = {
  cgpa: 3.7,
  totalCredits: 18,
  completedCredits: 15,
  averagePercentage: 88.9,
  totalSubjects: 5,
  passedSubjects: 4,
  pendingResults: 1
};

const chartData = examResults
  .filter(result => result.percentage !== null)
  .map(result => ({
    subject: result.code,
    percentage: result.percentage,
    grade: result.grade
  }));

const gradeDistribution = [
  { name: 'A+', value: 1, color: '#10B981' },
  { name: 'A', value: 3, color: '#3B82F6' },
  { name: 'B+', value: 0, color: '#F59E0B' },
  { name: 'B', value: 0, color: '#EF4444' }
];

export default function ExamsResults() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [semesterFilter, setSemesterFilter] = useState<string>("all");
  const { toast } = useToast();

  const filteredResults = examResults.filter(result => {
    const matchesSearch = result.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || result.status === statusFilter;
    const matchesSemester = semesterFilter === "all" || result.semester === semesterFilter;
    return matchesSearch && matchesStatus && matchesSemester;
  });

  const getGradeColor = (grade: string | null) => {
    switch (grade) {
      case "A+": return "bg-green-100 text-green-800 border-green-300";
      case "A": return "bg-blue-100 text-blue-800 border-blue-300";
      case "B+": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "B": return "bg-orange-100 text-orange-800 border-orange-300";
      case "C": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800 border-green-300";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "withheld": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleDownloadResult = (resultId: string) => {
    toast({
      title: "Result Downloaded",
      description: `Result certificate for ${resultId} has been downloaded.`,
    });
  };

  const handleViewDetailedResult = (resultId: string) => {
    toast({
      title: "Detailed Result",
      description: `Opening detailed result for ${resultId}.`,
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exam Results</h1>
          <p className="text-muted-foreground mt-2">Track your academic performance and results</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Download Transcript
        </Button>
      </div>

      {/* Overall Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">CGPA</p>
                <p className="text-2xl font-bold text-blue-800">{overallStats.cgpa}</p>
                <p className="text-xs text-blue-600">out of 4.0</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Average %</p>
                <p className="text-2xl font-bold text-green-800">{overallStats.averagePercentage}%</p>
                <p className="text-xs text-green-600">across all subjects</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Credits</p>
                <p className="text-2xl font-bold text-purple-800">{overallStats.completedCredits}/{overallStats.totalCredits}</p>
                <Progress value={(overallStats.completedCredits / overallStats.totalCredits) * 100} className="mt-2" />
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Subjects</p>
                <p className="text-2xl font-bold text-orange-800">{overallStats.passedSubjects}/{overallStats.totalSubjects}</p>
                <p className="text-xs text-orange-600">completed</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-full">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Analytics */}
      <Tabs defaultValue="chart" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="chart">Performance Chart</TabsTrigger>
          <TabsTrigger value="distribution">Grade Distribution</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chart">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Performance</CardTitle>
              <CardDescription>Your percentage scores across different subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="distribution">
          <Card>
            <CardHeader>
              <CardTitle>Grade Distribution</CardTitle>
              <CardDescription>Distribution of grades across your subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Results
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="withheld">Withheld</SelectItem>
              </SelectContent>
            </Select>
            <Select value={semesterFilter} onValueChange={setSemesterFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Semesters</SelectItem>
                <SelectItem value="Spring 2024">Spring 2024</SelectItem>
                <SelectItem value="Fall 2023">Fall 2023</SelectItem>
                <SelectItem value="Spring 2023">Spring 2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredResults.map((result) => (
          <Card key={result.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{result.subject}</CardTitle>
                  <CardDescription className="font-mono">{result.code}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {result.grade && (
                    <Badge variant="outline" className={getGradeColor(result.grade)}>
                      {result.grade}
                    </Badge>
                  )}
                  <Badge variant="outline" className={getStatusColor(result.status)}>
                    {result.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.status === "published" ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-800">{result.obtainedMarks}/{result.totalMarks}</p>
                      <p className="text-sm text-blue-600">Marks Obtained</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-800">{result.percentage}%</p>
                      <p className="text-sm text-green-600">Percentage</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">GPA</p>
                      <p className="font-semibold">{result.gpa}/4.0</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Rank</p>
                      <p className="font-semibold">{result.rank}/{result.totalStudents}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Exam Type</p>
                      <p className="font-semibold">{result.examType}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Result Date</p>
                      <p className="font-semibold">{new Date(result.resultDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {result.breakdown && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <h4 className="font-medium text-sm mb-2">Score Breakdown</h4>
                      <div className="space-y-2">
                        {result.breakdown.theory && (
                          <div className="flex justify-between text-sm">
                            <span>Theory</span>
                            <span className="font-medium">{result.breakdown.theory.obtained}/{result.breakdown.theory.total}</span>
                          </div>
                        )}
                        {result.breakdown.practical && (
                          <div className="flex justify-between text-sm">
                            <span>Practical</span>
                            <span className="font-medium">{result.breakdown.practical.obtained}/{result.breakdown.practical.total}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleViewDetailedResult(result.id)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleDownloadResult(result.id)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="p-4 bg-yellow-50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Medal className="h-8 w-8 text-yellow-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Result Pending</h3>
                  <p className="text-sm text-muted-foreground">
                    Your result for this exam is being processed and will be available soon.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Exam Date: {new Date(result.examDate).toLocaleDateString()}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResults.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Award className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Results Found</h3>
            <p className="text-muted-foreground text-center">
              No exam results match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}