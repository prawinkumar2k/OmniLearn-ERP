import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { UserCheck, UserX, Star, Filter, Download, Mail, Phone, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdmissionsShortlist() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);

  const candidatesData = [
    {
      id: "CAND001",
      name: "Alice Johnson",
      applicationId: "APP2024001",
      grade: "Grade 6",
      age: 11,
      previousSchool: "Greenwood Elementary",
      testScore: 95,
      interviewScore: 88,
      overallScore: 91.5,
      status: "shortlisted",
      appliedDate: "2024-01-15",
      testDate: "2024-01-20",
      interviewDate: "2024-01-25",
      parentContact: "+1234567890",
      email: "alice.parent@email.com",
      subjects: ["Mathematics", "Science", "English"],
      extracurricular: ["Piano", "Swimming"],
      remarks: "Excellent academic performance",
      priority: "high"
    },
    {
      id: "CAND002",
      name: "Bob Wilson",
      applicationId: "APP2024002",
      grade: "Grade 7",
      age: 12,
      previousSchool: "Riverside School",
      testScore: 78,
      interviewScore: 82,
      overallScore: 80,
      status: "waitlist",
      appliedDate: "2024-01-16",
      testDate: "2024-01-21",
      interviewDate: "2024-01-26",
      parentContact: "+1234567891",
      email: "bob.parent@email.com",
      subjects: ["Mathematics", "Science", "History"],
      extracurricular: ["Football", "Debate"],
      remarks: "Good potential, needs improvement in English",
      priority: "medium"
    },
    {
      id: "CAND003",
      name: "Carol Davis",
      applicationId: "APP2024003",
      grade: "Grade 5",
      age: 10,
      previousSchool: "Sunshine Academy",
      testScore: 88,
      interviewScore: 90,
      overallScore: 89,
      status: "selected",
      appliedDate: "2024-01-17",
      testDate: "2024-01-22",
      interviewDate: "2024-01-27",
      parentContact: "+1234567892",
      email: "carol.parent@email.com",
      subjects: ["Mathematics", "Arts", "English"],
      extracurricular: ["Dancing", "Art Club"],
      remarks: "Outstanding creative abilities",
      priority: "high"
    },
    {
      id: "CAND004",
      name: "David Miller",
      applicationId: "APP2024004",
      grade: "Grade 8",
      age: 13,
      previousSchool: "Oak Valley School",
      testScore: 72,
      interviewScore: 75,
      overallScore: 73.5,
      status: "rejected",
      appliedDate: "2024-01-18",
      testDate: "2024-01-23",
      interviewDate: "2024-01-28",
      parentContact: "+1234567893",
      email: "david.parent@email.com",
      subjects: ["Mathematics", "Science", "Sports"],
      extracurricular: ["Basketball", "Chess"],
      remarks: "Below admission threshold",
      priority: "low"
    },
    {
      id: "CAND005",
      name: "Eva Brown",
      applicationId: "APP2024005",
      grade: "Grade 9",
      age: 14,
      previousSchool: "Central High",
      testScore: 92,
      interviewScore: 85,
      overallScore: 88.5,
      status: "shortlisted",
      appliedDate: "2024-01-19",
      testDate: "2024-01-24",
      interviewDate: "2024-01-29",
      parentContact: "+1234567894",
      email: "eva.parent@email.com",
      subjects: ["Mathematics", "Physics", "Chemistry"],
      extracurricular: ["Science Club", "Robotics"],
      remarks: "Strong STEM background",
      priority: "high"
    }
  ];

  const filteredCandidates = candidatesData.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.applicationId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === "all" || !gradeFilter || candidate.grade === gradeFilter;
    const matchesStatus = statusFilter === "all" || !statusFilter || candidate.status === statusFilter;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStatusBadge = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      selected: "default",
      shortlisted: "secondary",
      waitlist: "outline",
      rejected: "destructive"
    };
    return variants[status] || "secondary";
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === "high") return <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />;
    if (priority === "medium") return <Star className="h-4 w-4 text-yellow-500" />;
    return null;
  };

  const handleCandidateSelection = (candidateId: string, checked: boolean) => {
    if (checked) {
      setSelectedCandidates([...selectedCandidates, candidateId]);
    } else {
      setSelectedCandidates(selectedCandidates.filter(id => id !== candidateId));
    }
  };

  const handleBulkAction = (action: string) => {
    if (selectedCandidates.length === 0) {
      toast({
        title: "No Selection",
        description: "Please select candidates to perform bulk actions.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: `Bulk ${action}`,
      description: `${action} applied to ${selectedCandidates.length} candidate(s).`,
    });
    setSelectedCandidates([]);
  };

  const handleIndividualAction = (candidateId: string, action: string, candidateName: string) => {
    toast({
      title: `${action} Candidate`,
      description: `${candidateName} has been ${action.toLowerCase()}ed.`,
    });
  };

  const stats = {
    total: candidatesData.length,
    selected: candidatesData.filter(c => c.status === "selected").length,
    shortlisted: candidatesData.filter(c => c.status === "shortlisted").length,
    waitlist: candidatesData.filter(c => c.status === "waitlist").length,
    rejected: candidatesData.filter(c => c.status === "rejected").length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admission Shortlist</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export List
          </Button>
          <Button>
            <Mail className="h-4 w-4 mr-2" />
            Send Notifications
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total Candidates</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{stats.selected}</p>
              <p className="text-sm text-muted-foreground">Selected</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{stats.shortlisted}</p>
              <p className="text-sm text-muted-foreground">Shortlisted</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">{stats.waitlist}</p>
              <p className="text-sm text-muted-foreground">Waitlist</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by Grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                <SelectItem value="Grade 5">Grade 5</SelectItem>
                <SelectItem value="Grade 6">Grade 6</SelectItem>
                <SelectItem value="Grade 7">Grade 7</SelectItem>
                <SelectItem value="Grade 8">Grade 8</SelectItem>
                <SelectItem value="Grade 9">Grade 9</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="selected">Selected</SelectItem>
                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                <SelectItem value="waitlist">Waitlist</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedCandidates.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {selectedCandidates.length} candidate(s) selected
              </p>
              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleBulkAction("Select")}
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  Select All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleBulkAction("Waitlist")}
                >
                  Add to Waitlist
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleBulkAction("Reject")}
                >
                  <UserX className="h-4 w-4 mr-2" />
                  Reject All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Candidates List */}
      <Card>
        <CardHeader>
          <CardTitle>Candidates ({filteredCandidates.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="table" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="table">Table View</TabsTrigger>
              <TabsTrigger value="cards">Card View</TabsTrigger>
            </TabsList>
            <TabsContent value="table">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedCandidates.length === filteredCandidates.length}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCandidates(filteredCandidates.map(c => c.id));
                          } else {
                            setSelectedCandidates([]);
                          }
                        }}
                      />
                    </TableHead>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Test Score</TableHead>
                    <TableHead>Interview</TableHead>
                    <TableHead>Overall</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCandidates.map((candidate) => (
                    <TableRow key={candidate.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedCandidates.includes(candidate.id)}
                          onCheckedChange={(checked) => handleCandidateSelection(candidate.id, checked as boolean)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getPriorityIcon(candidate.priority)}
                          <div>
                            <p className="font-medium">{candidate.name}</p>
                            <p className="text-xs text-muted-foreground">{candidate.applicationId}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{candidate.grade}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span className={candidate.testScore >= 85 ? "text-green-600" : candidate.testScore >= 70 ? "text-yellow-600" : "text-red-600"}>
                            {candidate.testScore}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={candidate.interviewScore >= 85 ? "text-green-600" : candidate.interviewScore >= 70 ? "text-yellow-600" : "text-red-600"}>
                          {candidate.interviewScore}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={candidate.overallScore >= 85 ? "text-green-600 font-bold" : candidate.overallScore >= 70 ? "text-yellow-600 font-bold" : "text-red-600 font-bold"}>
                          {candidate.overallScore}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(candidate.status)}>
                          {candidate.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleIndividualAction(candidate.id, "Select", candidate.name)}
                            disabled={candidate.status === "selected"}
                          >
                            <UserCheck className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleIndividualAction(candidate.id, "Contact", candidate.name)}
                          >
                            <Phone className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="cards">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCandidates.map((candidate) => (
                  <Card key={candidate.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={selectedCandidates.includes(candidate.id)}
                            onCheckedChange={(checked) => handleCandidateSelection(candidate.id, checked as boolean)}
                          />
                          {getPriorityIcon(candidate.priority)}
                          <CardTitle className="text-lg">{candidate.name}</CardTitle>
                        </div>
                        <Badge variant={getStatusBadge(candidate.status)}>
                          {candidate.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{candidate.applicationId} • {candidate.grade}</p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-lg font-bold text-blue-600">{candidate.testScore}%</p>
                          <p className="text-xs text-muted-foreground">Test</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-green-600">{candidate.interviewScore}%</p>
                          <p className="text-xs text-muted-foreground">Interview</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-purple-600">{candidate.overallScore}%</p>
                          <p className="text-xs text-muted-foreground">Overall</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm"><strong>Previous School:</strong> {candidate.previousSchool}</p>
                        <p className="text-sm"><strong>Subjects:</strong> {candidate.subjects.join(", ")}</p>
                        <p className="text-sm"><strong>Activities:</strong> {candidate.extracurricular.join(", ")}</p>
                        <p className="text-sm text-muted-foreground">{candidate.remarks}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="default"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleIndividualAction(candidate.id, "Select", candidate.name)}
                          disabled={candidate.status === "selected"}
                        >
                          <UserCheck className="h-4 w-4 mr-2" />
                          Select
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleIndividualAction(candidate.id, "Contact", candidate.name)}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}