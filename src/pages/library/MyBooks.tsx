import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, RefreshCw, Star, Clock, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock borrowed books data
const borrowedBooks = [
  {
    id: "BORROW-001",
    title: "Advanced Mathematics",
    author: "Dr. Robert Smith",
    isbn: "978-0123456789",
    borrowDate: "2024-01-15",
    dueDate: "2024-02-15",
    renewalCount: 1,
    maxRenewals: 3,
    status: "active",
    fine: 0
  },
  {
    id: "BORROW-002",
    title: "Modern Physics",
    author: "Prof. Sarah Johnson",
    isbn: "978-0987654321",
    borrowDate: "2024-01-20",
    dueDate: "2024-02-20",
    renewalCount: 0,
    maxRenewals: 3,
    status: "overdue",
    fine: 25
  },
  {
    id: "BORROW-003",
    title: "Programming Fundamentals",
    author: "Michael Chen",
    isbn: "978-0456789123",
    borrowDate: "2024-01-10",
    dueDate: "2024-02-10",
    renewalCount: 2,
    maxRenewals: 3,
    status: "returned",
    fine: 0
  }
];

export default function LibraryMyBooks() {
  const { toast } = useToast();

  const handleRenewBook = (bookId: string) => {
    toast({
      title: "Book Renewed",
      description: "Book has been renewed for another month.",
    });
  };

  const handleReturnBook = (bookId: string) => {
    toast({
      title: "Return Requested",
      description: "Book return has been requested.",
    });
  };

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 border-green-300";
      case "overdue": return "bg-red-100 text-red-800 border-red-300";
      case "returned": return "bg-gray-100 text-gray-800 border-gray-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">My Books</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Active Books</p>
                <p className="text-2xl font-bold text-blue-800">
                  {borrowedBooks.filter(book => book.status === "active").length}
                </p>
              </div>
              <div className="p-3 bg-blue-200 rounded-full">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">Overdue Books</p>
                <p className="text-2xl font-bold text-red-800">
                  {borrowedBooks.filter(book => book.status === "overdue").length}
                </p>
              </div>
              <div className="p-3 bg-red-200 rounded-full">
                <Clock className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Total Fines</p>
                <p className="text-2xl font-bold text-green-800">
                  ₹{borrowedBooks.reduce((sum, book) => sum + book.fine, 0)}
                </p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Books List */}
      <div className="space-y-4">
        {borrowedBooks.map((book) => (
          <Card key={book.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{book.title}</CardTitle>
                  <CardDescription>by {book.author}</CardDescription>
                </div>
                <Badge variant="outline" className={getStatusColor(book.status)}>
                  {book.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Borrowed Date</p>
                  <p className="font-medium">{new Date(book.borrowDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Due Date</p>
                  <p className="font-medium">{new Date(book.dueDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Renewals</p>
                  <p className="font-medium">{book.renewalCount}/{book.maxRenewals}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Fine</p>
                  <p className="font-medium">₹{book.fine}</p>
                </div>
              </div>

              {book.status === "active" && (
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={book.renewalCount >= book.maxRenewals}
                    onClick={() => handleRenewBook(book.id)}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Renew
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => handleReturnBook(book.id)}
                  >
                    Request Return
                  </Button>
                </div>
              )}

              {book.status === "overdue" && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">
                    This book is overdue by {Math.abs(getDaysRemaining(book.dueDate))} days. Please return it to avoid additional fines.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}