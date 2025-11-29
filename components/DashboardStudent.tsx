
import React, { useState } from 'react';
import { Student, Section, Course, Instructor, Semester } from '../types';
import { Button } from './Button';
import { BookOpen, Calendar, MapPin, User, Search, Clock, AlertCircle } from 'lucide-react';

interface DashboardStudentProps {
  student: Student;
  sections: Section[];
  courses: Course[];
  instructors: Instructor[];
  semesters: Semester[];
  enrolledSectionIds: number[];
  onRegister: (sectionId: number) => void;
  onUnregister: (sectionId: number) => void;
}

export const DashboardStudent: React.FC<DashboardStudentProps> = ({
  student,
  sections,
  courses,
  instructors,
  semesters,
  enrolledSectionIds,
  onRegister,
  onUnregister,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Enrich Section Data
  const enrichedSections = sections.map(section => {
    const course = courses.find(c => c.course_id === section.course_id);
    const instructor = instructors.find(i => i.instructor_id === section.instructor_id);
    const semester = semesters.find(s => s.semester_id === section.semester_id);
    return { ...section, course, instructor, semester };
  });

  const enrolledSections = enrichedSections.filter(s => enrolledSectionIds.includes(s.section_id));
  const totalCredits = enrolledSections.reduce((sum, s) => sum + (s.course?.credits || 0), 0);

  const filteredSections = enrichedSections.filter(s => 
    s.course?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.course?.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.section_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl overflow-hidden">
            {student.avatar ? <img src={student.avatar} alt="Avatar" className="h-full w-full object-cover"/> : <User size={32} />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{student.full_name}</h2>
            <div className="flex gap-3 text-sm text-gray-500">
                <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-700 font-mono">{student.student_code}</span>
                <span>•</span>
                <span>Niên khóa: {student.enrollment_year}</span>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-4 rounded-lg border border-blue-100 text-center md:text-right">
          <p className="text-sm text-blue-600 font-medium uppercase tracking-wide">Tín chỉ đã đăng ký</p>
          <p className="text-3xl font-bold text-blue-700 mt-1">{totalCredits}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <BookOpen size={20} className="text-blue-600"/>
                Đăng ký học phần
                </h3>
                <p className="text-sm text-gray-500 mt-1">Chọn lớp học phần (Section) để đăng ký vào lịch học.</p>
            </div>
            
            <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                type="text" 
                placeholder="Tìm môn học..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Học phần</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lớp / Giảng viên</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thời gian & Địa điểm</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Sĩ số</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {filteredSections.map(section => {
                        const isRegistered = enrolledSectionIds.includes(section.section_id);
                        const isFull = section.current_enrolled >= section.capacity;
                        
                        return (
                            <tr key={section.section_id} className={`hover:bg-gray-50 transition-colors ${isRegistered ? 'bg-blue-50/40' : ''}`}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-900">{section.course?.name}</span>
                                        <span className="text-xs text-gray-500 font-mono mt-1">{section.course?.code} • {section.course?.credits} TC</span>
                                        <span className="text-xs text-gray-400 mt-0.5">{section.semester?.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                                            Lớp: {section.section_code}
                                        </span>
                                        <span className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                            <User size={14} /> {section.instructor?.full_name}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm text-gray-700 flex items-center gap-2">
                                            <Clock size={14} className="text-gray-400"/> {section.time_slot}
                                        </span>
                                        <span className="text-sm text-gray-700 flex items-center gap-2">
                                            <MapPin size={14} className="text-gray-400"/> {section.room}
                                        </span>
                                        <span className="text-xs text-gray-500 flex items-center gap-2 mt-1 border-t border-gray-100 pt-1">
                                            <Calendar size={12} className="text-gray-400"/> 
                                            {formatDate(section.semester?.start_date)} - {formatDate(section.semester?.end_date)}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="text-sm">
                                        <span className={`font-bold ${isFull ? 'text-red-600' : 'text-gray-900'}`}>
                                            {section.current_enrolled}
                                        </span>
                                        <span className="text-gray-400"> / {section.capacity}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                                        <div 
                                            className={`bg-blue-600 h-1.5 rounded-full ${isFull ? 'bg-red-500' : ''}`} 
                                            style={{ width: `${Math.min((section.current_enrolled / section.capacity) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    {isRegistered ? (
                                        <Button 
                                            variant="danger" 
                                            size="sm" 
                                            onClick={() => onUnregister(section.section_id)}
                                        >
                                            Hủy đăng ký
                                        </Button>
                                    ) : (
                                        isFull ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 gap-1">
                                                <AlertCircle size={12} />
                                                Đã đầy
                                            </span>
                                        ) : (
                                            <Button 
                                                variant="primary" 
                                                size="sm" 
                                                onClick={() => onRegister(section.section_id)}
                                            >
                                                Đăng ký
                                            </Button>
                                        )
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                    {filteredSections.length === 0 && (
                        <tr>
                            <td colSpan={5} className="px-6 py-10 text-center text-gray-500 italic">
                                Không tìm thấy lớp học phần nào.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>

      {/* Simple Schedule View (Optional) */}
      {enrolledSections.length > 0 && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar size={20} className="text-blue-600"/>
                  Lịch học dự kiến
              </h3>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {enrolledSections.map(s => (
                    <div key={s.section_id} className="border border-l-4 border-l-blue-500 border-gray-200 p-3 rounded bg-blue-50/20">
                        <div className="font-bold text-gray-900">{s.course?.name}</div>
                        <div className="text-xs font-mono text-gray-500 mb-2">{s.course?.code} - {s.section_code}</div>
                        <div className="text-sm flex items-center gap-2 text-gray-700">
                            <Clock size={14} /> {s.time_slot}
                        </div>
                        <div className="text-sm flex items-center gap-2 text-gray-700 mt-1">
                            <MapPin size={14} /> {s.room}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-2 pt-2 border-t border-gray-200/50">
                            <Calendar size={12} /> 
                            {formatDate(s.semester?.start_date)} - {formatDate(s.semester?.end_date)}
                        </div>
                    </div>
                ))}
              </div>
          </div>
      )}
    </div>
  );
};
