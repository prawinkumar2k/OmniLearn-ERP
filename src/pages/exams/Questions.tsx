import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { HelpCircle, BookOpen, Brain, Target, Plus, Search, Filter, Edit, Trash2, Copy } from "lucide-react";

export default function ExamQuestions() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [questionType, setQuestionType] = useState("mcq");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSubject, setFilterSubject] = useState("all");

  const stats = [
    { title: "Total Questions", value: "1,247", change: "+23", icon: HelpCircle },
    { title: "Subjects", value: "8", change: "+1", icon: BookOpen },
    { title: "Difficulty Levels", value: "3", change: "±0", icon: Brain },
    { title: "Question Banks", value: "12", change: "+2", icon: Target },
  ];

  const questions = [
    { 
      id: "1", 
      question: "What is the derivative of x²?", 
      subject: "Mathematics", 
      difficulty: "Easy", 
      type: "MCQ", 
      marks: 2,
      usage: 15,
      lastUsed: "2024-01-20"
    },
    { 
      id: "2", 
      question: "Explain Newton's first law of motion", 
      subject: "Physics", 
      difficulty: "Medium", 
      type: "Descriptive", 
      marks: 5,
      usage: 8,
      lastUsed: "2024-01-18"
    },
    { 
      id: "3", 
      question: "What is the molecular formula of water?", 
      subject: "Chemistry", 
      difficulty: "Easy", 
      type: "MCQ", 
      marks: 1,
      usage: 22,
      lastUsed: "2024-01-22"
    },
    { 
      id: "4", 
      question: "Analyze the themes in Shakespeare's Hamlet", 
      subject: "English", 
      difficulty: "Hard", 
      type: "Essay", 
      marks: 10,
      usage: 3,
      lastUsed: "2024-01-15"
    },
  ];

  const getDifficultyBadge = (difficulty: string) => {
    const variants = {
      Easy: "bg-green-100 text-green-800",
      Medium: "bg-yellow-100 text-yellow-800",
      Hard: "bg-red-100 text-red-800"
    };
    return variants[difficulty as keyof typeof variants] || "bg-gray-100 text-gray-800";
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      MCQ: "bg-blue-100 text-blue-800",
      Descriptive: "bg-purple-100 text-purple-800",
      Essay: "bg-orange-100 text-orange-800",
      "True/False": "bg-cyan-100 text-cyan-800"
    };
    return variants[type as keyof typeof variants] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Question Bank</h1>
          <p className="text-muted-foreground">Manage exam questions and question banks</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Add New Question</DialogTitle>
              <DialogDescription>Create a new question for the question bank</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label>Question Type</Label>
                <RadioGroup value={questionType} onValueChange={setQuestionType} className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mcq" id="mcq" />
                    <Label htmlFor="mcq">Multiple Choice</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="descriptive" id="descriptive" />
                    <Label htmlFor="descriptive">Descriptive</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="essay" id="essay" />
                    <Label htmlFor="essay">Essay</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="question">Question</Label>
                <Textarea id="question" placeholder="Enter your question here..." className="min-h-20" />
              </div>

              {questionType === "mcq" && (
                <div className="grid gap-4">
                  <Label>Answer Options</Label>
                  <div className="grid gap-2">
                    <Input placeholder="Option A" />
                    <Input placeholder="Option B" />
                    <Input placeholder="Option C" />
                    <Input placeholder="Option D" />
                  </div>
                  <div className="grid gap-2">
                    <Label>Correct Answer</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select correct answer" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="a">Option A</SelectItem>
                        <SelectItem value="b">Option B</SelectItem>
                        <SelectItem value="c">Option C</SelectItem>
                        <SelectItem value="d">Option D</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="marks">Marks</Label>
                  <Input id="marks" type="number" placeholder="Enter marks" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time (minutes)</Label>
                  <Input id="time" type="number" placeholder="Expected time" />
                </div>
              </div>

              <Button onClick={() => setIsDialogOpen(false)}>Add Question</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-green-600">{stat.change}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="questions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="questions">All Questions</TabsTrigger>
          <TabsTrigger value="banks">Question Banks</TabsTrigger>
          <TabsTrigger value="import">Import/Export</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="questions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Question Library</CardTitle>
              <CardDescription>Browse and manage all questions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search questions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={filterSubject} onValueChange={setFilterSubject}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    <SelectItem value="math">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Question</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead>Marks</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {questions.map((question) => (
                    <TableRow key={question.id}>
                      <TableCell className="max-w-xs truncate font-medium">{question.question}</TableCell>
                      <TableCell>{question.subject}</TableCell>
                      <TableCell>
                        <Badge className={getTypeBadge(question.type)}>
                          {question.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getDifficultyBadge(question.difficulty)}>
                          {question.difficulty}
                        </Badge>
                      </TableCell>
                      <TableCell>{question.marks}</TableCell>
                      <TableCell>{question.usage}x</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="banks">
          <Card>
            <CardHeader>
              <CardTitle>Question Banks</CardTitle>
              <CardDescription>Organize questions into themed collections</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Question bank organization will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="import">
          <Card>
            <CardHeader>
              <CardTitle>Import/Export Questions</CardTitle>
              <CardDescription>Bulk import or export questions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Import/export functionality will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Question Analytics</CardTitle>
              <CardDescription>Analyze question performance and usage</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Question analytics will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}