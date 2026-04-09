import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { FileText, Upload, Download, Eye, CheckCircle, AlertCircle, Clock, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdmissionsDocuments() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const documentsData = [
    {
      id: "DOC001",
      studentName: "Alice Johnson",
      applicationId: "APP2024001",
      submittedDate: "2024-01-15",
      reviewedDate: "2024-01-18",
      status: "approved",
      reviewer: "Dr. Smith",
      documents: [
        { name: "Birth Certificate", status: "approved", uploadDate: "2024-01-15", size: "2.5 MB" },
        { name: "Previous School Certificate", status: "approved", uploadDate: "2024-01-15", size: "1.8 MB" },
        { name: "Medical Certificate", status: "approved", uploadDate: "2024-01-15", size: "1.2 MB" },
        { name: "Passport Photo", status: "approved", uploadDate: "2024-01-15", size: "0.5 MB" },
        { name: "Parent ID Copy", status: "approved", uploadDate: "2024-01-15", size: "1.1 MB" }
      ]
    },
    {
      id: "DOC002",
      studentName: "Bob Wilson",
      applicationId: "APP2024002",
      submittedDate: "2024-01-16",
      reviewedDate: null,
      status: "pending",
      reviewer: null,
      documents: [
        { name: "Birth Certificate", status: "approved", uploadDate: "2024-01-16", size: "2.2 MB" },
        { name: "Previous School Certificate", status: "rejected", uploadDate: "2024-01-16", size: "1.5 MB", reason: "Document unclear" },
        { name: "Medical Certificate", status: "pending", uploadDate: "2024-01-16", size: "1.3 MB" },
        { name: "Passport Photo", status: "approved", uploadDate: "2024-01-16", size: "0.4 MB" },
        { name: "Parent ID Copy", status: "pending", uploadDate: "2024-01-16", size: "1.0 MB" }
      ]
    },
    {
      id: "DOC003",
      studentName: "Carol Davis",
      applicationId: "APP2024003",
      submittedDate: "2024-01-17",
      reviewedDate: null,
      status: "rejected",
      reviewer: "Dr. Brown",
      documents: [
        { name: "Birth Certificate", status: "approved", uploadDate: "2024-01-17", size: "2.8 MB" },
        { name: "Previous School Certificate", status: "rejected", uploadDate: "2024-01-17", size: "1.9 MB", reason: "Invalid signature" },
        { name: "Medical Certificate", status: "rejected", uploadDate: "2024-01-17", size: "1.1 MB", reason: "Expired certificate" },
        { name: "Passport Photo", status: "approved", uploadDate: "2024-01-17", size: "0.6 MB" },
        { name: "Parent ID Copy", status: "approved", uploadDate: "2024-01-17", size: "1.2 MB" }
      ]
    }
  ];

  const filteredDocuments = documentsData.filter(doc =>
    doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.applicationId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      approved: "default",
      rejected: "destructive",
      pending: "secondary"
    };
    return variants[status] || "secondary";
  };

  const calculateProgress = (documents: any[]) => {
    const total = documents.length;
    const approved = documents.filter(doc => doc.status === "approved").length;
    return (approved / total) * 100;
  };

  const handleDocumentAction = (action: string, docId: string, docName: string) => {
    toast({
      title: `${action} Document`,
      description: `${docName} has been ${action.toLowerCase()}ed.`,
    });
  };

  const stats = {
    total: documentsData.length,
    approved: documentsData.filter(doc => doc.status === "approved").length,
    pending: documentsData.filter(doc => doc.status === "pending").length,
    rejected: documentsData.filter(doc => doc.status === "rejected").length
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Document Management</h1>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Bulk Upload
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Applications</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by student name or application ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <div className="space-y-4">
        {filteredDocuments.map((application) => (
          <Card key={application.id}>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{application.studentName}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Application ID: {application.applicationId} • Submitted: {application.submittedDate}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={getStatusBadge(application.status)}>
                    {application.status}
                  </Badge>
                  {application.reviewer && (
                    <p className="text-xs text-muted-foreground">
                      Reviewed by: {application.reviewer}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Document Review Progress</span>
                  <span>{Math.round(calculateProgress(application.documents))}%</span>
                </div>
                <Progress value={calculateProgress(application.documents)} />
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="documents" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                  <TabsTrigger value="actions">Actions</TabsTrigger>
                </TabsList>
                <TabsContent value="documents" className="space-y-4">
                  <div className="grid gap-4">
                    {application.documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(doc.status)}
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Uploaded: {doc.uploadDate} • Size: {doc.size}
                            </p>
                            {doc.reason && (
                              <p className="text-xs text-red-500">Reason: {doc.reason}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDocumentAction("View", application.id, doc.name)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDocumentAction("Download", application.id, doc.name)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="actions" className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleDocumentAction("Approve", application.id, "All Documents")}
                      disabled={application.status === "approved"}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve All
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDocumentAction("Reject", application.id, "Application")}
                      disabled={application.status === "rejected"}
                    >
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Reject Application
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDocumentAction("Request Resubmission", application.id, "Documents")}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Request Resubmission
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDocumentAction("Download", application.id, "All Documents")}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download All
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}