import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  DollarSign, 
  GraduationCap, 
  Users, 
  TrendingUp,
  Award
} from 'lucide-react';

export default function Dashboard() {
  const { profile } = useAuth();

  if (!profile) return null;

  const getDashboardContent = () => {
    switch (profile.role) {
      case 'student':
        return <StudentDashboard />;
      case 'staff':
        return <StaffDashboard />;
      case 'principal':
        return <PrincipalDashboard />;
      default:
        return <div>Invalid role</div>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back, {profile.full_name}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening in your {profile.role} dashboard today.
        </p>
      </div>
      
      {getDashboardContent()}
    </div>
  );
}

function StudentDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current CGPA</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">8.5</div>
          <p className="text-xs text-muted-foreground">
            +0.2 from last semester
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Attendance</CardTitle>
          <CheckSquare className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">92%</div>
          <Progress value={92} className="mt-2" />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹0</div>
          <p className="text-xs text-success">All fees paid</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Assignments</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">3</div>
          <p className="text-xs text-muted-foreground">Due this week</p>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">Assignment</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Mathematics Assignment 3 submitted</p>
              <p className="text-xs text-muted-foreground">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="outline">Attendance</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Present in Physics Lab</p>
              <p className="text-xs text-muted-foreground">Yesterday</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">Result</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Chemistry Test results published</p>
              <p className="text-xs text-muted-foreground">2 days ago</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Calendar className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="text-sm font-medium">Mid-term Examinations</p>
              <p className="text-xs text-muted-foreground">Starting March 15, 2024</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Award className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="text-sm font-medium">Science Fair</p>
              <p className="text-xs text-muted-foreground">March 20, 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StaffDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">6</div>
          <p className="text-xs text-muted-foreground">Assigned this semester</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Students</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">180</div>
          <p className="text-xs text-muted-foreground">Under your guidance</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Evaluations</CardTitle>
          <CheckSquare className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">12</div>
          <p className="text-xs text-muted-foreground">Assignments to grade</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">4</div>
          <p className="text-xs text-muted-foreground">Scheduled for today</p>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Today's Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Badge>9:00 AM</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Mathematics - Class X-A</p>
              <p className="text-xs text-muted-foreground">Room 101</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge>11:00 AM</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Mathematics - Class X-B</p>
              <p className="text-xs text-muted-foreground">Room 102</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge>2:00 PM</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Mathematics - Class IX-A</p>
              <p className="text-xs text-muted-foreground">Room 201</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Class Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Class X-A Average</span>
              <span>85%</span>
            </div>
            <Progress value={85} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Class X-B Average</span>
              <span>78%</span>
            </div>
            <Progress value={78} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Class IX-A Average</span>
              <span>82%</span>
            </div>
            <Progress value={82} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PrincipalDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">1,245</div>
          <p className="text-xs text-muted-foreground">+5% from last year</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Teaching Staff</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">87</div>
          <p className="text-xs text-muted-foreground">Active teachers</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fee Collection</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹45L</div>
          <p className="text-xs text-muted-foreground">This month</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
          <CheckSquare className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">94%</div>
          <Progress value={94} className="mt-2" />
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Department Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Science Department</span>
              <span>88%</span>
            </div>
            <Progress value={88} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Mathematics Department</span>
              <span>92%</span>
            </div>
            <Progress value={92} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Arts Department</span>
              <span>85%</span>
            </div>
            <Progress value={85} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Commerce Department</span>
              <span>90%</span>
            </div>
            <Progress value={90} />
          </div>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">Admission</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">25 new admissions approved</p>
              <p className="text-xs text-muted-foreground">Today</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="outline">Staff</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">New Mathematics teacher joined</p>
              <p className="text-xs text-muted-foreground">Yesterday</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">Finance</Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">Monthly fee collection completed</p>
              <p className="text-xs text-muted-foreground">2 days ago</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}