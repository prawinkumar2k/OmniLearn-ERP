import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  Calendar, 
  CreditCard, 
  Download, 
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  PieChart,
  Receipt,
  FileText,
  Wallet,
  Target,
  BarChart3
} from "lucide-react";

const feeStructure = [
  {
    id: 1,
    category: "Tuition Fee",
    amount: 5000,
    paid: 3000,
    dueDate: "2024-03-15",
    status: "partial",
    description: "Academic tuition for Spring 2024 semester",
    installments: [
      { id: 1, amount: 2500, dueDate: "2024-01-15", status: "paid", paidDate: "2024-01-12", method: "Online Banking" },
      { id: 2, amount: 500, dueDate: "2024-02-15", status: "paid", paidDate: "2024-02-10", method: "Credit Card" },
      { id: 3, amount: 2000, dueDate: "2024-03-15", status: "pending", method: null }
    ]
  },
  {
    id: 2,
    category: "Laboratory Fee",
    amount: 800,
    paid: 800,
    dueDate: "2024-02-01",
    status: "paid",
    description: "Science laboratory usage and equipment fees",
    installments: [
      { id: 1, amount: 800, dueDate: "2024-02-01", status: "paid", paidDate: "2024-01-28", method: "Debit Card" }
    ]
  },
  {
    id: 3,
    category: "Library Fee",
    amount: 200,
    paid: 200,
    dueDate: "2024-01-31",
    status: "paid",
    description: "Library access and digital resources subscription",
    installments: [
      { id: 1, amount: 200, dueDate: "2024-01-31", status: "paid", paidDate: "2024-01-25", method: "Online Banking" }
    ]
  },
  {
    id: 4,
    category: "Technology Fee",
    amount: 300,
    paid: 0,
    dueDate: "2024-02-20",
    status: "overdue",
    description: "Campus technology infrastructure and software licenses",
    installments: [
      { id: 1, amount: 300, dueDate: "2024-02-20", status: "overdue", method: null }
    ]
  },
  {
    id: 5,
    category: "Student Activities Fee",
    amount: 150,
    paid: 0,
    dueDate: "2024-02-28",
    status: "pending",
    description: "Student clubs, events, and extracurricular activities",
    installments: [
      { id: 1, amount: 150, dueDate: "2024-02-28", status: "pending", method: null }
    ]
  },
  {
    id: 6,
    category: "Health Insurance",
    amount: 600,
    paid: 0,
    dueDate: "2024-03-01",
    status: "pending",
    description: "Mandatory student health insurance coverage",
    installments: [
      { id: 1, amount: 600, dueDate: "2024-03-01", status: "pending", method: null }
    ]
  }
];

const scholarshipsGrants = [
  {
    id: 1,
    name: "Merit Scholarship",
    amount: 2000,
    status: "active",
    type: "Academic Excellence",
    semester: "Spring 2024",
    description: "Awarded for maintaining GPA above 3.8"
  },
  {
    id: 2,
    name: "Need-Based Grant",
    amount: 1500,
    status: "pending",
    type: "Financial Aid",
    semester: "Spring 2024",
    description: "Financial assistance based on family income"
  }
];

const paymentHistory = [
  {
    id: 1,
    date: "2024-02-10",
    amount: 500,
    category: "Tuition Fee",
    method: "Credit Card",
    status: "completed",
    transactionId: "TXN-240210-001",
    receiptUrl: "#"
  },
  {
    id: 2,
    date: "2024-01-28",
    amount: 800,
    category: "Laboratory Fee",
    method: "Debit Card",
    status: "completed",
    transactionId: "TXN-240128-002",
    receiptUrl: "#"
  },
  {
    id: 3,
    date: "2024-01-25",
    amount: 200,
    category: "Library Fee",
    method: "Online Banking",
    status: "completed",
    transactionId: "TXN-240125-003",
    receiptUrl: "#"
  },
  {
    id: 4,
    date: "2024-01-12",
    amount: 2500,
    category: "Tuition Fee",
    method: "Online Banking",
    status: "completed",
    transactionId: "TXN-240112-004",
    receiptUrl: "#"
  }
];

export default function FeesSummary() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("credit-card");
  const { toast } = useToast();

  const totalFees = feeStructure.reduce((sum, fee) => sum + fee.amount, 0);
  const totalPaid = feeStructure.reduce((sum, fee) => sum + fee.paid, 0);
  const totalOutstanding = totalFees - totalPaid;
  const totalScholarships = scholarshipsGrants.reduce((sum, scholarship) => sum + scholarship.amount, 0);
  const netAmountDue = totalOutstanding - totalScholarships;

  const overdueAmount = feeStructure
    .filter(fee => fee.status === "overdue")
    .reduce((sum, fee) => sum + (fee.amount - fee.paid), 0);

  const paymentProgress = Math.round((totalPaid / totalFees) * 100);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800 border-green-200";
      case "partial": return "bg-orange-100 text-orange-800 border-orange-200";
      case "pending": return "bg-blue-100 text-blue-800 border-blue-200";
      case "overdue": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle className="h-4 w-4" />;
      case "partial": return <Clock className="h-4 w-4" />;
      case "pending": return <Calendar className="h-4 w-4" />;
      case "overdue": return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const handleMakePayment = (feeId: number) => {
    toast({
      title: "Opening Payment Portal",
      description: "Redirecting to secure payment gateway...",
    });
  };

  const handleDownloadReceipt = (transactionId: string) => {
    toast({
      title: "Downloading Receipt",
      description: `Downloading receipt for transaction ${transactionId}...`,
    });
  };

  const handleDownloadStatement = () => {
    toast({
      title: "Generating Statement",
      description: "Preparing your fee statement for download...",
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-green-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">Fee Summary</h1>
            <p className="text-blue-100 text-lg">
              Track your payments and manage outstanding fees
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">${totalPaid.toLocaleString()}</div>
            <div className="text-blue-100">Total Paid</div>
          </div>
        </div>
      </div>

      {/* Financial Overview Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Total Paid</p>
                <p className="text-3xl font-bold text-green-700">${totalPaid.toLocaleString()}</p>
                <p className="text-xs text-green-600 mt-1">{paymentProgress}% completed</p>
              </div>
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Outstanding</p>
                <p className="text-3xl font-bold text-orange-700">${totalOutstanding.toLocaleString()}</p>
                <p className="text-xs text-orange-600 mt-1">Amount remaining</p>
              </div>
              <Clock className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Scholarships</p>
                <p className="text-3xl font-bold text-purple-700">${totalScholarships.toLocaleString()}</p>
                <p className="text-xs text-purple-600 mt-1">Financial aid</p>
              </div>
              <Target className="h-10 w-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className={`bg-gradient-to-br border hover:shadow-xl transition-all ${
          overdueAmount > 0 ? 'from-red-50 to-red-100 border-red-200' : 'from-blue-50 to-blue-100 border-blue-200'
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${overdueAmount > 0 ? 'text-red-600' : 'text-blue-600'}`}>
                  {overdueAmount > 0 ? 'Overdue' : 'Net Due'}
                </p>
                <p className={`text-3xl font-bold ${overdueAmount > 0 ? 'text-red-700' : 'text-blue-700'}`}>
                  ${overdueAmount > 0 ? overdueAmount.toLocaleString() : Math.max(0, netAmountDue).toLocaleString()}
                </p>
                <p className={`text-xs mt-1 ${overdueAmount > 0 ? 'text-red-600' : 'text-blue-600'}`}>
                  {overdueAmount > 0 ? 'Immediate attention' : 'After scholarships'}
                </p>
              </div>
              {overdueAmount > 0 ? (
                <AlertCircle className="h-10 w-10 text-red-600" />
              ) : (
                <DollarSign className="h-10 w-10 text-blue-600" />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <BarChart3 className="h-6 w-6 text-primary" />
            Payment Progress
          </CardTitle>
          <CardDescription>Your overall fee payment status for Spring 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Total Progress: ${totalPaid.toLocaleString()} of ${totalFees.toLocaleString()}</span>
              <span className="font-medium">{paymentProgress}%</span>
            </div>
            <Progress value={paymentProgress} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-lg font-bold text-green-600">${totalPaid.toLocaleString()}</div>
                <div className="text-xs text-green-600">Paid</div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-lg font-bold text-orange-600">${totalOutstanding.toLocaleString()}</div>
                <div className="text-xs text-orange-600">Outstanding</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="text-lg font-bold text-purple-600">${totalScholarships.toLocaleString()}</div>
                <div className="text-xs text-purple-600">Aid Applied</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Breakdown */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-3">
                <PieChart className="h-6 w-6 text-primary" />
                Fee Breakdown
              </CardTitle>
              <CardDescription>Detailed breakdown of all fees and charges</CardDescription>
            </div>
            <Button variant="outline" onClick={handleDownloadStatement}>
              <Download className="h-4 w-4 mr-2" />
              Download Statement
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feeStructure.map((fee) => {
              const daysUntilDue = getDaysUntilDue(fee.dueDate);
              const isOverdue = daysUntilDue < 0;
              const isDueSoon = daysUntilDue <= 7 && daysUntilDue >= 0;
              const progressPercentage = Math.round((fee.paid / fee.amount) * 100);

              return (
                <Card key={fee.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <CardTitle className="text-lg">{fee.category}</CardTitle>
                          <Badge variant="outline" className={getStatusColor(fee.status)}>
                            {getStatusIcon(fee.status)}
                            {fee.status.toUpperCase()}
                          </Badge>
                        </div>
                        <CardDescription>{fee.description}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          ${fee.amount.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          ${fee.paid.toLocaleString()} paid
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Payment Progress</span>
                        <span>{progressPercentage}%</span>
                      </div>
                      <Progress value={progressPercentage} className="h-2" />
                    </div>

                    {/* Due Date Warning */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className={`${
                          isOverdue ? 'text-red-600 font-medium' : 
                          isDueSoon ? 'text-orange-600 font-medium' : 
                          'text-muted-foreground'
                        }`}>
                          Due: {new Date(fee.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-sm">
                        {isOverdue ? (
                          <span className="text-red-600 font-medium">
                            Overdue by {Math.abs(daysUntilDue)} days
                          </span>
                        ) : daysUntilDue === 0 ? (
                          <span className="text-orange-600 font-medium">Due Today</span>
                        ) : daysUntilDue <= 7 ? (
                          <span className="text-orange-600 font-medium">
                            Due in {daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">
                            {daysUntilDue} days remaining
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Outstanding Amount */}
                    {fee.amount > fee.paid && (
                      <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div>
                          <span className="font-medium text-orange-800">
                            Outstanding: ${(fee.amount - fee.paid).toLocaleString()}
                          </span>
                        </div>
                        <Button 
                          onClick={() => handleMakePayment(fee.id)}
                          className="bg-orange-600 hover:bg-orange-700"
                        >
                          <CreditCard className="h-4 w-4 mr-2" />
                          Pay Now
                        </Button>
                      </div>
                    )}

                    {/* Installment Details */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Installment Details</h4>
                      <div className="space-y-1">
                        {fee.installments.map((installment) => (
                          <div key={installment.id} className="flex items-center justify-between p-2 bg-accent/30 rounded text-sm">
                            <div className="flex items-center gap-3">
                              <span>Installment {installment.id}</span>
                              <Badge variant="outline" className={getStatusColor(installment.status)}>
                                {installment.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4">
                              <span>${installment.amount.toLocaleString()}</span>
                              <span className="text-muted-foreground">
                                {installment.status === "paid" ? 
                                  `Paid ${new Date(installment.paidDate!).toLocaleDateString()}` :
                                  `Due ${new Date(installment.dueDate).toLocaleDateString()}`
                                }
                              </span>
                              {installment.method && (
                                <span className="text-muted-foreground">• {installment.method}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Scholarships & Grants */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Target className="h-6 w-6 text-primary" />
            Scholarships & Financial Aid
          </CardTitle>
          <CardDescription>Applied scholarships and grants reducing your fee burden</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {scholarshipsGrants.map((scholarship) => (
              <div key={scholarship.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="space-y-1">
                  <h4 className="font-medium">{scholarship.name}</h4>
                  <p className="text-sm text-muted-foreground">{scholarship.description}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{scholarship.type}</span>
                    <span>•</span>
                    <span>{scholarship.semester}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">
                    -${scholarship.amount.toLocaleString()}
                  </div>
                  <Badge variant={scholarship.status === "active" ? "default" : "secondary"}>
                    {scholarship.status}
                  </Badge>
                </div>
              </div>
            ))}
            <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="text-lg font-bold text-green-600">
                Total Financial Aid: ${totalScholarships.toLocaleString()}
              </div>
              <div className="text-sm text-green-600">
                Reducing your net amount due by {Math.round((totalScholarships / totalFees) * 100)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Payments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Receipt className="h-6 w-6 text-primary" />
            Recent Payments
          </CardTitle>
          <CardDescription>Your recent payment transactions and receipts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {paymentHistory.slice(0, 5).map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{payment.category}</h4>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{new Date(payment.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{payment.method}</span>
                      <span>•</span>
                      <span>{payment.transactionId}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-medium">${payment.amount.toLocaleString()}</div>
                    <Badge variant="outline" className="text-xs">
                      {payment.status}
                    </Badge>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDownloadReceipt(payment.transactionId)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common fee-related tasks and resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" onClick={handleDownloadStatement}>
              <FileText className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Download Statement</div>
                <div className="text-xs text-muted-foreground">Get complete fee summary</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Wallet className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Payment Methods</div>
                <div className="text-xs text-muted-foreground">Manage payment options</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Payment Plan</div>
                <div className="text-xs text-muted-foreground">Set up installments</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}