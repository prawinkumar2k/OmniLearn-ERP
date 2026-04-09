import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Calendar, DollarSign, Edit, Plus, Trash2 } from "lucide-react";

export default function FeesStructure() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const feeCategories = [
    { id: "1", name: "Tuition Fee", description: "Monthly tuition charges", amount: "$400", frequency: "Monthly", status: "Active" },
    { id: "2", name: "Library Fee", description: "Access to library resources", amount: "$50", frequency: "Semester", status: "Active" },
    { id: "3", name: "Lab Fee", description: "Laboratory usage charges", amount: "$75", frequency: "Semester", status: "Active" },
    { id: "4", name: "Sports Fee", description: "Sports activities and equipment", amount: "$30", frequency: "Annual", status: "Active" },
  ];

  const classStructure = [
    { class: "Grade 1-5", tuitionFee: "$350", labFee: "$50", libraryFee: "$25", sportsFee: "$20", total: "$445" },
    { class: "Grade 6-8", tuitionFee: "$400", labFee: "$60", libraryFee: "$30", sportsFee: "$25", total: "$515" },
    { class: "Grade 9-10", tuitionFee: "$450", labFee: "$75", libraryFee: "$35", sportsFee: "$30", total: "$590" },
    { class: "Grade 11-12", tuitionFee: "$500", labFee: "$100", libraryFee: "$40", sportsFee: "$35", total: "$675" },
  ];

  const stats = [
    { title: "Fee Categories", value: "12", icon: BookOpen },
    { title: "Active Structures", value: "8", icon: DollarSign },
    { title: "Next Review", value: "Mar 2024", icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fee Structure</h1>
          <p className="text-muted-foreground">Configure and manage fee structures</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Fee Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Fee Category</DialogTitle>
              <DialogDescription>Create a new fee category for the school</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Category Name</Label>
                <Input id="name" placeholder="Enter category name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="Enter description" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" placeholder="Enter amount" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="semester">Semester</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => setIsDialogOpen(false)}>Create Category</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="categories" className="space-y-4">
        <TabsList>
          <TabsTrigger value="categories">Fee Categories</TabsTrigger>
          <TabsTrigger value="structure">Class Structure</TabsTrigger>
          <TabsTrigger value="discounts">Discounts & Scholarships</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Categories</CardTitle>
              <CardDescription>Manage different types of fees</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feeCategories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>{category.amount}</TableCell>
                      <TableCell>{category.frequency}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{category.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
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

        <TabsContent value="structure" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fee Structure by Class</CardTitle>
              <CardDescription>Class-wise fee breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Tuition Fee</TableHead>
                    <TableHead>Lab Fee</TableHead>
                    <TableHead>Library Fee</TableHead>
                    <TableHead>Sports Fee</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classStructure.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.class}</TableCell>
                      <TableCell>{item.tuitionFee}</TableCell>
                      <TableCell>{item.labFee}</TableCell>
                      <TableCell>{item.libraryFee}</TableCell>
                      <TableCell>{item.sportsFee}</TableCell>
                      <TableCell className="font-bold">{item.total}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="discounts">
          <Card>
            <CardHeader>
              <CardTitle>Discounts & Scholarships</CardTitle>
              <CardDescription>Manage fee discounts and scholarship programs</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Discount and scholarship management will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}