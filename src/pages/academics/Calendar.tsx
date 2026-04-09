import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, ChevronLeft, ChevronRight, Clock, MapPin, Users, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Calendar_PAGE = () => {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const days = [];
    
    // Previous month's days
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      days.push({ date: date.getDate(), isCurrentMonth: false, fullDate: date });
    }
    
    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({ date: day, isCurrentMonth: true, fullDate: date });
    }
    
    // Next month's days
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      days.push({ date: day, isCurrentMonth: false, fullDate: date });
    }
    
    return days;
  };

  // School-wide events data for Principal view
  const events = [
    {
      id: 1,
      title: "School-wide Mid-term Examinations",
      date: "2024-02-15",
      time: "9:00 AM - 5:00 PM",
      location: "All Examination Halls",
      type: "exam",
      description: "Mid-term examinations for all grades and subjects",
      attendees: 1250,
      status: "approved"
    },
    {
      id: 2,
      title: "Annual Science Fair",
      date: "2024-02-18",
      time: "9:00 AM - 4:00 PM",
      location: "Main Hall & Science Labs",
      type: "event",
      description: "School-wide science fair and project exhibition for all grades",
      attendees: 800,
      status: "approved"
    },
    {
      id: 3,
      title: "Board of Directors Meeting",
      date: "2024-02-20",
      time: "2:00 PM - 5:00 PM",
      location: "Principal's Conference Room",
      type: "meeting",
      description: "Quarterly board meeting to discuss school policies and budget",
      attendees: 12,
      status: "confirmed"
    },
    {
      id: 4,
      title: "Inter-School Sports Championship",
      date: "2024-02-25",
      time: "8:00 AM - 6:00 PM",
      location: "Main Sports Complex",
      type: "event",
      description: "Annual inter-school sports championship hosting 15 schools",
      attendees: 2500,
      status: "approved"
    },
    {
      id: 5,
      title: "Faculty Development Workshop",
      date: "2024-02-28",
      time: "9:00 AM - 3:00 PM",
      location: "Main Auditorium",
      type: "workshop",
      description: "Professional development workshop for all teaching staff",
      attendees: 85,
      status: "pending"
    }
  ];

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'exam':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'event':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'meeting':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'quiz':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const downloadCalendar = () => {
    // Create calendar data
    const calendarData = {
      month: currentDate.toLocaleString('default', { month: 'long', year: 'numeric' }),
      events: events,
      generatedAt: new Date().toISOString()
    };

    // Create and download file
    const dataStr = JSON.stringify(calendarData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `academic-calendar-${currentDate.getFullYear()}-${currentDate.getMonth() + 1}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Calendar Downloaded",
      description: "Academic calendar has been downloaded successfully.",
    });
  };

  const days = generateCalendarDays();
  const monthYear = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">School Calendar Management</h1>
          <p className="text-muted-foreground mt-1">Manage school-wide events, meetings, and academic schedules</p>
        </div>
        <Button onClick={downloadCalendar} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download Calendar
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {monthYear}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="p-2 text-center font-medium text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => {
                const dayEvents = getEventsForDate(day.fullDate);
                const isToday = day.fullDate.toDateString() === new Date().toDateString();
                
                return (
                  <div
                    key={index}
                    className={`
                      min-h-[80px] p-1 border rounded-lg
                      ${day.isCurrentMonth ? 'bg-background' : 'bg-muted/50'}
                      ${isToday ? 'ring-2 ring-primary' : ''}
                    `}
                  >
                    <div className={`
                      text-sm font-medium mb-1
                      ${day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}
                      ${isToday ? 'text-primary font-bold' : ''}
                    `}>
                      {day.date}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded border ${getEventTypeColor(event.type)}`}
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Events List */}
        <Card>
          <CardHeader>
            <CardTitle>School Events & Activities</CardTitle>
            <CardDescription>All school events requiring principal oversight</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {events.map(event => (
              <div key={event.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium">{event.title}</h4>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={getEventTypeColor(event.type)}>
                      {event.type}
                    </Badge>
                    <Badge variant="outline" className={
                      event.status === 'approved' ? 'bg-green-100 text-green-800 border-green-200' :
                      event.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                      'bg-blue-100 text-blue-800 border-blue-200'
                    }>
                      {event.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{event.description}</p>
                <div className="flex items-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {event.attendees} attendees
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline">Edit Event</Button>
                  <Button size="sm" variant="outline">View Details</Button>
                  {event.status === 'pending' && (
                    <Button size="sm">Approve Event</Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-2xl font-bold">{events.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Attendees</p>
                <p className="text-2xl font-bold">{events.reduce((sum, e) => sum + e.attendees, 0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold">{events.filter(e => e.status === 'approved').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{events.filter(e => e.status === 'pending').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Calendar_PAGE;