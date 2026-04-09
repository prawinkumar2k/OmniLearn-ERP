import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Calendar,
  BookOpen,
  Users,
  GraduationCap,
  DollarSign,
  FileText,
  Building,
  Library,
  UserCheck,
  CreditCard,
  Package,
  Trophy,
  Award,
  Microscope,
  CheckSquare,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  Home,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";

interface MenuItem {
  title: string;
  url: string;
  icon: any;
  roles: ('student' | 'staff' | 'principal')[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
  roles: ('student' | 'staff' | 'principal')[];
}

const menuSections: MenuSection[] = [
  {
    title: "Dashboard",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "Overview", url: "/dashboard", icon: Home, roles: ['student', 'staff', 'principal'] },
    ],
  },
  {
    title: "Academics",
    roles: ['staff', 'principal'],
    items: [
      { title: "Academic Calendar", url: "/academics/calendar", icon: Calendar, roles: ['staff', 'principal'] },
      { title: "Subject Setup", url: "/academics/subjects", icon: BookOpen, roles: ['staff', 'principal'] },
      { title: "Assign Teachers", url: "/academics/assignments", icon: Users, roles: ['principal'] },
      { title: "Class Timetable", url: "/academics/timetable", icon: Calendar, roles: ['staff', 'principal'] },
      { title: "Mark Attendance", url: "/academics/attendance", icon: CheckSquare, roles: ['staff', 'principal'] },
      { title: "Student Feedback", url: "/academics/feedback", icon: FileText, roles: ['staff', 'principal'] },
      { title: "Send Notices", url: "/academics/notices", icon: FileText, roles: ['staff', 'principal'] },
    ],
  },
  {
    title: "Students",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "My Profile", url: "/student/profile", icon: Users, roles: ['student'] },
      { title: "My Timetable", url: "/student/timetable", icon: Calendar, roles: ['student'] },
      { title: "My Attendance", url: "/student/attendance", icon: CheckSquare, roles: ['student'] },
      { title: "My Teachers", url: "/student/teachers", icon: Users, roles: ['student'] },
      { title: "Certificates", url: "/student/certificates", icon: Award, roles: ['student'] },
      { title: "Scholarships", url: "/student/scholarships", icon: Trophy, roles: ['student'] },
      { title: "Student Management", url: "/students/management", icon: Users, roles: ['staff', 'principal'] },
    ],
  },
  {
    title: "Teachers",
    roles: ['staff', 'principal'],
    items: [
      { title: "Teaching Dashboard", url: "/teacher/dashboard", icon: GraduationCap, roles: ['staff'] },
      { title: "Assigned Classes", url: "/teacher/classes", icon: BookOpen, roles: ['staff'] },
      { title: "Upload Materials", url: "/teacher/materials", icon: FileText, roles: ['staff'] },
      { title: "Check Progress", url: "/teacher/progress", icon: BarChart3, roles: ['staff'] },
      { title: "Teacher Management", url: "/teachers/management", icon: UserCheck, roles: ['principal'] },
    ],
  },
  {
    title: "Admissions",
    roles: ['principal'],
    items: [
      { title: "Admission Dashboard", url: "/admissions/dashboard", icon: GraduationCap, roles: ['principal'] },
      { title: "New Registration", url: "/admissions/register", icon: Users, roles: ['principal'] },
      { title: "Document Upload", url: "/admissions/documents", icon: FileText, roles: ['principal'] },
      { title: "Student Shortlist", url: "/admissions/shortlist", icon: CheckSquare, roles: ['principal'] },
      { title: "Fee Collection", url: "/admissions/fees", icon: DollarSign, roles: ['principal'] },
    ],
  },
  {
    title: "Online Learning",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "My Subjects", url: "/lms/subjects", icon: BookOpen, roles: ['student'] },
      { title: "Lessons & Materials", url: "/lms/lessons", icon: FileText, roles: ['student'] },
      { title: "Assignments", url: "/lms/assignments", icon: FileText, roles: ['student'] },
      { title: "Tests & Quizzes", url: "/lms/tests", icon: CheckSquare, roles: ['student'] },
      { title: "Online Classes", url: "/lms/classes", icon: Users, roles: ['student'] },
      { title: "LMS Management", url: "/lms/management", icon: BookOpen, roles: ['staff', 'principal'] },
    ],
  },
  {
    title: "Fees & Payments",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "Fee Summary", url: "/fees/summary", icon: DollarSign, roles: ['student'] },
      { title: "Payment History", url: "/fees/history", icon: CreditCard, roles: ['student'] },
      { title: "Fee Management", url: "/fees/management", icon: DollarSign, roles: ['staff', 'principal'] },
      { title: "Fee Structure", url: "/fees/structure", icon: FileText, roles: ['principal'] },
    ],
  },
  {
    title: "Examinations",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "Exam Schedule", url: "/exams/schedule", icon: Calendar, roles: ['student', 'staff', 'principal'] },
      { title: "Hall Tickets", url: "/exams/tickets", icon: FileText, roles: ['student'] },
      { title: "Results", url: "/exams/results", icon: BarChart3, roles: ['student'] },
      { title: "Exam Management", url: "/exams/management", icon: FileText, roles: ['staff', 'principal'] },
      { title: "Question Bank", url: "/exams/questions", icon: BookOpen, roles: ['staff', 'principal'] },
    ],
  },
  {
    title: "Library",
    roles: ['student', 'staff', 'principal'],
    items: [
      { title: "Book Catalog", url: "/library/catalog", icon: Library, roles: ['student', 'staff', 'principal'] },
      { title: "My Books", url: "/library/my-books", icon: BookOpen, roles: ['student', 'staff'] },
      { title: "Digital Books", url: "/library/digital", icon: FileText, roles: ['student', 'staff', 'principal'] },
      { title: "Library Management", url: "/library/management", icon: Library, roles: ['staff', 'principal'] },
    ],
  },
  {
    title: "Staff Management",
    roles: ['principal'],
    items: [
      { title: "Staff List", url: "/staff/list", icon: UserCheck, roles: ['principal'] },
      { title: "Service Records", url: "/staff/records", icon: FileText, roles: ['principal'] },
      { title: "Leave Management", url: "/staff/leave", icon: Calendar, roles: ['principal'] },
      { title: "Evaluations", url: "/staff/evaluations", icon: BarChart3, roles: ['principal'] },
    ],
  },
  {
    title: "Procurement",
    roles: ['principal'],
    items: [
      { title: "Vendor Management", url: "/procurement/vendors", icon: Package, roles: ['principal'] },
      { title: "Purchase Orders", url: "/procurement/orders", icon: FileText, roles: ['principal'] },
      { title: "Inventory", url: "/procurement/inventory", icon: Package, roles: ['principal'] },
    ],
  },
  {
    title: "Reports",
    roles: ['staff', 'principal'],
    items: [
      { title: "Student Performance", url: "/reports/performance", icon: BarChart3, roles: ['staff', 'principal'] },
      { title: "Attendance Reports", url: "/reports/attendance", icon: CheckSquare, roles: ['staff', 'principal'] },
      { title: "Financial Reports", url: "/reports/financial", icon: DollarSign, roles: ['principal'] },
      { title: "Analytics", url: "/reports/analytics", icon: BarChart3, roles: ['principal'] },
    ],
  },
  {
    title: "Settings",
    roles: ['principal'],
    items: [
      { title: "User Management", url: "/settings/users", icon: Users, roles: ['principal'] },
      { title: "System Settings", url: "/settings/system", icon: Settings, roles: ['principal'] },
      { title: "Permissions", url: "/settings/permissions", icon: UserCheck, roles: ['principal'] },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const { profile, signOut } = useAuth();
  const location = useLocation();
  const [openSections, setOpenSections] = useState<string[]>(['Dashboard']);
  const collapsed = state === 'collapsed';

  const toggleSection = (sectionTitle: string) => {
    setOpenSections(prev => 
      prev.includes(sectionTitle) 
        ? prev.filter(s => s !== sectionTitle)
        : [...prev, sectionTitle]
    );
  };

  const isActive = (path: string) => location.pathname === path;
  const getNavClass = (path: string) =>
    isActive(path) 
      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
      : "hover:bg-sidebar-accent/50";

  const filteredSections = menuSections.filter(section => 
    profile && section.roles.includes(profile.role)
  );

  return (
    <Sidebar className={collapsed ? "w-14" : "w-64"} collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-primary rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-sidebar-foreground">EduNav</h2>
              <p className="text-xs text-sidebar-foreground/70 capitalize">{profile?.role} Portal</p>
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="px-2">
        {filteredSections.map((section) => {
          const visibleItems = section.items.filter(item => 
            profile && item.roles.includes(profile.role)
          );

          if (visibleItems.length === 0) return null;

          const isOpen = openSections.includes(section.title);

          return (
            <SidebarGroup key={section.title}>
              <Collapsible open={isOpen} onOpenChange={() => toggleSection(section.title)}>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="group/label cursor-pointer hover:bg-sidebar-accent/50 rounded-md p-2 flex items-center justify-between">
                    {!collapsed && (
                      <>
                        <span>{section.title}</span>
                        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </>
                    )}
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {visibleItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild>
                            <NavLink to={item.url} className={getNavClass(item.url)}>
                              <item.icon className="h-4 w-4" />
                              {!collapsed && <span>{item.title}</span>}
                            </NavLink>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!collapsed ? (
          <div className="space-y-2">
            <div className="text-sm text-sidebar-foreground/70">
              <p className="font-medium">{profile?.full_name}</p>
              <p className="text-xs capitalize">{profile?.role}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={signOut}
              className="w-full"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={signOut}
            className="w-full p-2"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}