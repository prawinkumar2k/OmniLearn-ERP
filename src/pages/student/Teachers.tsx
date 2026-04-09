import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, BookOpen, Star, MessageCircle, Calendar } from "lucide-react";

const teachersData = [
  {
    id: 1,
    name: "Dr. Sarah Smith",
    subject: "Mathematics",
    department: "Science",
    email: "sarah.smith@school.edu",
    phone: "+1 (555) 123-4567",
    office: "Room 201, Science Block",
    rating: 4.8,
    experience: "10 years",
    qualification: "Ph.D. in Mathematics",
    officeHours: "Mon-Fri: 2:00 PM - 4:00 PM",
    specialization: "Calculus, Linear Algebra"
  },
  {
    id: 2,
    name: "Prof. Michael Johnson",
    subject: "Physics",
    department: "Science",
    email: "michael.johnson@school.edu",
    phone: "+1 (555) 234-5678",
    office: "Lab 301, Physics Wing",
    rating: 4.6,
    experience: "15 years",
    qualification: "M.Sc. Physics, Ph.D.",
    officeHours: "Tue-Thu: 1:00 PM - 3:00 PM",
    specialization: "Quantum Physics, Thermodynamics"
  },
  {
    id: 3,
    name: "Dr. Emily Brown",
    subject: "Chemistry",
    department: "Science",
    email: "emily.brown@school.edu",
    phone: "+1 (555) 345-6789",
    office: "Lab 205, Chemistry Block",
    rating: 4.9,
    experience: "8 years",
    qualification: "Ph.D. in Organic Chemistry",
    officeHours: "Mon-Wed: 3:00 PM - 5:00 PM",
    specialization: "Organic Chemistry, Biochemistry"
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    subject: "Computer Science",
    department: "Technology",
    email: "james.wilson@school.edu",
    phone: "+1 (555) 456-7890",
    office: "Room 405, IT Block",
    rating: 4.7,
    experience: "12 years",
    qualification: "Ph.D. Computer Science",
    officeHours: "Mon-Fri: 11:00 AM - 1:00 PM",
    specialization: "Software Engineering, AI"
  },
  {
    id: 5,
    name: "Ms. Lisa Davis",
    subject: "English",
    department: "Humanities",
    email: "lisa.davis@school.edu",
    phone: "+1 (555) 567-8901",
    office: "Room 105, Arts Block",
    rating: 4.5,
    experience: "6 years",
    qualification: "M.A. English Literature",
    officeHours: "Tue-Thu: 2:00 PM - 4:00 PM",
    specialization: "Modern Literature, Creative Writing"
  },
  {
    id: 6,
    name: "Mr. David Taylor",
    subject: "History",
    department: "Humanities",
    email: "david.taylor@school.edu",
    phone: "+1 (555) 678-9012",
    office: "Room 108, Arts Block",
    rating: 4.4,
    experience: "14 years",
    qualification: "M.A. History, Ph.D.",
    officeHours: "Mon-Wed-Fri: 1:00 PM - 3:00 PM",
    specialization: "Modern History, World Wars"
  }
];

export default function StudentTeachers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Teachers</h1>
        <p className="text-muted-foreground">Connect with your subject teachers and get support</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {teachersData.map((teacher) => (
          <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {teacher.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{teacher.name}</CardTitle>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{teacher.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span className="font-medium text-primary">{teacher.subject}</span>
                    <Badge variant="secondary">{teacher.department}</Badge>
                  </div>
                  
                  <CardDescription className="mt-2">
                    {teacher.qualification} • {teacher.experience} experience
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{teacher.email}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{teacher.phone}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{teacher.office}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{teacher.officeHours}</span>
                </div>
              </div>
              
              <div className="p-3 bg-accent/50 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-1">Specialization</p>
                <p className="text-sm text-muted-foreground">{teacher.specialization}</p>
              </div>
              
              <div className="flex gap-2">
                <Button variant="default" size="sm" className="flex-1">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Meeting
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks with your teachers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Ask Questions</div>
                <div className="text-xs text-muted-foreground">Get help with assignments</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Calendar className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Schedule Meeting</div>
                <div className="text-xs text-muted-foreground">Book office hours</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Request Materials</div>
                <div className="text-xs text-muted-foreground">Ask for study resources</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}