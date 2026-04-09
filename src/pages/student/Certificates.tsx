import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Award, Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react";

const certificates = [
  {
    id: 1,
    name: "Course Completion Certificate",
    course: "Advanced Mathematics",
    issuedDate: "2024-01-15",
    status: "Available",
    type: "Academic",
    description: "Certificate for successfully completing Advanced Mathematics course with distinction",
    grade: "A+",
    credits: 4
  },
  {
    id: 2,
    name: "Merit Certificate",
    course: "Physics Laboratory",
    issuedDate: "2024-01-10",
    status: "Available",
    type: "Achievement",
    description: "Awarded for outstanding performance in Physics Laboratory experiments",
    grade: "A",
    credits: 3
  },
  {
    id: 3,
    name: "Participation Certificate",
    course: "Science Fair 2024",
    issuedDate: "2023-12-20",
    status: "Available",
    type: "Extracurricular",
    description: "Certificate of participation in Annual Science Fair 2024",
    grade: "Participated",
    credits: 1
  },
  {
    id: 4,
    name: "Character Certificate",
    course: "General Conduct",
    issuedDate: "2023-12-15",
    status: "Available",
    type: "Character",
    description: "Certificate of good moral character and conduct during academic year",
    grade: "Excellent",
    credits: 0
  },
  {
    id: 5,
    name: "Transcript",
    course: "Semester 1 Results",
    issuedDate: null,
    status: "Processing",
    type: "Academic",
    description: "Official transcript for Semester 1 examination results",
    grade: "Pending",
    credits: 20
  },
  {
    id: 6,
    name: "Provisional Certificate",
    course: "Current Program",
    issuedDate: null,
    status: "Not Available",
    type: "Academic",
    description: "Provisional certificate will be available after program completion",
    grade: "In Progress",
    credits: 0
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Available": return "bg-green-100 text-green-800 border-green-200";
    case "Processing": return "bg-orange-100 text-orange-800 border-orange-200";
    case "Not Available": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Available": return <CheckCircle className="h-4 w-4" />;
    case "Processing": return <Clock className="h-4 w-4" />;
    case "Not Available": return <AlertCircle className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "Academic": return "bg-blue-100 text-blue-800 border-blue-200";
    case "Achievement": return "bg-purple-100 text-purple-800 border-purple-200";
    case "Extracurricular": return "bg-green-100 text-green-800 border-green-200";
    case "Character": return "bg-orange-100 text-orange-800 border-orange-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function StudentCertificates() {
  const availableCertificates = certificates.filter(cert => cert.status === "Available");
  const processingCertificates = certificates.filter(cert => cert.status === "Processing");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Certificates & Documents</h1>
        <p className="text-muted-foreground">Download your academic certificates and official documents</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">{availableCertificates.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="text-2xl font-bold text-orange-600">{processingCertificates.length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Credits</p>
                <p className="text-2xl font-bold text-primary">
                  {availableCertificates.reduce((sum, cert) => sum + cert.credits, 0)}
                </p>
              </div>
              <Award className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Achievement Certs</p>
                <p className="text-2xl font-bold text-purple-600">
                  {certificates.filter(cert => cert.type === "Achievement").length}
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Certificates List */}
      <Card>
        <CardHeader>
          <CardTitle>My Certificates</CardTitle>
          <CardDescription>All your academic and achievement certificates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {certificates.map((certificate) => (
              <div
                key={certificate.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-foreground">{certificate.name}</h3>
                      <Badge variant="outline" className={getTypeColor(certificate.type)}>
                        {certificate.type}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(certificate.status)}>
                        {getStatusIcon(certificate.status)}
                        {certificate.status}
                      </Badge>
                    </div>
                    
                    <p className="text-sm font-medium text-primary">{certificate.course}</p>
                    <p className="text-sm text-muted-foreground">{certificate.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {certificate.issuedDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Issued: {new Date(certificate.issuedDate).toLocaleDateString()}</span>
                        </div>
                      )}
                      <span>Grade: {certificate.grade}</span>
                      {certificate.credits > 0 && <span>Credits: {certificate.credits}</span>}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {certificate.status === "Available" ? (
                    <Button size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  ) : certificate.status === "Processing" ? (
                    <Button size="sm" variant="outline" disabled>
                      <Clock className="h-4 w-4 mr-2" />
                      Processing
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      Not Available
                    </Button>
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
          <CardTitle>Request Documents</CardTitle>
          <CardDescription>Request additional certificates or documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Transcript Request</div>
                <div className="text-xs text-muted-foreground">Official academic transcript</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Character Certificate</div>
                <div className="text-xs text-muted-foreground">Conduct and character</div>
              </div>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <div className="text-center">
                <div className="font-medium">Course Certificate</div>
                <div className="text-xs text-muted-foreground">Specific course completion</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}