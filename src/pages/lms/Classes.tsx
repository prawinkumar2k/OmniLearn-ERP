import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, 
  Calendar, 
  Clock, 
  Users, 
  Play, 
  Mic, 
  MicOff,
  Camera,
  CameraOff,
  Monitor,
  MessageCircle,
  Settings,
  PhoneCall,
  FileText,
  Download,
  Upload,
  Hand,
  Volume2,
  Wifi,
  Signal,
  Search,
  Filter,
  Bell,
  Circle,
  Square
} from "lucide-react";

const liveClasses = [
  {
    id: 1,
    title: "Advanced Calculus - Derivatives Applications",
    subject: "Advanced Mathematics",
    instructor: {
      name: "Dr. Sarah Smith",
      avatar: "/api/placeholder/40/40",
      email: "sarah.smith@edu.com"
    },
    scheduleTime: "2024-02-05T09:00:00",
    duration: 90,
    status: "live",
    participants: 23,
    maxParticipants: 30,
    roomId: "MATH301-240205",
    description: "Exploring real-world applications of derivatives in optimization problems",
    materials: [
      "Derivative Applications.pdf",
      "Practice Problems Set 3.pdf",
      "Optimization Examples.xlsx"
    ],
    isRecorded: true,
    hasBreakoutRooms: true,
    allowsScreenShare: true,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/math301-240205",
    connectionQuality: "excellent"
  },
  {
    id: 2,
    title: "Quantum Mechanics Laboratory Session",
    subject: "Quantum Physics",
    instructor: {
      name: "Prof. Michael Johnson",
      avatar: "/api/placeholder/40/40",
      email: "michael.johnson@edu.com"
    },
    scheduleTime: "2024-02-05T14:00:00",
    duration: 120,
    status: "upcoming",
    participants: 0,
    maxParticipants: 20,
    roomId: "PHYS401-LAB",
    description: "Hands-on experiments with wave-particle duality demonstrations",
    materials: [
      "Lab Manual Chapter 5.pdf",
      "Safety Guidelines.pdf",
      "Equipment Setup Guide.mp4"
    ],
    isRecorded: true,
    hasBreakoutRooms: false,
    allowsScreenShare: true,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/phys401-lab",
    connectionQuality: "good"
  },
  {
    id: 3,
    title: "Organic Chemistry Synthesis Workshop",
    subject: "Organic Chemistry",
    instructor: {
      name: "Dr. Emily Brown",
      avatar: "/api/placeholder/40/40",
      email: "emily.brown@edu.com"
    },
    scheduleTime: "2024-02-05T11:00:00",
    duration: 75,
    status: "ended",
    participants: 18,
    maxParticipants: 25,
    roomId: "CHEM301-SYNTH",
    description: "Step-by-step synthesis mechanisms and reaction pathways",
    materials: [
      "Synthesis Mechanisms.pdf",
      "Reaction Pathways Chart.png",
      "Workshop Recording.mp4"
    ],
    isRecorded: true,
    hasBreakoutRooms: true,
    allowsScreenShare: true,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/chem301-synth",
    connectionQuality: "excellent",
    recordingAvailable: true,
    endedAt: "2024-02-05T12:15:00"
  },
  {
    id: 4,
    title: "Data Structures Algorithm Design Session",
    subject: "Data Structures & Algorithms",
    instructor: {
      name: "Dr. James Wilson",
      avatar: "/api/placeholder/40/40",
      email: "james.wilson@edu.com"
    },
    scheduleTime: "2024-02-06T10:00:00",
    duration: 100,
    status: "upcoming",
    participants: 0,
    maxParticipants: 35,
    roomId: "CS302-ALGO",
    description: "Interactive coding session on binary search trees and graph algorithms",
    materials: [
      "Algorithm Design Patterns.pdf",
      "Code Templates.zip",
      "Visual Algorithm Guide.mp4"
    ],
    isRecorded: true,
    hasBreakoutRooms: true,
    allowsScreenShare: true,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/cs302-algo",
    connectionQuality: "excellent"
  },
  {
    id: 5,
    title: "Modern Literature Discussion Forum",
    subject: "Advanced English Literature",
    instructor: {
      name: "Ms. Lisa Davis",
      avatar: "/api/placeholder/40/40",
      email: "lisa.davis@edu.com"
    },
    scheduleTime: "2024-02-06T15:30:00",
    duration: 60,
    status: "upcoming",
    participants: 0,
    maxParticipants: 22,
    roomId: "ENG401-FORUM",
    description: "Interactive discussion on contemporary themes in modern literature",
    materials: [
      "Discussion Questions.pdf",
      "Reading List.pdf",
      "Literary Analysis Examples.pdf"
    ],
    isRecorded: false,
    hasBreakoutRooms: true,
    allowsScreenShare: false,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/eng401-forum",
    connectionQuality: "good"
  },
  {
    id: 6,
    title: "World History Documentary Review",
    subject: "World History",
    instructor: {
      name: "Mr. David Taylor",
      avatar: "/api/placeholder/40/40",
      email: "david.taylor@edu.com"
    },
    scheduleTime: "2024-02-07T13:00:00",
    duration: 90,
    status: "upcoming",
    participants: 0,
    maxParticipants: 28,
    roomId: "HIST301-DOC",
    description: "Analyzing historical documentaries and their impact on understanding",
    materials: [
      "Documentary Guide.pdf",
      "Analysis Framework.pdf",
      "Historical Context Notes.pdf"
    ],
    isRecorded: true,
    hasBreakoutRooms: false,
    allowsScreenShare: true,
    chatEnabled: true,
    meetingLink: "https://meet.edu.com/hist301-doc",
    connectionQuality: "excellent"
  }
];

const scheduledClasses = [
  {
    id: 7,
    title: "Advanced Mathematics Review Session",
    subject: "Advanced Mathematics",
    instructor: "Dr. Sarah Smith",
    scheduleTime: "2024-02-08T16:00:00",
    duration: 60,
    type: "Review Session"
  },
  {
    id: 8,
    title: "Physics Problem Solving Workshop",
    subject: "Quantum Physics", 
    instructor: "Prof. Michael Johnson",
    scheduleTime: "2024-02-09T10:30:00",
    duration: 90,
    type: "Workshop"
  },
  {
    id: 9,
    title: "Chemistry Lab Makeup Session",
    subject: "Organic Chemistry",
    instructor: "Dr. Emily Brown",
    scheduleTime: "2024-02-09T14:00:00",
    duration: 120,
    type: "Lab Session"
  }
];

export default function LMSClasses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [micEnabled, setMicEnabled] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const { toast } = useToast();

  const filteredClasses = liveClasses.filter(cls => {
    const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.instructor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "All" || cls.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleJoinClass = (cls: typeof liveClasses[0]) => {
    if (cls.status !== "live" && cls.status !== "upcoming") {
      toast({
        title: "Cannot Join",
        description: "This class has ended or is not available.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Joining Class",
      description: `Connecting to "${cls.title}"...`,
    });
  };

  const handleWatchRecording = (cls: typeof liveClasses[0]) => {
    toast({
      title: "Loading Recording",
      description: `Opening recording for "${cls.title}"...`,
    });
  };

  const handleDownloadMaterial = (material: string, className: string) => {
    toast({
      title: "Downloading",
      description: `Downloading ${material} from ${className}...`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live": return "bg-green-100 text-green-800 border-green-200";
      case "upcoming": return "bg-blue-100 text-blue-800 border-blue-200";
      case "ended": return "bg-gray-100 text-gray-800 border-gray-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "live": return <Video className="h-4 w-4" />;
      case "upcoming": return <Calendar className="h-4 w-4" />;
      case "ended": return <Square className="h-4 w-4" />;
      default: return <Video className="h-4 w-4" />;
    }
  };

  const getConnectionIcon = (quality: string) => {
    switch (quality) {
      case "excellent": return <Wifi className="h-4 w-4 text-green-600" />;
      case "good": return <Signal className="h-4 w-4 text-orange-600" />;
      case "poor": return <Signal className="h-4 w-4 text-red-600" />;
      default: return <Signal className="h-4 w-4 text-gray-600" />;
    }
  };

  const liveClassesCount = liveClasses.filter(c => c.status === "live").length;
  const upcomingClassesCount = liveClasses.filter(c => c.status === "upcoming").length;
  const totalParticipants = liveClasses.reduce((sum, c) => sum + c.participants, 0);
  const recordedClassesCount = liveClasses.filter(c => c.recordingAvailable).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-green-600 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3">Live Classes</h1>
            <p className="text-blue-100 text-lg">
              Join interactive sessions and access recorded lectures
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{liveClassesCount}</div>
            <div className="text-blue-100">Live Now</div>
          </div>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Live Classes</p>
                <p className="text-3xl font-bold text-green-700">{liveClassesCount}</p>
                <p className="text-xs text-green-600 mt-1">Active now</p>
              </div>
              <Video className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Upcoming</p>
                <p className="text-3xl font-bold text-blue-700">{upcomingClassesCount}</p>
                <p className="text-xs text-blue-600 mt-1">Today & tomorrow</p>
              </div>
              <Calendar className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Participants</p>
                <p className="text-3xl font-bold text-purple-700">{totalParticipants}</p>
                <p className="text-xs text-purple-600 mt-1">Currently online</p>
              </div>
              <Users className="h-10 w-10 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Recordings</p>
                <p className="text-3xl font-bold text-orange-700">{recordedClassesCount}</p>
                <p className="text-xs text-orange-600 mt-1">Available to watch</p>
              </div>
              <Play className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Controls */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-indigo-800">
            <Settings className="h-6 w-6" />
            Quick Controls
          </CardTitle>
          <CardDescription>Prepare your audio and video settings before joining classes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Button
                variant={micEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => setMicEnabled(!micEnabled)}
                className="gap-2"
              >
                {micEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                {micEnabled ? "Mute" : "Unmute"}
              </Button>
              <Button
                variant={cameraEnabled ? "default" : "outline"}
                size="sm"
                onClick={() => setCameraEnabled(!cameraEnabled)}
                className="gap-2"
              >
                {cameraEnabled ? <Camera className="h-4 w-4" /> : <CameraOff className="h-4 w-4" />}
                {cameraEnabled ? "Stop Video" : "Start Video"}
              </Button>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Volume2 className="h-4 w-4" />
              <span>Audio: Built-in Microphone</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Monitor className="h-4 w-4" />
              <span>Camera: FaceTime HD Camera</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search classes by title, subject, or instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {["All", "live", "upcoming", "ended"].map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className="capitalize"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {status === "All" ? "All" : status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Classes Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Current & Recent Classes</h2>
        <div className="grid gap-6">
          {filteredClasses.map((cls) => (
            <Card key={cls.id} className="hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className={`h-2 bg-gradient-to-r ${
                cls.status === 'live' ? 'from-green-500 to-green-600' :
                cls.status === 'upcoming' ? 'from-blue-500 to-blue-600' :
                'from-gray-500 to-gray-600'
              }`} />
              
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {cls.title}
                      </CardTitle>
                      <Badge variant="outline" className={getStatusColor(cls.status)}>
                        {getStatusIcon(cls.status)}
                        {cls.status.toUpperCase()}
                      </Badge>
                      {cls.status === "live" && (
                        <Badge variant="destructive" className="animate-pulse">
                          <Circle className="h-3 w-3 mr-1" />
                          LIVE
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="max-w-3xl">
                      {cls.subject} • {cls.instructor.name}
                    </CardDescription>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <div className="text-lg font-bold text-primary">
                      {new Date(cls.scheduleTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {cls.duration} minutes
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      {getConnectionIcon(cls.connectionQuality)}
                      <span className="text-xs capitalize">{cls.connectionQuality}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {cls.description}
                </p>

                {/* Instructor Info */}
                <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={cls.instructor.avatar} />
                      <AvatarFallback>{cls.instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{cls.instructor.name}</p>
                      <p className="text-sm text-muted-foreground">{cls.instructor.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{cls.participants}/{cls.maxParticipants}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{cls.duration}min</span>
                    </div>
                  </div>
                </div>

                {/* Class Features */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  {cls.isRecorded && (
                    <div className="flex items-center gap-1">
                      <Circle className="h-4 w-4 text-red-500" />
                      <span>Recording</span>
                    </div>
                  )}
                  {cls.hasBreakoutRooms && (
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>Breakout Rooms</span>
                    </div>
                  )}
                  {cls.allowsScreenShare && (
                    <div className="flex items-center gap-1">
                      <Monitor className="h-4 w-4" />
                      <span>Screen Share</span>
                    </div>
                  )}
                  {cls.chatEnabled && (
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>Chat</span>
                    </div>
                  )}
                </div>

                {/* Class Materials */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Class Materials ({cls.materials.length})</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {cls.materials.slice(0, 3).map((material, index) => (
                      <div key={index} className="flex items-center justify-between text-xs p-2 bg-accent/30 rounded">
                        <div className="flex items-center gap-2">
                          <FileText className="h-3 w-3" />
                          <span className="truncate">{material}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadMaterial(material, cls.title)}
                          className="h-6 w-6 p-0"
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  {cls.status === "live" && (
                    <Button 
                      onClick={() => handleJoinClass(cls)}
                      className="flex-1 bg-green-600 hover:bg-green-700 hover:scale-105 transition-all"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Join Live Class
                    </Button>
                  )}

                  {cls.status === "upcoming" && (
                    <Button 
                      onClick={() => handleJoinClass(cls)}
                      className="flex-1"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Join at {new Date(cls.scheduleTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Button>
                  )}

                  {cls.status === "ended" && cls.recordingAvailable && (
                    <Button 
                      onClick={() => handleWatchRecording(cls)}
                      className="flex-1"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch Recording
                    </Button>
                  )}

                  <Button 
                    variant="outline"
                    onClick={() => toast({ title: "Opening Chat", description: `Starting chat for ${cls.title}...` })}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat
                  </Button>

                  <Button 
                    variant="outline"
                    onClick={() => toast({ title: "Setting Reminder", description: `Reminder set for ${cls.title}` })}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Remind Me
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Scheduled Classes */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Upcoming Schedule</h2>
        <Card>
          <CardHeader>
            <CardTitle>This Week's Classes</CardTitle>
            <CardDescription>Your upcoming class schedule</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {scheduledClasses.map((cls) => (
                <div key={cls.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">
                        {new Date(cls.scheduleTime).getDate()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(cls.scheduleTime).toLocaleDateString([], { month: 'short' })}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium">{cls.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {cls.subject} • {cls.instructor}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      {new Date(cls.scheduleTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {cls.duration} min • {cls.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {filteredClasses.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No classes found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}