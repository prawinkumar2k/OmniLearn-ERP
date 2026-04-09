import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { DollarSign, CreditCard, Download, FileText, Eye, Send, Calendar, Search, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdmissionsFees() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");

  const feesData = [
    {
      id: "FEE001",
      studentName: "Alice Johnson",
      applicationId: "APP2024001",
      grade: "Grade 6",
      admissionFee: 500,
      tuitionFee: 2500,
      labFee: 200,
      libraryFee: 100,
      activityFee: 150,
      totalFee: 3450,
      paidAmount: 3450,
      pendingAmount: 0,
      paymentStatus: "paid",
      paymentMethod: "Credit Card",
      transactionId: "TXN001",
      paymentDate: "2024-01-20",
      dueDate: "2024-01-30",
      installments: [
        { id: 1, amount: 1725, dueDate: "2024-01-30", status: "paid", paidDate: "2024-01-20" },
        { id: 2, amount: 1725, dueDate: "2024-02-28", status: "paid", paidDate: "2024-01-20" }
      ],
      scholarshipAmount: 0,
      discountAmount: 0,
      parentEmail: "alice.parent@email.com",
      parentPhone: "+1234567890"
    },
    {
      id: "FEE002",
      studentName: "Bob Wilson",
      applicationId: "APP2024002",
      grade: "Grade 7",
      admissionFee: 500,
      tuitionFee: 2800,
      labFee: 250,
      libraryFee: 100,
      activityFee: 150,
      totalFee: 3800,
      paidAmount: 1900,
      pendingAmount: 1900,
      paymentStatus: "partial",
      paymentMethod: "Bank Transfer",
      transactionId: "TXN002",
      paymentDate: "2024-01-25",
      dueDate: "2024-02-15",
      installments: [
        { id: 1, amount: 1900, dueDate: "2024-01-30", status: "paid", paidDate: "2024-01-25" },
        { id: 2, amount: 1900, dueDate: "2024-02-28", status: "pending", paidDate: null }
      ],
      scholarshipAmount: 0,
      discountAmount: 0,
      parentEmail: "bob.parent@email.com",
      parentPhone: "+1234567891"
    },
    {
      id: "FEE003",
      studentName: "Carol Davis",
      applicationId: "APP2024003",
      grade: "Grade 5",
      admissionFee: 500,
      tuitionFee: 2200,
      labFee: 150,
      libraryFee: 100,
      activityFee: 150,
      totalFee: 3100,
      paidAmount: 0,
      pendingAmount: 3100,
      paymentStatus: "pending",
      paymentMethod: null,
      transactionId: null,
      paymentDate: null,
      dueDate: "2024-02-10",
      installments: [
        { id: 1, amount: 1550, dueDate: "2024-02-10", status: "overdue", paidDate: null },
        { id: 2, amount: 1550, dueDate: "2024-03-10", status: "pending", paidDate: null }
      ],
      scholarshipAmount: 500,
      discountAmount: 200,
      parentEmail: "carol.parent@email.com",
      parentPhone: "+1234567892"
    },
    {
      id: "FEE004",
      studentName: "David Miller",
      applicationId: "APP2024004",
      grade: "Grade 8",
      admissionFee: 500,
      tuitionFee: 3000,
      labFee: 300,
      libraryFee: 100,
      activityFee: 200,
      totalFee: 4100,
      paidAmount: 2050,
      pendingAmount: 2050,
      paymentStatus: "partial",
      paymentMethod: "Online Payment",
      transactionId: "TXN004",
      paymentDate: "2024-01-28",
      dueDate: "2024-02-20",
      installments: [
        { id: 1, amount: 2050, dueDate: "2024-01-31", status: "paid", paidDate: "2024-01-28" },
        { id: 2, amount: 2050, dueDate: "2024-02-29", status: "pending", paidDate: null }
      ],
      scholarshipAmount: 0,
      discountAmount: 0,
      parentEmail: "david.parent@email.com",
      parentPhone: "+1234567893"
    },
    {
      id: "FEE005",
      studentName: "Eva Brown",
      applicationId: "APP2024005",
      grade: "Grade 9",
      admissionFee: 500,
      tuitionFee: 3200,
      labFee: 350,
      libraryFee: 150,
      activityFee: 200,
      totalFee: 4400,
      paidAmount: 0,
      pendingAmount: 4400,
      paymentStatus: "overdue",
      paymentMethod: null,
      transactionId: null,
      paymentDate: null,
      dueDate: "2024-01-25",
      installments: [
        { id: 1, amount: 2200, dueDate: "2024-01-25", status: "overdue", paidDate: null },
        { id: 2, amount: 2200, dueDate: "2024-02-25", status: "pending", paidDate: null }
      ],
      scholarshipAmount: 1000,
      discountAmount: 0,
      parentEmail: "eva.parent@email.com",
      parentPhone: "+1234567894"
    }
  ];

  const filteredFees = feesData.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.applicationId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || !statusFilter || fee.paymentStatus === statusFilter;
    const matchesGrade = gradeFilter === "all" || !gradeFilter || fee.grade === gradeFilter;
    return matchesSearch && matchesStatus && matchesGrade;
  });

  const getStatusBadge = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      paid: "default",
      partial: "secondary",
      pending: "outline",
      overdue: "destructive"
    };
    return variants[status] || "secondary";
  };

  const getInstallmentStatusBadge = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      paid: "default",
      pending: "secondary",
      overdue: "destructive"
    };
    return variants[status] || "secondary";
  };

  const calculatePaymentProgress = (paidAmount: number, totalFee: number) => {
    return (paidAmount / totalFee) * 100;
  };

  const handlePaymentAction = (action: string, feeId: string, studentName: string) => {
    toast({
      title: `${action} Payment`,
      description: `Payment ${action.toLowerCase()} for ${studentName}.`,
    });
  };

  const handleBulkAction = (action: string) => {
    toast({
      title: `Bulk ${action}`,
      description: `${action} has been processed for selected payments.`,
    });
  };

  const stats = {
    total: feesData.length,
    paid: feesData.filter(f => f.paymentStatus === "paid").length,
    partial: feesData.filter(f => f.paymentStatus === "partial").length,
    pending: feesData.filter(f => f.paymentStatus === "pending").length,
    overdue: feesData.filter(f => f.paymentStatus === "overdue").length,
    totalRevenue: feesData.reduce((sum, f) => sum + f.paidAmount, 0),
    pendingRevenue: feesData.reduce((sum, f) => sum + f.pendingAmount, 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admission Fees Management</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Send className="h-4 w-4 mr-2" />
            Send Reminders
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Paid</p>
                <p className="text-2xl font-bold text-green-600">{stats.paid}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Partial</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.partial}</p>
              </div>
              <CreditCard className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-blue-600">{stats.pending}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-lg font-bold text-green-600">${stats.totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Revenue Collected</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-lg font-bold text-red-600">${stats.pendingRevenue.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Pending Revenue</p>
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
                  placeholder="Search by student name or application ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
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
          </div>
        </CardContent>
      </Card>

      {/* Fees List */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Details ({filteredFees.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="installments">Installments</TabsTrigger>
              <TabsTrigger value="detailed">Detailed View</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Total Fee</TableHead>
                    <TableHead>Paid Amount</TableHead>
                    <TableHead>Pending</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFees.map((fee) => (
                    <TableRow key={fee.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{fee.studentName}</p>
                          <p className="text-xs text-muted-foreground">{fee.applicationId}</p>
                        </div>
                      </TableCell>
                      <TableCell>{fee.grade}</TableCell>
                      <TableCell>${fee.totalFee.toLocaleString()}</TableCell>
                      <TableCell className="text-green-600 font-medium">
                        ${fee.paidAmount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-red-600 font-medium">
                        ${fee.pendingAmount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={calculatePaymentProgress(fee.paidAmount, fee.totalFee)} className="h-2" />
                          <p className="text-xs text-muted-foreground">
                            {Math.round(calculatePaymentProgress(fee.paidAmount, fee.totalFee))}%
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(fee.paymentStatus)}>
                          {fee.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>{fee.dueDate}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePaymentAction("View", fee.id, fee.studentName)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePaymentAction("Download", fee.id, fee.studentName)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          {fee.paymentStatus !== "paid" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePaymentAction("Remind", fee.id, fee.studentName)}
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="installments">
              <div className="space-y-6">
                {filteredFees.map((fee) => (
                  <Card key={fee.id}>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="text-lg">{fee.studentName}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {fee.applicationId} • {fee.grade} • Total: ${fee.totalFee.toLocaleString()}
                          </p>
                        </div>
                        <Badge variant={getStatusBadge(fee.paymentStatus)}>
                          {fee.paymentStatus}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-3">
                        {fee.installments.map((installment) => (
                          <div key={installment.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <Badge variant={getInstallmentStatusBadge(installment.status)}>
                                Installment {installment.id}
                              </Badge>
                              <div>
                                <p className="font-medium">${installment.amount.toLocaleString()}</p>
                                <p className="text-xs text-muted-foreground">
                                  Due: {installment.dueDate}
                                  {installment.paidDate && ` • Paid: ${installment.paidDate}`}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              {installment.status === "pending" && (
                                <Button
                                  variant="default"
                                  size="sm"
                                  onClick={() => handlePaymentAction("Mark Paid", fee.id, fee.studentName)}
                                >
                                  Mark as Paid
                                </Button>
                              )}
                              {installment.status === "overdue" && (
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handlePaymentAction("Send Reminder", fee.id, fee.studentName)}
                                >
                                  <Send className="h-4 w-4 mr-2" />
                                  Send Reminder
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="detailed">
              <div className="space-y-6">
                {filteredFees.map((fee) => (
                  <Card key={fee.id}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>{fee.studentName}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {fee.applicationId} • {fee.grade}
                          </p>
                        </div>
                        <Badge variant={getStatusBadge(fee.paymentStatus)}>
                          {fee.paymentStatus}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">Fee Breakdown</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Admission Fee:</span>
                              <span>${fee.admissionFee}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Tuition Fee:</span>
                              <span>${fee.tuitionFee}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Lab Fee:</span>
                              <span>${fee.labFee}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Library Fee:</span>
                              <span>${fee.libraryFee}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Activity Fee:</span>
                              <span>${fee.activityFee}</span>
                            </div>
                            {fee.scholarshipAmount > 0 && (
                              <div className="flex justify-between text-green-600">
                                <span>Scholarship:</span>
                                <span>-${fee.scholarshipAmount}</span>
                              </div>
                            )}
                            {fee.discountAmount > 0 && (
                              <div className="flex justify-between text-green-600">
                                <span>Discount:</span>
                                <span>-${fee.discountAmount}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-semibold border-t pt-1">
                              <span>Total:</span>
                              <span>${fee.totalFee}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Payment Details</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Paid Amount:</span>
                              <span className="text-green-600 font-medium">${fee.paidAmount}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Pending Amount:</span>
                              <span className="text-red-600 font-medium">${fee.pendingAmount}</span>
                            </div>
                            {fee.paymentMethod && (
                              <div className="flex justify-between">
                                <span>Payment Method:</span>
                                <span>{fee.paymentMethod}</span>
                              </div>
                            )}
                            {fee.transactionId && (
                              <div className="flex justify-between">
                                <span>Transaction ID:</span>
                                <span className="font-mono text-xs">{fee.transactionId}</span>
                              </div>
                            )}
                            {fee.paymentDate && (
                              <div className="flex justify-between">
                                <span>Payment Date:</span>
                                <span>{fee.paymentDate}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span>Due Date:</span>
                              <span className={fee.paymentStatus === "overdue" ? "text-red-600" : ""}>{fee.dueDate}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2">Contact Information</h4>
                          <div className="space-y-1 text-sm">
                            <div>
                              <span className="text-muted-foreground">Email:</span>
                              <p className="break-all">{fee.parentEmail}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Phone:</span>
                              <p>{fee.parentPhone}</p>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePaymentAction("Email Receipt", fee.id, fee.studentName)}
                            >
                              <Send className="h-4 w-4 mr-2" />
                              Email Receipt
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePaymentAction("Download Invoice", fee.id, fee.studentName)}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Invoice
                            </Button>
                          </div>
                        </div>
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