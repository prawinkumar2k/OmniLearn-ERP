import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarDays, Clock, MapPin, Download, Eye, User, IdCard, QrCode, Printer, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock hall tickets data
const hallTickets = [
  {
    id: "HT-2024-001",
    examId: "EXAM-001",
    subject: "Mathematics",
    code: "MATH101",
    examDate: "2024-05-15",
    examTime: "09:00 AM - 12:00 PM",
    venue: "Hall A-101, Academic Block A",
    seatNumber: "A-15",
    rollNumber: "2024CS001",
    studentName: "John Doe",
    examType: "Mid Term",
    semester: "Spring 2024",
    instructions: [
      "Bring calculator and drawing instruments",
      "Report 30 minutes before exam time",
      "Carry valid ID proof",
      "Mobile phones not allowed"
    ],
    status: "available",
    downloadCount: 0,
    generatedOn: "2024-05-01",
    qrCode: "QR-MATH101-2024CS001"
  },
  {
    id: "HT-2024-002",
    examId: "EXAM-002",
    subject: "Physics",
    code: "PHY101",
    examDate: "2024-05-17",
    examTime: "02:00 PM - 05:00 PM",
    venue: "Hall B-205, Science Block B",
    seatNumber: "B-22",
    rollNumber: "2024CS001",
    studentName: "John Doe",
    examType: "Mid Term",
    semester: "Spring 2024",
    instructions: [
      "Formula sheet will be provided",
      "Report 30 minutes before exam time",
      "Carry valid ID proof",
      "No electronic devices allowed"
    ],
    status: "available",
    downloadCount: 2,
    generatedOn: "2024-05-03",
    qrCode: "QR-PHY101-2024CS001"
  },
  {
    id: "HT-2024-003",
    examId: "EXAM-003",
    subject: "Chemistry",
    code: "CHEM101",
    examDate: "2024-05-20",
    examTime: "10:00 AM - 01:00 PM",
    venue: "Lab Complex C-301, Science Block C",
    seatNumber: "Station-08",
    rollNumber: "2024CS001",
    studentName: "John Doe",
    examType: "Practical",
    semester: "Spring 2024",
    instructions: [
      "Lab coat and safety goggles mandatory",
      "Report 15 minutes before exam time",
      "Carry valid ID proof",
      "Follow all safety protocols"
    ],
    status: "available",
    downloadCount: 1,
    generatedOn: "2024-05-05",
    qrCode: "QR-CHEM101-2024CS001"
  },
  {
    id: "HT-2024-004",
    examId: "EXAM-004",
    subject: "Computer Science",
    code: "CS101",
    examDate: "2024-05-22",
    examTime: "09:00 AM - 11:00 AM",
    venue: "Computer Lab D-101, Technology Block D",
    seatNumber: "System-12",
    rollNumber: "2024CS001",
    studentName: "John Doe",
    examType: "Practical",
    semester: "Spring 2024",
    instructions: [
      "Programming environment pre-configured",
      "Report 20 minutes before exam time",
      "Carry valid ID proof",
      "Save work frequently"
    ],
    status: "pending",
    downloadCount: 0,
    generatedOn: null,
    qrCode: null
  },
  {
    id: "HT-2024-005",
    examId: "EXAM-005",
    subject: "English Literature",
    code: "ENG101",
    examDate: "2024-05-25",
    examTime: "02:00 PM - 05:00 PM",
    venue: "Hall A-203, Academic Block A",
    seatNumber: "A-30",
    rollNumber: "2024CS001",
    studentName: "John Doe",
    examType: "Final",
    semester: "Spring 2024",
    instructions: [
      "Reference books not allowed",
      "Report 30 minutes before exam time",
      "Carry valid ID proof",
      "Write clearly and legibly"
    ],
    status: "pending",
    downloadCount: 0,
    generatedOn: null,
    qrCode: null
  }
];

const ticketStats = {
  total: 5,
  available: 3,
  pending: 2,
  downloaded: 3
};

export default function ExamsTickets() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const { toast } = useToast();

  const filteredTickets = hallTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-800 border-green-300";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "expired": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getExamTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "mid term": return "bg-orange-100 text-orange-800 border-orange-300";
      case "final": return "bg-red-100 text-red-800 border-red-300";
      case "practical": return "bg-purple-100 text-purple-800 border-purple-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleDownloadTicket = (ticketId: string) => {
    const ticket = hallTickets.find(t => t.id === ticketId);
    if (ticket && ticket.status === "available") {
      toast({
        title: "Hall Ticket Downloaded",
        description: `Hall ticket for ${ticket.subject} has been downloaded successfully.`,
      });
      // Increment download count in real implementation
    } else {
      toast({
        title: "Download Failed",
        description: "This hall ticket is not yet available for download.",
        variant: "destructive"
      });
    }
  };

  const handlePrintTicket = (ticketId: string) => {
    const ticket = hallTickets.find(t => t.id === ticketId);
    if (ticket && ticket.status === "available") {
      toast({
        title: "Print Job Sent",
        description: `Hall ticket for ${ticket.subject} sent to printer.`,
      });
    }
  };

  const handlePreviewTicket = (ticket: any) => {
    setSelectedTicket(ticket);
  };

  const isExamSoon = (examDate: string) => {
    const today = new Date();
    const exam = new Date(examDate);
    const diffTime = exam.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hall Tickets</h1>
          <p className="text-muted-foreground mt-2">Download and manage your examination hall tickets</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Download All
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Tickets</p>
                <p className="text-2xl font-bold text-blue-800">{ticketStats.total}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <IdCard className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Available</p>
                <p className="text-2xl font-bold text-green-800">{ticketStats.available}</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <Download className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-800">{ticketStats.pending}</p>
              </div>
              <div className="p-3 bg-yellow-200 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Downloaded</p>
                <p className="text-2xl font-bold text-purple-800">{ticketStats.downloaded}</p>
              </div>
              <div className="p-3 bg-purple-200 rounded-full">
                <Printer className="h-6 w-6 text-purple-600" />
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
            Filter Tickets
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
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Hall Tickets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className={`hover:shadow-lg transition-shadow ${
            isExamSoon(ticket.examDate) ? 'border-orange-300 bg-orange-50' : ''
          }`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{ticket.subject}</CardTitle>
                  <CardDescription className="font-mono">{ticket.code}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getExamTypeColor(ticket.examType)}>
                    {ticket.examType}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(ticket.status)}>
                    {ticket.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarDays className="h-4 w-4 text-blue-600" />
                  <span>{new Date(ticket.examDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span>{ticket.examTime}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-red-600" />
                  <span>{ticket.venue}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-purple-600" />
                  <span>Seat: {ticket.seatNumber}</span>
                </div>
              </div>

              <div className="bg-muted/50 p-3 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Student Information</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p><span className="font-medium">Roll Number:</span> {ticket.rollNumber}</p>
                  <p><span className="font-medium">Name:</span> {ticket.studentName}</p>
                  {ticket.generatedOn && (
                    <p><span className="font-medium">Generated On:</span> {new Date(ticket.generatedOn).toLocaleDateString()}</p>
                  )}
                  {ticket.downloadCount > 0 && (
                    <p><span className="font-medium">Downloads:</span> {ticket.downloadCount}</p>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                {ticket.status === "available" ? (
                  <>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => handleDownloadTicket(ticket.id)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handlePreviewTicket(ticket)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handlePrintTicket(ticket.id)}
                    >
                      <Printer className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <Button variant="secondary" size="sm" className="flex-1" disabled>
                    <Clock className="h-4 w-4 mr-2" />
                    Pending Generation
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Hall Ticket Preview Dialog */}
      <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Hall Ticket Preview</DialogTitle>
            <DialogDescription>Preview of your examination hall ticket</DialogDescription>
          </DialogHeader>
          {selectedTicket && (
            <div className="border-2 border-dashed border-gray-300 p-6 space-y-4 bg-white">
              <div className="text-center border-b pb-4">
                <h2 className="text-xl font-bold">University Name</h2>
                <p className="text-sm text-muted-foreground">Examination Hall Ticket</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Roll Number:</p>
                  <p className="font-mono">{selectedTicket.rollNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Student Name:</p>
                  <p>{selectedTicket.studentName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Subject:</p>
                  <p>{selectedTicket.subject} ({selectedTicket.code})</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Exam Type:</p>
                  <p>{selectedTicket.examType}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Date & Time:</p>
                  <p>{new Date(selectedTicket.examDate).toLocaleDateString()}</p>
                  <p className="text-sm text-muted-foreground">{selectedTicket.examTime}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Venue:</p>
                  <p>{selectedTicket.venue}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Seat Number:</p>
                  <p className="font-semibold">{selectedTicket.seatNumber}</p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="p-4 border border-gray-300 rounded">
                    <QrCode className="h-12 w-12" />
                    <p className="text-xs mt-1 text-center">QR Code</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Instructions:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  {selectedTicket.instructions.map((instruction: string, index: number) => (
                    <li key={index}>• {instruction}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setSelectedTicket(null)} variant="outline">Close</Button>
            <Button onClick={() => handleDownloadTicket(selectedTicket?.id)}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {filteredTickets.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <IdCard className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Hall Tickets Found</h3>
            <p className="text-muted-foreground text-center">
              No hall tickets match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}