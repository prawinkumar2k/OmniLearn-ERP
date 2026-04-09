import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { 
  Bell, 
  Download, 
  Calendar, 
  User, 
  AlertCircle,
  Info,
  CheckCircle,
  Star,
  Clock,
  Eye,
  Plus,
  Send,
  Users,
  Building
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Notices = () => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [newNotice, setNewNotice] = useState("");

  // School-wide notices data for Principal view
  const notices = [
    {
      id: 1,
      title: "Mid-term Examination Schedule Released",
      content: "The mid-term examination schedule for Spring 2024 has been released. All teachers and students should review the schedule. Examination halls will be announced 24 hours before each exam.",
      category: "academic",
      priority: "high",
      publishedBy: "Principal's Office",
      publishedDate: "2024-02-20",
      expiryDate: "2024-03-15",
      attachments: ["midterm_schedule.pdf", "exam_guidelines.pdf"],
      status: "published",
      targetAudience: "All Staff & Students",
      views: 1180,
      isImportant: true
    },
    {
      id: 2,
      title: "Faculty Meeting - Curriculum Review",
      content: "Mandatory faculty meeting scheduled for curriculum review and updates for the next academic year. All department heads must attend. Refreshments will be provided.",
      category: "administrative",
      priority: "high",
      publishedBy: "Academic Director",
      publishedDate: "2024-02-18",
      expiryDate: "2024-02-25",
      attachments: ["agenda.pdf"],
      status: "published",
      targetAudience: "All Faculty",
      views: 85,
      isImportant: true
    },
    {
      id: 3,
      title: "School Network Maintenance - Weekend",
      content: "Scheduled network maintenance will be conducted this weekend. Internet services may be intermittent. IT support will be available for emergency issues only.",
      category: "technical",
      priority: "medium",
      publishedBy: "IT Department",
      publishedDate: "2024-02-15",
      expiryDate: "2024-02-26",
      attachments: [],
      status: "published",
      targetAudience: "All Users",
      views: 650,
      isImportant: false
    },
    {
      id: 4,
      title: "Parent-Teacher Conference Preparation",
      content: "All teachers must prepare detailed progress reports for the upcoming parent-teacher conferences. Templates and guidelines are available in the faculty portal.",
      category: "academic",
      priority: "medium",
      publishedBy: "Vice Principal",
      publishedDate: "2024-02-12",
      expiryDate: "2024-03-05",
      attachments: ["report_template.docx", "guidelines.pdf"],
      status: "published",
      targetAudience: "Teaching Staff",
      views: 120,
      isImportant: true
    },
    {
      id: 5,
      title: "Annual Sports Day - Volunteer Registration",
      content: "We need volunteers for the annual sports day organization. Teachers and staff members interested in helping with event coordination should register by this Friday.",
      category: "event",
      priority: "low",
      publishedBy: "Sports Coordinator",
      publishedDate: "2024-02-10",
      expiryDate: "2024-03-01",
      attachments: ["volunteer_form.pdf"],
      status: "published",
      targetAudience: "All Staff",
      views: 95,
      isImportant: false
    },
    {
      id: 6,
      title: "Budget Review Meeting - Department Heads",
      content: "Department heads are required to attend the budget review meeting for the next fiscal year. Please bring your department's budget proposals and expenditure reports.",
      category: "administrative",
      priority: "high",
      publishedBy: "Finance Director",
      publishedDate: "2024-02-08",
      expiryDate: "2024-02-28",
      attachments: ["budget_template.xlsx"],
      status: "draft",
      targetAudience: "Department Heads",
      views: 25,
      isImportant: true
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'administrative':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'technical':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'financial':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'event':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'health':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'archived':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4" />;
      case 'medium':
        return <Info className="h-4 w-4" />;
      case 'low':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const filterNotices = (category: string) => {
    if (category === "all") return notices;
    if (category === "published") return notices.filter(n => n.status === "published");
    if (category === "draft") return notices.filter(n => n.status === "draft");
    if (category === "important") return notices.filter(n => n.isImportant);
    return notices.filter(n => n.category === category);
  };

  const publishNotice = (noticeId: number) => {
    toast({
      title: "Notice Published",
      description: "The notice has been published successfully to all target audience.",
    });
  };

  const createNotice = () => {
    if (!newNotice.trim()) {
      toast({
        title: "Please enter notice content",
        description: "Notice content cannot be empty.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Notice Created",
      description: "New notice has been created and saved as draft.",
    });
    setNewNotice("");
  };

  const downloadNotice = (notice: any) => {
    const noticeData = {
      title: notice.title,
      content: notice.content,
      publishedBy: notice.publishedBy,
      publishedDate: notice.publishedDate,
      category: notice.category,
      priority: notice.priority,
      targetAudience: notice.targetAudience,
      attachments: notice.attachments,
      downloadedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(noticeData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `notice-${notice.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Notice Downloaded",
      description: `"${notice.title}" has been downloaded successfully.`,
    });
  };

  const downloadAllNotices = () => {
    const reportData = {
      notices: notices,
      summary: {
        total: notices.length,
        published: notices.filter(n => n.status === "published").length,
        draft: notices.filter(n => n.status === "draft").length,
        important: notices.filter(n => n.isImportant).length,
        totalViews: notices.reduce((sum, n) => sum + n.views, 0),
        categories: [...new Set(notices.map(n => n.category))]
      },
      generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'school-notices-report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "All Notices Downloaded",
      description: "Complete notices report has been downloaded successfully.",
    });
  };

  const publishedCount = notices.filter(n => n.status === "published").length;
  const draftCount = notices.filter(n => n.status === "draft").length;
  const importantCount = notices.filter(n => n.isImportant).length;
  const totalViews = notices.reduce((sum, n) => sum + n.views, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notice Management</h1>
          <p className="text-muted-foreground mt-1">Create, manage, and distribute school-wide notices and announcements</p>
        </div>
        <div className="flex gap-2">
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Create Notice
          </Button>
          <Button variant="outline" onClick={downloadAllNotices} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bell className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Notices</p>
                <p className="text-2xl font-bold">{notices.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-2xl font-bold">{publishedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Drafts</p>
                <p className="text-2xl font-bold">{draftCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Star className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Important</p>
                <p className="text-2xl font-bold">{importantCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Eye className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{totalViews}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notices Management */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="all">All ({notices.length})</TabsTrigger>
          <TabsTrigger value="published">Published ({publishedCount})</TabsTrigger>
          <TabsTrigger value="draft">Drafts ({draftCount})</TabsTrigger>
          <TabsTrigger value="important">Important ({importantCount})</TabsTrigger>
          <TabsTrigger value="academic">Academic</TabsTrigger>
          <TabsTrigger value="administrative">Administrative</TabsTrigger>
          <TabsTrigger value="create">Create New</TabsTrigger>
        </TabsList>
        
        <TabsContent value={selectedCategory} className="space-y-4">
          {selectedCategory === "create" ? (
            <Card>
              <CardHeader>
                <CardTitle>Create New Notice</CardTitle>
                <CardDescription>Compose and publish notices for school community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Notice Content</label>
                  <Textarea
                    placeholder="Enter notice title and content. Include all important details, dates, and instructions..."
                    value={newNotice}
                    onChange={(e) => setNewNotice(e.target.value)}
                    className="mt-1"
                    rows={8}
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-sm font-medium">Category</label>
                    <select className="w-full mt-1 p-2 border rounded">
                      <option value="academic">Academic</option>
                      <option value="administrative">Administrative</option>
                      <option value="event">Event</option>
                      <option value="technical">Technical</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium">Priority</label>
                    <select className="w-full mt-1 p-2 border rounded">
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium">Target Audience</label>
                    <select className="w-full mt-1 p-2 border rounded">
                      <option value="all">All Staff & Students</option>
                      <option value="faculty">Faculty Only</option>
                      <option value="students">Students Only</option>
                      <option value="parents">Parents</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={createNotice} className="flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Save as Draft
                  </Button>
                  <Button variant="outline" onClick={createNotice} className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    Publish Immediately
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filterNotices(selectedCategory).map(notice => (
                <Card key={notice.id} className={`hover:shadow-lg transition-shadow ${notice.status === 'draft' ? 'border-yellow-200 bg-yellow-50/50' : ''}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="flex items-center gap-2">
                          {getPriorityIcon(notice.priority)}
                          {notice.title}
                          {notice.isImportant && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
                          {notice.status === 'draft' && (
                            <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">
                              Draft
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {notice.publishedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(notice.publishedDate).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {notice.targetAudience}
                          </span>
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={getCategoryColor(notice.category)}>
                          {notice.category}
                        </Badge>
                        <Badge variant="outline" className={getPriorityColor(notice.priority)}>
                          {notice.priority}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(notice.status)}>
                          {notice.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{notice.content}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {notice.views} views
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Expires: {new Date(notice.expiryDate).toLocaleDateString()}
                      </div>
                    </div>
                    
                    {notice.attachments.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Attachments:</p>
                        <div className="flex flex-wrap gap-2">
                          {notice.attachments.map((file, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              onClick={() => downloadNotice(notice)}
                              className="flex items-center gap-1"
                            >
                              <Download className="h-3 w-3" />
                              {file}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex gap-2">
                        {notice.status === 'draft' && (
                          <Button 
                            size="sm"
                            onClick={() => publishNotice(notice.id)}
                            className="flex items-center gap-1"
                          >
                            <Send className="h-3 w-3" />
                            Publish Notice
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          View Analytics
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => downloadNotice(notice)}
                          className="flex items-center gap-1"
                        >
                          <Download className="h-3 w-3" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Communication Tools</CardTitle>
          <CardDescription>Quick access to communication features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Emergency Announcement
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Parent Notification
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              Department Circular
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              Email Broadcast
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notices;