import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Search, Filter, Star, Users, Calendar, Heart, Eye, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock library catalog data
const books = [
  {
    id: "BOOK-001",
    title: "Advanced Mathematics",
    author: "Dr. Robert Smith",
    isbn: "978-0123456789",
    category: "Mathematics",
    publisher: "Academic Press",
    year: 2023,
    pages: 450,
    language: "English",
    rating: 4.5,
    reviews: 23,
    availability: "available",
    copies: { total: 5, available: 3 },
    location: "Section A - Shelf 12",
    description: "Comprehensive guide to advanced mathematical concepts including calculus, linear algebra, and differential equations."
  },
  {
    id: "BOOK-002",
    title: "Modern Physics",
    author: "Prof. Sarah Johnson",
    isbn: "978-0987654321",
    category: "Physics",
    publisher: "Science Publications",
    year: 2022,
    pages: 520,
    language: "English",
    rating: 4.7,
    reviews: 18,
    availability: "available",
    copies: { total: 4, available: 2 },
    location: "Section B - Shelf 8",
    description: "Explores quantum mechanics, relativity, and modern physics theories with practical examples."
  },
  {
    id: "BOOK-003",
    title: "Programming Fundamentals",
    author: "Michael Chen",
    isbn: "978-0456789123",
    category: "Computer Science",
    publisher: "Tech Books",
    year: 2024,
    pages: 380,
    language: "English",
    rating: 4.3,
    reviews: 31,
    availability: "checked_out",
    copies: { total: 6, available: 0 },
    location: "Section C - Shelf 15",
    description: "Complete introduction to programming concepts, algorithms, and data structures."
  }
];

export default function LibraryCatalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");
  const { toast } = useToast();

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || book.category === categoryFilter;
    const matchesAvailability = availabilityFilter === "all" || book.availability === availabilityFilter;
    return matchesSearch && matchesCategory && matchesAvailability;
  });

  const handleReserveBook = (bookId: string) => {
    toast({
      title: "Book Reserved",
      description: "Book has been reserved for you.",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">Library Catalog</h1>
      
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search books..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Mathematics">Mathematics</SelectItem>
                <SelectItem value="Physics">Physics</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{book.title}</CardTitle>
              <CardDescription>by {book.author}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{book.rating}</span>
                <span className="text-sm text-muted-foreground">({book.reviews} reviews)</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Category:</span> {book.category}</p>
                <p><span className="font-medium">Publisher:</span> {book.publisher}</p>
                <p><span className="font-medium">Year:</span> {book.year}</p>
                <p><span className="font-medium">Location:</span> {book.location}</p>
              </div>

              <div className="flex items-center justify-between">
                <Badge variant={book.availability === "available" ? "default" : "secondary"}>
                  {book.availability === "available" ? "Available" : "Checked Out"}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {book.copies.available}/{book.copies.total} copies
                </span>
              </div>

              {book.availability === "available" && (
                <Button 
                  onClick={() => handleReserveBook(book.id)}
                  className="w-full"
                >
                  Reserve Book
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}