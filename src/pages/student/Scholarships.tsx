import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DollarSign, Calendar, Users, Award, CheckCircle, Clock, FileText, AlertCircle } from "lucide-react";

const scholarships = [
  {
    id: 1,
    name: "Merit Scholarship",
    amount: 5000,
    type: "Academic Excellence",
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    description: "Awarded for maintaining GPA above 3.8",
    requirements: ["Maintain GPA > 3.8", "Full-time enrollment", "Community service"],
    disbursed: 2500,
    totalAmount: 5000,
    nextDisbursement: "2024-03-01"
  },
  {
    id: 2,
    name: "Need-Based Grant",
    amount: 3000,
    type: "Financial Need",
    status: "Under Review",
    startDate: "2024-02-01",
    endDate: "2024-12-31",
    description: "Financial assistance for students from low-income families",
    requirements: ["Family income < $50,000", "Submit financial documents", "Academic good standing"],
    disbursed: 0,
    totalAmount: 3000,
    nextDisbursement: "Pending approval"
  },
  {
    id: 3,
    name: "Sports Excellence Award",
    amount: 2000,
    type: "Athletic Achievement",
    status: "Completed",
    startDate: "2023-09-01",
    endDate: "2023-12-31",
    description: "Recognition for outstanding performance in athletics",
    requirements: ["Active sports participation", "Maintain academic standards", "Team leadership"],
    disbursed: 2000,
    totalAmount: 2000,
    nextDisbursement: "Completed"
  },
  {
    id: 4,
    name: "STEM Innovation Grant",
    amount: 4000,
    type: "Research & Innovation",
    status: "Available",
    startDate: "2024-03-01",
    endDate: "2024-12-31",
    description: "Support for students pursuing STEM research projects",
    requirements: ["STEM major", "Research proposal", "Faculty recommendation"],
    disbursed: 0,
    totalAmount: 4000,
    nextDisbursement: "Not applied"
  },
  {
    id: 5,
    name: "Community Service Award",
    amount: 1500,
    type: "Community Engagement",
    status: "Eligible",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    description: "Recognizing students who contribute to community development",
    requirements: ["100+ volunteer hours", "Community project leadership", "Academic good standing"],
    disbursed: 0,
    totalAmount: 1500,
    nextDisbursement: "Application pending"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active": return "bg-green-100 text-green-800 border-green-200";
    case "Under Review": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Completed": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Available": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Eligible": return "bg-cyan-100 text-cyan-800 border-cyan-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Active": return <CheckCircle className="h-4 w-4" />;
    case "Under Review": return <Clock className="h-4 w-4" />;
    case "Completed": return <CheckCircle className="h-4 w-4" />;
    case "Available": return <Award className="h-4 w-4" />;
    case "Eligible": return <AlertCircle className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "Academic Excellence": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Financial Need": return "bg-green-100 text-green-800 border-green-200";
    case "Athletic Achievement": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Research & Innovation": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Community Engagement": return "bg-cyan-100 text-cyan-800 border-cyan-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function StudentScholarships() {
  const totalAwarded = scholarships
    .filter(s => s.status === "Active" || s.status === "Completed")
    .reduce((sum, s) => sum + s.totalAmount, 0);
  
  const totalDisbursed = scholarships.reduce((sum, s) => sum + s.disbursed, 0);
  
  const activeScholarships = scholarships.filter(s => s.status === "Active").length;
  const availableScholarships = scholarships.filter(s => s.status === "Available" || s.status === "Eligible").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Scholarships & Financial Aid</h1>
        <p className="text-muted-foreground">Track your scholarships and explore funding opportunities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Awarded</p>
                <p className="text-2xl font-bold text-green-600">${totalAwarded.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Received</p>
                <p className="text-2xl font-bold text-primary">${totalDisbursed.toLocaleString()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-blue-600">{activeScholarships}</p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-purple-600">{availableScholarships}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scholarships List */}
      <Card>
        <CardHeader>
          <CardTitle>My Scholarships & Grants</CardTitle>
          <CardDescription>Your scholarship portfolio and funding status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {scholarships.map((scholarship) => (
              <div
                key={scholarship.id}
                className="p-6 border rounded-lg hover:bg-accent/50 transition-colors space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-foreground">{scholarship.name}</h3>
                      <Badge variant="outline" className={getTypeColor(scholarship.type)}>
                        {scholarship.type}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(scholarship.status)}>
                        {getStatusIcon(scholarship.status)}
                        {scholarship.status}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground">{scholarship.description}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>Total: ${scholarship.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(scholarship.startDate).toLocaleDateString()} - {new Date(scholarship.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      ${scholarship.amount.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Next: {scholarship.nextDisbursement}
                    </div>
                  </div>
                </div>

                {/* Progress Bar for Active/Completed Scholarships */}
                {(scholarship.status === "Active" || scholarship.status === "Completed") && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Disbursed: ${scholarship.disbursed.toLocaleString()}</span>
                      <span>Remaining: ${(scholarship.totalAmount - scholarship.disbursed).toLocaleString()}</span>
                    </div>
                    <Progress 
                      value={(scholarship.disbursed / scholarship.totalAmount) * 100} 
                      className="h-2"
                    />
                  </div>
                )}

                {/* Requirements */}
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Requirements:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {scholarship.requirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex justify-end">
                  {scholarship.status === "Available" && (
                    <Button>Apply Now</Button>
                  )}
                  {scholarship.status === "Eligible" && (
                    <Button variant="outline">Submit Application</Button>
                  )}
                  {scholarship.status === "Under Review" && (
                    <Button variant="outline" disabled>
                      <Clock className="h-4 w-4 mr-2" />
                      Under Review
                    </Button>
                  )}
                  {scholarship.status === "Active" && (
                    <Button variant="outline">View Details</Button>
                  )}
                  {scholarship.status === "Completed" && (
                    <Button variant="outline">Download Certificate</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Scholarship Resources</CardTitle>
          <CardDescription>Additional support and resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Application Guidelines</div>
                <div className="text-xs text-muted-foreground">How to apply for scholarships</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Financial Counseling</div>
                <div className="text-xs text-muted-foreground">Get personalized advice</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">External Scholarships</div>
                <div className="text-xs text-muted-foreground">Find more opportunities</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}