import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

// Student Pages
import StudentProfile from "./pages/student/Profile";
import StudentTimetable from "./pages/student/Timetable";
import StudentAttendance from "./pages/student/Attendance";
import StudentTeachers from "./pages/student/Teachers";
import StudentCertificates from "./pages/student/Certificates";
import StudentScholarships from "./pages/student/Scholarships";

// LMS Pages
import LMSSubjects from "./pages/lms/Subjects";
import LMSLessons from "./pages/lms/Lessons";
import LMSAssignments from "./pages/lms/Assignments";
import LMSTests from "./pages/lms/Tests";
import LMSClasses from "./pages/lms/Classes";
import LMSManagement from "./pages/lms/Management";

// Fees Pages
import FeesSummary from "./pages/fees/Summary";
import FeesHistory from "./pages/fees/History";

// Exams Pages
import ExamsSchedule from "./pages/exams/Schedule";
import ExamsTickets from "./pages/exams/Tickets";
import ExamsResults from "./pages/exams/Results";

// Library Pages
import LibraryCatalog from "./pages/library/Catalog";
import LibraryMyBooks from "./pages/library/MyBooks";
import LibraryDigital from "./pages/library/Digital";

// Teacher Pages
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherClasses from "./pages/teacher/Classes";

// Fees Management Pages
import FeesManagement from "./pages/fees/Management";
import FeesStructure from "./pages/fees/Structure";

// Exams Management Pages
import ExamsManagement from "./pages/exams/Management";
import ExamQuestions from "./pages/exams/Questions";

// Library Management Pages
import LibraryManagement from "./pages/library/Management";

// Admin/Settings Pages
import UserManagement from "./pages/settings/Users";

// Academic Pages
import AcademicCalendar from "./pages/academics/Calendar";
import AcademicSubjects from "./pages/academics/Subjects";
import AcademicAssignments from "./pages/academics/Assignments";
import AcademicTimetable from "./pages/academics/Timetable";
import AcademicAttendance from "./pages/academics/Attendance";
import AcademicNotices from "./pages/academics/Notices";
import AcademicFeedback from "./pages/academics/Feedback";

// Management Pages
import StudentsManagement from "./pages/students/Management";
import TeachersManagement from "./pages/teachers/Management";
import AdmissionsDashboard from "./pages/admissions/Dashboard";

// Additional Admissions Pages
import AdmissionsRegister from "./pages/admissions/Register";
import AdmissionsDocuments from "./pages/admissions/Documents";
import AdmissionsShortlist from "./pages/admissions/Shortlist";
import AdmissionsFees from "./pages/admissions/Fees";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Student Routes */}
            <Route 
              path="/student/profile" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentProfile />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/timetable" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentTimetable />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/attendance" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentAttendance />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/teachers" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentTeachers />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/certificates" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentCertificates />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/scholarships" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <StudentScholarships />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* LMS Routes */}
            <Route 
              path="/lms/subjects" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <LMSSubjects />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lms/lessons" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <LMSLessons />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lms/assignments" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <LMSAssignments />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lms/tests" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <LMSTests />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lms/classes" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <LMSClasses />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lms/management" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <LMSManagement />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Fees Routes */}
            <Route 
              path="/fees/summary" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <FeesSummary />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/fees/history" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <FeesHistory />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Exams Routes */}
            <Route 
              path="/exams/schedule" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <ExamsSchedule />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/exams/tickets" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <ExamsTickets />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/exams/results" 
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <DashboardLayout>
                    <ExamsResults />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Fees Management Routes */}
            <Route 
              path="/fees/management" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <FeesManagement />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/fees/structure" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <FeesStructure />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* Exams Management Routes */}
            <Route 
              path="/exams/management" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <ExamsManagement />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/exams/questions" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <ExamQuestions />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* Library Routes */}
            <Route 
              path="/library/catalog" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <LibraryCatalog />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/library/my-books" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff']}>
                  <DashboardLayout>
                    <LibraryMyBooks />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/library/digital" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <LibraryDigital />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/library/management" 
              element={
                <ProtectedRoute allowedRoles={['principal', 'staff']}>
                  <DashboardLayout>
                    <LibraryManagement />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Teacher Routes */}
            <Route 
              path="/teacher/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['staff']}>
                  <DashboardLayout>
                    <TeacherDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/teacher/classes" 
              element={
                <ProtectedRoute allowedRoles={['staff']}>
                  <DashboardLayout>
                    <TeacherClasses />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Admin/Settings Routes */}
            <Route 
              path="/settings/users" 
              element={
                <ProtectedRoute allowedRoles={['principal']}>
                  <DashboardLayout>
                    <UserManagement />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Academic Routes */}
            <Route 
              path="/academics/calendar" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicCalendar />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/subjects" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicSubjects />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/assignments" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicAssignments />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/timetable" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicTimetable />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/attendance" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicAttendance />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/notices" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicNotices />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/academics/feedback" 
              element={
                <ProtectedRoute allowedRoles={['student', 'staff', 'principal']}>
                  <DashboardLayout>
                    <AcademicFeedback />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
             />
             
             {/* Management Routes */}
             <Route 
               path="/students/management" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <StudentsManagement />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/teachers/management" 
               element={
                 <ProtectedRoute allowedRoles={['principal']}>
                   <DashboardLayout>
                     <TeachersManagement />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/admissions/dashboard" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <AdmissionsDashboard />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/admissions/register" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <AdmissionsRegister />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/admissions/documents" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <AdmissionsDocuments />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/admissions/shortlist" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <AdmissionsShortlist />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
             <Route 
               path="/admissions/fees" 
               element={
                 <ProtectedRoute allowedRoles={['principal', 'staff']}>
                   <DashboardLayout>
                     <AdmissionsFees />
                   </DashboardLayout>
                 </ProtectedRoute>
               } 
             />
            
             {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
