
import React, { useState } from 'react';
import { Login } from './components/Login';
import { DashboardStudent } from './components/DashboardStudent';
import { DashboardManager } from './components/DashboardManager';
import { UserRole, Student, CurrentUser, Section, Enrollment, Course, Instructor } from './types';
import { 
  DEPARTMENTS, STUDENTS, INSTRUCTORS, COURSES, SEMESTERS, SECTIONS, ENROLLMENTS, MOCK_MANAGER 
} from './constants';
import { LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  
  // Mock Database Tables (Stateful for CRUD operations)
  const [sections, setSections] = useState<Section[]>(SECTIONS);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(ENROLLMENTS);
  const [students, setStudents] = useState<Student[]>(STUDENTS);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [instructors, setInstructors] = useState<Instructor[]>(INSTRUCTORS);

  const handleLogin = (role: UserRole) => {
    if (role === UserRole.STUDENT) {
      // Mock Login: Pick the first student for demo
      const student = students[0];
      setCurrentUser({ ...student, role: UserRole.STUDENT });
    } else if (role === UserRole.MANAGER) {
      setCurrentUser(MOCK_MANAGER);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // --- Actions for Students ---
  const handleRegisterSection = (sectionId: number) => {
    if (!currentUser || currentUser.role !== UserRole.STUDENT) return;
    
    const studentId = currentUser.student_id;
    
    // 1. Check if already enrolled in this section
    if (enrollments.some(e => e.student_id === studentId && e.section_id === sectionId)) {
      return;
    }

    // 2. Check capacity
    const sectionIndex = sections.findIndex(s => s.section_id === sectionId);
    if (sectionIndex === -1) return;
    const section = sections[sectionIndex];
    
    if (section.current_enrolled >= section.capacity) {
      alert("Lớp học phần này đã đầy!");
      return;
    }

    // 3. Check if already enrolled in ANY section of the SAME course
    const courseId = section.course_id;
    const alreadyEnrolledInCourse = enrollments.some(e => {
        if (e.student_id !== studentId) return false;
        const enrolledSection = sections.find(s => s.section_id === e.section_id);
        return enrolledSection && enrolledSection.course_id === courseId;
    });

    if (alreadyEnrolledInCourse) {
        alert("Bạn đã đăng ký một lớp khác của môn học này rồi.");
        return;
    }

    // 4. Execute Registration
    const newEnrollment: Enrollment = {
        enrollment_id: Date.now(),
        student_id: studentId,
        section_id: sectionId,
        enrollment_date: new Date().toISOString().split('T')[0],
        status: 'pending'
    };

    setEnrollments(prev => [...prev, newEnrollment]);

    // 5. Update Section Count
    const updatedSections = [...sections];
    updatedSections[sectionIndex] = {
        ...section,
        current_enrolled: section.current_enrolled + 1
    };
    setSections(updatedSections);
  };

  const handleUnregisterSection = (sectionId: number) => {
    if (!currentUser || currentUser.role !== UserRole.STUDENT) return;
    const studentId = currentUser.student_id;

    const existingEnrollment = enrollments.find(e => e.student_id === studentId && e.section_id === sectionId);
    if (!existingEnrollment) return;

    setEnrollments(prev => prev.filter(e => e.enrollment_id !== existingEnrollment.enrollment_id));

    const sectionIndex = sections.findIndex(s => s.section_id === sectionId);
    if (sectionIndex !== -1) {
        const updatedSections = [...sections];
        updatedSections[sectionIndex] = {
            ...updatedSections[sectionIndex],
            current_enrolled: Math.max(0, updatedSections[sectionIndex].current_enrolled - 1)
        };
        setSections(updatedSections);
    }
  };

  // --- Actions for Managers ---

  // Course Management
  const handleAddCourse = (newCourse: Omit<Course, 'course_id'>) => {
    const course: Course = { ...newCourse, course_id: Date.now() };
    setCourses([...courses, course]);
  };
  const handleUpdateCourse = (updatedCourse: Course) => {
    setCourses(courses.map(c => c.course_id === updatedCourse.course_id ? updatedCourse : c));
  };
  const handleDeleteCourse = (id: number) => {
    if (sections.some(s => s.course_id === id)) {
        alert("Không thể xóa học phần này vì đang có lớp mở.");
        return;
    }
    setCourses(courses.filter(c => c.course_id !== id));
  };

  // Section Management
  const handleAddSection = (newSection: Omit<Section, 'section_id' | 'current_enrolled'>) => {
    const section: Section = { ...newSection, section_id: Date.now(), current_enrolled: 0 };
    setSections([...sections, section]);
  };
  const handleUpdateSection = (updatedSection: Section) => {
    setSections(sections.map(s => s.section_id === updatedSection.section_id ? updatedSection : s));
  };
  const handleDeleteSection = (id: number) => {
    if (enrollments.some(e => e.section_id === id)) {
        alert("Không thể xóa lớp này vì đã có sinh viên đăng ký.");
        return;
    }
    setSections(sections.filter(s => s.section_id !== id));
  };

  // Student Management
  const handleAddStudent = (newStudent: Omit<Student, 'student_id'>) => {
    const student: Student = { ...newStudent, student_id: Date.now() };
    setStudents([...students, student]);
  };
  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(students.map(s => s.student_id === updatedStudent.student_id ? updatedStudent : s));
  };
  const handleDeleteStudent = (id: number) => {
    setStudents(students.filter(s => s.student_id !== id));
    // Also remove enrollments
    setEnrollments(enrollments.filter(e => e.student_id !== id));
  };

  // Instructor Management
  const handleAddInstructor = (newInstructor: Omit<Instructor, 'instructor_id'>) => {
    const instructor: Instructor = { ...newInstructor, instructor_id: Date.now() };
    setInstructors([...instructors, instructor]);
  };
  const handleUpdateInstructor = (updatedInstructor: Instructor) => {
    setInstructors(instructors.map(i => i.instructor_id === updatedInstructor.instructor_id ? updatedInstructor : i));
  };
  const handleDeleteInstructor = (id: number) => {
    if (sections.some(s => s.instructor_id === id)) {
        alert("Giảng viên này đang dạy lớp, không thể xóa.");
        return;
    }
    setInstructors(instructors.filter(i => i.instructor_id !== id));
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-bold text-xl text-blue-700 tracking-tight flex items-center gap-2">
                UniCredit
            </div>
            <div className="h-6 w-px bg-gray-200 mx-1"></div>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-xs font-semibold text-blue-700 border border-blue-100">
              {currentUser.role === UserRole.STUDENT ? 'Cổng Sinh Viên' : 'Cổng Quản Lý'}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-sm font-bold text-gray-800 leading-tight">
                  {currentUser.role === UserRole.MANAGER ? currentUser.name : currentUser.full_name}
                </span>
                <span className="text-xs text-gray-500">
                    {currentUser.role === UserRole.STUDENT ? currentUser.student_code : 'Admin'}
                </span>
             </div>
             <button 
                onClick={handleLogout} 
                className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
                title="Đăng xuất"
             >
                <LogOut size={18} />
                <span className="hidden sm:inline text-sm font-medium">Thoát</span>
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {currentUser.role === UserRole.STUDENT ? (
          <DashboardStudent 
            student={currentUser as Student}
            sections={sections}
            courses={courses}
            instructors={instructors}
            semesters={SEMESTERS}
            enrolledSectionIds={enrollments
                .filter(e => e.student_id === (currentUser as Student).student_id)
                .map(e => e.section_id)}
            onRegister={handleRegisterSection}
            onUnregister={handleUnregisterSection}
          />
        ) : (
          <DashboardManager 
            students={students}
            instructors={instructors}
            courses={courses}
            sections={sections}
            departments={DEPARTMENTS}
            semesters={SEMESTERS}
            enrollments={enrollments}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
            onAddSection={handleAddSection}
            onUpdateSection={handleUpdateSection}
            onDeleteSection={handleDeleteSection}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
            onAddInstructor={handleAddInstructor}
            onUpdateInstructor={handleUpdateInstructor}
            onDeleteInstructor={handleDeleteInstructor}
          />
        )}
      </main>
    </div>
  );
};

export default App;
