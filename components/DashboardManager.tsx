
import React, { useState } from 'react';
import { Course, Student, Instructor, Section, Department, Semester, Enrollment } from '../types';
import { Book, GraduationCap, Users, Calendar, Plus, Trash2, LayoutGrid, BookOpen, Briefcase, Pencil } from 'lucide-react';
import { Button } from './Button';

interface DashboardManagerProps {
  students: Student[];
  instructors: Instructor[];
  courses: Course[];
  sections: Section[];
  departments: Department[];
  semesters: Semester[];
    enrollments: Enrollment[];

  onAddCourse: (course: Omit<Course, 'course_id'>) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (id: number) => void;
  
  onAddSection: (section: Omit<Section, 'section_id' | 'current_enrolled'>) => void;
  onUpdateSection: (section: Section) => void;
  onDeleteSection: (id: number) => void;

  onAddStudent: (student: Omit<Student, 'student_id'>) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (id: number) => void;

  onAddInstructor: (instructor: Omit<Instructor, 'instructor_id'>) => void;
  onUpdateInstructor: (instructor: Instructor) => void;
  onDeleteInstructor: (id: number) => void;
}

type Tab = 'overview' | 'courses' | 'sections' | 'students' | 'instructors';

export const DashboardManager: React.FC<DashboardManagerProps> = ({
  students,
  instructors,
  courses,
  sections,
  departments,
  semesters,
    enrollments,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onAddSection,
  onUpdateSection,
  onDeleteSection,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onAddInstructor,
  onUpdateInstructor,
  onDeleteInstructor
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
    // Modal for viewing enrolled students in a section
    const [isSectionStudentsOpen, setIsSectionStudentsOpen] = useState(false);
    const [selectedSection, setSelectedSection] = useState<Section | null>(null);
    // Modal for viewing student academic details
    const [isStudentDetailsOpen, setIsStudentDetailsOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    // Modal for viewing instructor overview
    const [isInstructorDetailsOpen, setIsInstructorDetailsOpen] = useState(false);
    const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);

  // --- Form States ---
  const [newCourse, setNewCourse] = useState<Partial<Course>>({ department_id: 1, credits: 3 });
  const [newSection, setNewSection] = useState<Partial<Section>>({ capacity: 40, semester_id: 1 });
  const [newStudent, setNewStudent] = useState<Partial<Student>>({ status: 'active', department_id: 1, enrollment_year: new Date().getFullYear() });
    const [newInstructor, setNewInstructor] = useState<Partial<Instructor>>({ department_id: 1, title: 'Giảng viên', instructor_code: '' });

  const resetForms = () => {
    setNewCourse({ department_id: 1, credits: 3 });
    setNewSection({ capacity: 40, semester_id: 1 });
    setNewStudent({ status: 'active', department_id: 1, enrollment_year: new Date().getFullYear() });
    setNewInstructor({ department_id: 1, title: 'Giảng viên', instructor_code: '' });
    setEditingId(null);
  };

  const handleOpenAddModal = () => {
    resetForms();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForms();
  };

  // --- Edit Handlers ---
  const handleEditCourse = (course: Course) => {
    setNewCourse(course);
    setEditingId(course.course_id);
    setIsModalOpen(true);
  };

  const handleEditSection = (section: Section) => {
    setNewSection(section);
    setEditingId(section.section_id);
    setIsModalOpen(true);
  };

    const handleViewSectionStudents = (section: Section) => {
        setSelectedSection(section);
        setIsSectionStudentsOpen(true);
    };

    const handleViewStudent = (student: Student) => {
        setSelectedStudent(student);
        setIsStudentDetailsOpen(true);
    };

    const handleViewInstructor = (instructor: Instructor) => {
        setSelectedInstructor(instructor);
        setIsInstructorDetailsOpen(true);
    };

  const handleEditStudent = (student: Student) => {
    setNewStudent(student);
    setEditingId(student.student_id);
    setIsModalOpen(true);
  };

  const handleEditInstructor = (instructor: Instructor) => {
    setNewInstructor(instructor);
    setEditingId(instructor.instructor_id);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeTab === 'courses') {
        if (editingId) {
            onUpdateCourse({ ...newCourse, course_id: editingId } as Course);
        } else {
            onAddCourse(newCourse as any);
        }
    } else if (activeTab === 'sections') {
        if (editingId) {
            onUpdateSection({ ...newSection, section_id: editingId } as Section);
        } else {
            onAddSection(newSection as any);
        }
    } else if (activeTab === 'students') {
        if (editingId) {
            onUpdateStudent({ ...newStudent, student_id: editingId } as Student);
        } else {
            onAddStudent(newStudent as any);
        }
    } else if (activeTab === 'instructors') {
        if (editingId) {
            onUpdateInstructor({ ...newInstructor, instructor_id: editingId } as Instructor);
        } else {
            onAddInstructor(newInstructor as any);
        }
    }
    
    handleCloseModal();
  };

  // --- Render Helpers ---
  
  const renderTabs = () => (
    <div className="flex overflow-x-auto space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
      {[
        { id: 'overview', label: 'Tổng quan', icon: LayoutGrid },
        { id: 'courses', label: 'Học phần', icon: BookOpen },
        { id: 'sections', label: 'Lớp học phần', icon: Calendar },
        { id: 'students', label: 'Sinh viên', icon: GraduationCap },
        { id: 'instructors', label: 'Giảng viên', icon: Briefcase },
      ].map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as Tab); resetForms(); }}
            className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            <Icon size={16} className="mr-2" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">Học phần</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{courses.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full text-blue-600"><BookOpen size={24}/></div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">Lớp mở (Section)</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{sections.length}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full text-purple-600"><Calendar size={24}/></div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">Sinh viên</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{students.length}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full text-green-600"><GraduationCap size={24}/></div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">Giảng viên</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{instructors.length}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full text-orange-600"><Briefcase size={24}/></div>
        </div>
      </div>
    </div>
  );

  const renderTable = (
    headers: string[], 
    data: any[], 
    renderRow: (item: any) => React.ReactNode,
    emptyMessage: string
  ) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
            <h3 className="font-bold text-gray-700 uppercase text-sm">Danh sách dữ liệu</h3>
            <Button onClick={handleOpenAddModal} size="sm" className="flex items-center gap-1">
                <Plus size={16} /> Thêm mới
            </Button>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map((h, i) => (
                            <th key={i} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                        ))}
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.length > 0 ? data.map(renderRow) : (
                        <tr>
                            <td colSpan={headers.length + 1} className="px-6 py-8 text-center text-gray-500 italic">
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );

  // --- Modal Content ---
  const renderModal = () => {
    if (!isModalOpen) return null;
    
    let title = "";
    let content = null;
    const isEdit = !!editingId;

    if (activeTab === 'courses') {
        title = isEdit ? "Cập nhật Học Phần" : "Thêm Học Phần Mới";
        content = (
            <>
                <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mã học phần</label>
                        <input required type="text" className="w-full border rounded p-2" placeholder="VD: IT101" 
                             value={newCourse.code || ''} onChange={e => setNewCourse({...newCourse, code: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tên học phần</label>
                        <input required type="text" className="w-full border rounded p-2" placeholder="VD: Lập trình C++" 
                             value={newCourse.name || ''} onChange={e => setNewCourse({...newCourse, name: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Số tín chỉ</label>
                            <input required type="number" className="w-full border rounded p-2" 
                                value={newCourse.credits} onChange={e => setNewCourse({...newCourse, credits: parseInt(e.target.value)})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Khoa</label>
                            <select className="w-full border rounded p-2" 
                                value={newCourse.department_id} onChange={e => setNewCourse({...newCourse, department_id: parseInt(e.target.value)})}>
                                {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mô tả</label>
                        <textarea className="w-full border rounded p-2" rows={3} 
                            value={newCourse.description || ''} onChange={e => setNewCourse({...newCourse, description: e.target.value})}></textarea>
                    </div>
                </div>
            </>
        );
    } else if (activeTab === 'sections') {
        title = isEdit ? "Cập nhật Lớp Học Phần" : "Mở Lớp Học Phần (Section)";
        content = (
            <>
                <div className="space-y-3">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Môn học</label>
                        <select required className="w-full border rounded p-2" 
                            value={newSection.course_id || ''} onChange={e => setNewSection({...newSection, course_id: parseInt(e.target.value)})}>
                            <option value="">-- Chọn môn học --</option>
                            {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.name} ({c.code})</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Mã lớp</label>
                            <input required type="text" className="w-full border rounded p-2" placeholder="VD: L01" 
                                value={newSection.section_code || ''} onChange={e => setNewSection({...newSection, section_code: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Sĩ số tối đa</label>
                            <input required type="number" className="w-full border rounded p-2" 
                                value={newSection.capacity} onChange={e => setNewSection({...newSection, capacity: parseInt(e.target.value)})} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Giảng viên</label>
                        <select required className="w-full border rounded p-2" 
                            value={newSection.instructor_id || ''} onChange={e => setNewSection({...newSection, instructor_id: parseInt(e.target.value)})}>
                            <option value="">-- Chọn giảng viên --</option>
                            {instructors.map(i => <option key={i.instructor_id} value={i.instructor_id}>{i.full_name}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Lịch học (Time Slot)</label>
                            <input required type="text" className="w-full border rounded p-2" placeholder="T2 7:00-9:00" 
                                value={newSection.time_slot || ''} onChange={e => setNewSection({...newSection, time_slot: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Phòng học</label>
                            <input required type="text" className="w-full border rounded p-2" placeholder="B1-101" 
                                value={newSection.room || ''} onChange={e => setNewSection({...newSection, room: e.target.value})} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Học kỳ</label>
                        <select className="w-full border rounded p-2" 
                            value={newSection.semester_id} onChange={e => setNewSection({...newSection, semester_id: parseInt(e.target.value)})}>
                            {semesters.map(s => <option key={s.semester_id} value={s.semester_id}>{s.name}</option>)}
                        </select>
                    </div>
                </div>
            </>
        );
    } else if (activeTab === 'students') {
        title = isEdit ? "Cập nhật Sinh Viên" : "Thêm Sinh Viên";
        content = (
             <div className="space-y-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Mã sinh viên</label>
                    <input required type="text" className="w-full border rounded p-2" 
                         value={newStudent.student_code || ''} onChange={e => setNewStudent({...newStudent, student_code: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Họ và tên</label>
                    <input required type="text" className="w-full border rounded p-2" 
                         value={newStudent.full_name || ''} onChange={e => setNewStudent({...newStudent, full_name: e.target.value})} />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input required type="email" className="w-full border rounded p-2" 
                         value={newStudent.email || ''} onChange={e => setNewStudent({...newStudent, email: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Khoa</label>
                        <select className="w-full border rounded p-2" 
                            value={newStudent.department_id} onChange={e => setNewStudent({...newStudent, department_id: parseInt(e.target.value)})}>
                            {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Khóa (Năm)</label>
                        <input required type="number" className="w-full border rounded p-2" 
                             value={newStudent.enrollment_year} onChange={e => setNewStudent({...newStudent, enrollment_year: parseInt(e.target.value)})} />
                    </div>
                </div>
             </div>
        );
    } else if (activeTab === 'instructors') {
        title = isEdit ? "Cập nhật Giảng Viên" : "Thêm Giảng Viên";
            content = (
                 <div className="space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mã giảng viên</label>
                        <input required type="text" className="w-full border rounded p-2" 
                             value={newInstructor.instructor_code || ''} onChange={e => setNewInstructor({...newInstructor, instructor_code: e.target.value})} placeholder="VD: GV001" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Họ và tên</label>
                        <input required type="text" className="w-full border rounded p-2" 
                             value={newInstructor.full_name || ''} onChange={e => setNewInstructor({...newInstructor, full_name: e.target.value})} />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input required type="email" className="w-full border rounded p-2" 
                             value={newInstructor.email || ''} onChange={e => setNewInstructor({...newInstructor, email: e.target.value})} />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Điện thoại</label>
                        <input required type="text" className="w-full border rounded p-2" 
                             value={newInstructor.phone || ''} onChange={e => setNewInstructor({...newInstructor, phone: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Khoa</label>
                            <select className="w-full border rounded p-2" 
                                value={newInstructor.department_id} onChange={e => setNewInstructor({...newInstructor, department_id: parseInt(e.target.value)})}>
                                {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Chức danh</label>
                            <select required className="w-full border rounded p-2" value={newInstructor.title || 'Giảng viên'} onChange={e => setNewInstructor({...newInstructor, title: e.target.value})}>
                                <option value="Giảng viên">Giảng viên</option>
                                <option value="Trợ giảng">Trợ giảng</option>
                            </select>
                        </div>
                    </div>
                 </div>
            );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                    <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 max-h-[70vh] overflow-y-auto">
                        {content}
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Hủy</Button>
                        <Button type="submit" variant="primary">{isEdit ? 'Cập nhật' : 'Thêm mới'}</Button>
                    </div>
                </form>
            </div>
        </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderTabs()}

      {activeTab === 'overview' && renderOverview()}

      {activeTab === 'courses' && renderTable(
        ['Mã HP', 'Tên học phần', 'Tín chỉ', 'Khoa'],
        courses,
        (c: Course) => (
            <tr key={c.course_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-mono text-gray-600">{c.code}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{c.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{c.credits}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{departments.find(d => d.department_id === c.department_id)?.name}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button onClick={() => handleEditCourse(c)} className="text-blue-600 hover:text-blue-800 p-1">
                        <Pencil size={16} />
                    </button>
                    <button onClick={() => onDeleteCourse(c.course_id)} className="text-red-600 hover:text-red-800 p-1">
                        <Trash2 size={16} />
                    </button>
                </td>
            </tr>
        ),
        "Chưa có môn học nào."
      )}

      {activeTab === 'sections' && renderTable(
        ['Mã Lớp', 'Môn học', 'Giảng viên', 'Lịch học', 'Phòng', 'Sĩ số'],
        sections,
        (s: Section) => {
            const course = courses.find(c => c.course_id === s.course_id);
            const instructor = instructors.find(i => i.instructor_id === s.instructor_id);
            return (
                <tr key={s.section_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{s.section_code}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                        <div>{course?.name}</div>
                        <div className="text-xs text-gray-400">{course?.code}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{instructor?.full_name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{s.time_slot}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{s.room}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-700">
                        <div className="font-medium">{s.current_enrolled} / {s.capacity}</div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                            <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${Math.min((s.current_enrolled / (s.capacity || 1)) * 100, 100)}%` }} />
                        </div>
                    </td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                         <button onClick={() => handleViewSectionStudents(s)} className="text-gray-700 hover:text-gray-900 p-1" title="Xem sinh viên">
                            <Users size={16} />
                        </button>
                         <button onClick={() => handleEditSection(s)} className="text-blue-600 hover:text-blue-800 p-1">
                            <Pencil size={16} />
                        </button>
                        <button onClick={() => onDeleteSection(s.section_id)} className="text-red-600 hover:text-red-800 p-1">
                            <Trash2 size={16} />
                        </button>
                    </td>
                </tr>
            );
        },
        "Chưa có lớp học phần nào."
      )}

      {activeTab === 'students' && renderTable(
        ['Mã SV', 'Họ và tên', 'Email', 'Khoa', 'Tình trạng'],
        students,
        (s: Student) => (
            <tr key={s.student_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-mono text-blue-600">{s.student_code}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    <button onClick={() => handleViewStudent(s)} className="text-left hover:underline">
                        {s.full_name}
                    </button>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{s.email}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{departments.find(d => d.department_id === s.department_id)?.code}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{s.status === 'active' ? 'Đang học' : 'Ngừng học'}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                     <button onClick={() => handleEditStudent(s)} className="text-blue-600 hover:text-blue-800 p-1">
                        <Pencil size={16} />
                    </button>
                    <button onClick={() => onDeleteStudent(s.student_id)} className="text-red-600 hover:text-red-800 p-1">
                        <Trash2 size={16} />
                    </button>
                </td>
            </tr>
        ),
        "Chưa có sinh viên."
      )}

      {activeTab === 'instructors' && renderTable(
        ['Mã GV', 'Họ và tên', 'Chức danh', 'Email', 'Khoa'],
        instructors,
        (i: Instructor) => (
            <tr key={i.instructor_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-mono text-blue-600">{i.instructor_code || '-'}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    <button onClick={() => handleViewInstructor(i)} className="text-left hover:underline">
                        {i.full_name}
                    </button>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{i.title}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{i.email}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{departments.find(d => d.department_id === i.department_id)?.code}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                     <button onClick={() => handleEditInstructor(i)} className="text-blue-600 hover:text-blue-800 p-1">
                        <Pencil size={16} />
                    </button>
                    <button onClick={() => onDeleteInstructor(i.instructor_id)} className="text-red-600 hover:text-red-800 p-1">
                        <Trash2 size={16} />
                    </button>
                </td>
            </tr>
        ),
        "Chưa có giảng viên."
      )}

      {/* Section Students Modal */}
      {isSectionStudentsOpen && selectedSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Danh sách sinh viên - {selectedSection.section_code}</h3>
                        <div className="text-sm text-gray-500">{courses.find(c => c.course_id === selectedSection.course_id)?.name}</div>
                    </div>
                    <button onClick={() => { setIsSectionStudentsOpen(false); setSelectedSection(null); }} className="text-gray-400 hover:text-gray-600">&times;</button>
                </div>
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Mã SV</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Họ và tên</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ngày đăng ký</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {enrollments.filter(en => en.section_id === selectedSection.section_id).map(en => {
                                const student = students.find(st => st.student_id === en.student_id);
                                return (
                                    <tr key={en.enrollment_id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-sm font-mono text-blue-600">{student?.student_code}</td>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{student?.full_name}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{student?.email}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{en.enrollment_date}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500 capitalize">{en.status}</td>
                                    </tr>
                                );
                            })}
                            {enrollments.filter(en => en.section_id === selectedSection.section_id).length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500 italic">Chưa có sinh viên nào đăng ký cho lớp này.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                    <Button variant="secondary" onClick={() => { setIsSectionStudentsOpen(false); setSelectedSection(null); }}>Đóng</Button>
                </div>
            </div>
        </div>
      )}

            {/* Student Details Modal */}
            {isStudentDetailsOpen && selectedStudent && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Hồ sơ & Kết quả - {selectedStudent.full_name}</h3>
                                <div className="text-sm text-gray-500">Mã: {selectedStudent.student_code} • Khoa: {departments.find(d => d.department_id === selectedStudent.department_id)?.name}</div>
                            </div>
                            <button onClick={() => { setIsStudentDetailsOpen(false); setSelectedStudent(null); }} className="text-gray-400 hover:text-gray-600">&times;</button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto">
                            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="text-xs text-gray-500">Trạng thái</div>
                                    <div className="font-medium">{selectedStudent.status === 'active' ? 'Đang học' : 'Ngừng học'}</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="text-xs text-gray-500">Email</div>
                                    <div className="font-medium">{selectedStudent.email}</div>
                                </div>
                            </div>

                            <h4 className="text-sm font-bold mb-2">Kết quả / Lịch sử đăng ký</h4>
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Môn</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Lớp</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ngày đăng ký</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tín chỉ</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Điểm / Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {enrollments.filter(en => en.student_id === selectedStudent.student_id).map(en => {
                                        const section = sections.find(sec => sec.section_id === en.section_id);
                                        const course = courses.find(c => c.course_id === section?.course_id);
                                        return (
                                            <tr key={en.enrollment_id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm font-medium text-gray-900">{course?.name}</td>
                                                <td className="px-4 py-3 text-sm text-gray-600">{section?.section_code} • {section?.room}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{en.enrollment_date}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{course?.credits ?? 'N/A'}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{en.grade ?? 'Chưa có điểm'} • {en.status}</td>
                                            </tr>
                                        );
                                    })}
                                    {enrollments.filter(en => en.student_id === selectedStudent.student_id).length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-8 text-center text-gray-500 italic">Chưa có lịch sử đăng ký / điểm cho sinh viên này.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                            <Button variant="secondary" onClick={() => { setIsStudentDetailsOpen(false); setSelectedStudent(null); }}>Đóng</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Instructor Overview Modal */}
            {isInstructorDetailsOpen && selectedInstructor && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Đánh giá giảng viên - {selectedInstructor.full_name}</h3>
                                <div className="text-sm text-gray-500">Mã: {selectedInstructor.instructor_code || '-'}</div>
                            </div>
                            <button onClick={() => { setIsInstructorDetailsOpen(false); setSelectedInstructor(null); }} className="text-gray-400 hover:text-gray-600">&times;</button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto">
                            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="text-xs text-gray-500">Số lớp đang dạy</div>
                                    <div className="font-medium">
                                        {sections.filter(sec => sec.instructor_id === selectedInstructor.instructor_id).length}
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="text-xs text-gray-500">Chức danh</div>
                                    <div className="font-medium">{selectedInstructor.title}</div>
                                </div>
                            </div>

                            <h4 className="text-sm font-bold mb-2">Danh sách lớp đang phụ trách</h4>
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Môn</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Lớp</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Thời gian</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sĩ số</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {sections.filter(sec => sec.instructor_id === selectedInstructor.instructor_id).map(sec => {
                                        const course = courses.find(c => c.course_id === sec.course_id);
                                        return (
                                            <tr key={sec.section_id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm font-medium text-gray-900">{course?.name}</td>
                                                <td className="px-4 py-3 text-sm text-gray-600">{sec.section_code} • {sec.room}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{sec.time_slot}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500">{sec.current_enrolled} / {sec.capacity}</td>
                                            </tr>
                                        );
                                    })}
                                    {sections.filter(sec => sec.instructor_id === selectedInstructor.instructor_id).length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-4 py-8 text-center text-gray-500 italic">Giảng viên hiện không dạy lớp nào.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                            <Button variant="secondary" onClick={() => { setIsInstructorDetailsOpen(false); setSelectedInstructor(null); }}>Đóng</Button>
                        </div>
                    </div>
                </div>
            )}

            {renderModal()}
    </div>
  );
};
