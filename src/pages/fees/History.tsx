import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, CreditCard, Download, Eye, Filter, Receipt, Search, TrendingDown, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock payment history data
const paymentHistory = [
  {
    id: "TXN-2024-001",
    date: "2024-01-15",
    description: "Semester 1 Tuition Fee",
    amount: 25000,
    type: "tuition",
    status: "completed",
    method: "Credit Card",
    reference: "REF-001-2024",
    receipt: "RCP-001-2024.pdf"
  },
  {
    id: "TXN-2024-002",
    date: "2024-01-20",
    description: "Library Fee",
    amount: 500,
    type: "library",
    status: "completed",
    method: "Bank Transfer",
    reference: "REF-002-2024",
    receipt: "RCP-002-2024.pdf"
  },
  {
    id: "TXN-2024-003",
    date: "2024-02-01",
    description: "Lab Fee - Chemistry",
    amount: 1500,
    type: "lab",
    status: "completed",
    method: "UPI",
    reference: "REF-003-2024",
    receipt: "RCP-003-2024.pdf"
  },
  {
    id: "TXN-2024-004",
    date: "2024-02-15",
    description: "Sports Fee",
    amount: 800,
    type: "sports",
    status: "pending",
    method: "Cash",
    reference: "REF-004-2024",
    receipt: null
  },
  {
    id: "TXN-2024-005",
    date: "2024-03-01",
    description: "Exam Fee - Mid Term",
    amount: 1200,
    type: "exam",
    status: "completed",
    method: "Credit Card",
    reference: "REF-005-2024",
    receipt: "RCP-005-2024.pdf"
  },
  {
    id: "TXN-2024-006",
    date: "2024-03-15",
    description: "Hostel Fee - March",
    amount: 8000,
    type: "hostel",
    status: "completed",
    method: "Bank Transfer",
    reference: "REF-006-2024",
    receipt: "RCP-006-2024.pdf"
  },
  {
    id: "TXN-2024-007",
    date: "2024-04-01",
    description: "Transportation Fee",
    amount: 2000,
    type: "transport",
    status: "failed",
    method: "UPI",
    reference: "REF-007-2024",
    receipt: null
  }
];

const stats = {
  totalPaid: 38500,
  totalPending: 800,
  totalFailed: 2000,
  monthlyAverage: 6416
};

export default function FeesHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const { toast } = useToast();

  const filteredHistory = paymentHistory.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800 border-green-300";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "failed": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "tuition": return "bg-blue-100 text-blue-800 border-blue-300";
      case "library": return "bg-purple-100 text-purple-800 border-purple-300";
      case "lab": return "bg-orange-100 text-orange-800 border-orange-300";
      case "sports": return "bg-green-100 text-green-800 border-green-300";
      case "exam": return "bg-red-100 text-red-800 border-red-300";
      case "hostel": return "bg-indigo-100 text-indigo-800 border-indigo-300";
      case "transport": return "bg-teal-100 text-teal-800 border-teal-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleDownloadReceipt = (receiptId: string) => {
    toast({
      title: "Download Started",
      description: `Receipt ${receiptId} is being downloaded.`,
    });
  };

  const handleViewDetails = (transaction: any) => {
    setSelectedTransaction(transaction);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Payment History</h1>
          <p className="text-muted-foreground mt-2">Track all your fee payments and transactions</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export History
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Total Paid</p>
                <p className="text-2xl font-bold text-green-800">{formatCurrency(stats.totalPaid)}</p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-800">{formatCurrency(stats.totalPending)}</p>
              </div>
              <div className="p-3 bg-yellow-200 rounded-full">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">Failed</p>
                <p className="text-2xl font-bold text-red-800">{formatCurrency(stats.totalFailed)}</p>
              </div>
              <div className="p-3 bg-red-200 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Monthly Avg</p>
                <p className="text-2xl font-bold text-blue-800">{formatCurrency(stats.monthlyAverage)}</p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <CreditCard className="h-6 w-6 text-blue-600" />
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
            Filter Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by transaction ID or description..."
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
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="tuition">Tuition</SelectItem>
                <SelectItem value="library">Library</SelectItem>
                <SelectItem value="lab">Lab</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="exam">Exam</SelectItem>
                <SelectItem value="hostel">Hostel</SelectItem>
                <SelectItem value="transport">Transport</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Complete record of all fee payments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHistory.map((transaction) => (
                <TableRow key={transaction.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                  <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getTypeColor(transaction.type)}>
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold">{formatCurrency(transaction.amount)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(transaction.status)}>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.method}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(transaction)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {transaction.receipt && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadReceipt(transaction.receipt!)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Transaction Details Dialog */}
      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
            <DialogDescription>Complete information about this payment</DialogDescription>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Transaction ID</label>
                  <p className="font-mono">{selectedTransaction.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date</label>
                  <p>{new Date(selectedTransaction.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Amount</label>
                  <p className="font-semibold">{formatCurrency(selectedTransaction.amount)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <Badge variant="outline" className={getStatusColor(selectedTransaction.status)}>
                    {selectedTransaction.status}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Payment Method</label>
                  <p>{selectedTransaction.method}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Reference</label>
                  <p className="font-mono">{selectedTransaction.reference}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <p>{selectedTransaction.description}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            {selectedTransaction?.receipt && (
              <Button onClick={() => handleDownloadReceipt(selectedTransaction.receipt)}>
                <Receipt className="h-4 w-4 mr-2" />
                Download Receipt
              </Button>
            )}
            <Button variant="outline" onClick={() => setSelectedTransaction(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}