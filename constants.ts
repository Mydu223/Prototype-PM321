
import { Department, Student, Instructor, Course, Semester, Section, Enrollment, UserRole, Manager } from './types';

export const DEPARTMENTS: Department[] = [
  { department_id: 1, name: 'Công nghệ Thông tin', code: 'IT' },
  { department_id: 2, name: 'Kinh tế', code: 'ECO' },
  { department_id: 3, name: 'Toán học', code: 'MATH' }
];

export const STUDENTS: Student[] = [
  {
    student_id: 1,
    student_code: '20240001',
    full_name: 'Nguyễn Văn Sinh',
    email: 'sinhvien@uni.edu.vn',
    phone: '0901234567',
    department_id: 1,
    enrollment_year: 2024,
    status: 'active',
    avatar: 'https://picsum.photos/100/100'
  },
  {
    student_id: 2,
    student_code: '20240002',
    full_name: 'Lê Thị Hoa',
    email: 'hoa.le@uni.edu.vn',
    phone: '0909876543',
    department_id: 2,
    enrollment_year: 2024,
    status: 'active'
  }
];

export const INSTRUCTORS: Instructor[] = [
  {
    instructor_id: 1,
    instructor_code: 'GV001',
    full_name: 'TS. Nguyễn Văn A',
    email: 'nva@uni.edu.vn',
    phone: '0912345678',
    department_id: 1,
    title: 'Giảng viên chính'
  },
  {
    instructor_id: 2,
    instructor_code: 'GV002',
    full_name: 'ThS. Trần Thị B',
    email: 'ttb@uni.edu.vn',
    phone: '0923456789',
    department_id: 1,
    title: 'Giảng viên'
  },
  {
    instructor_id: 3,
    instructor_code: 'GV003',
    full_name: 'GS. Lê Văn C',
    email: 'lvc@uni.edu.vn',
    phone: '0934567890',
    department_id: 3,
    title: 'Giáo sư'
  }
];

export const COURSES: Course[] = [
  {
    course_id: 1,
    code: 'IT101',
    name: 'Nhập môn Lập trình',
    credits: 3,
    description: 'Các khái niệm cơ bản về lập trình C++.',
    department_id: 1
  },
  {
    course_id: 2,
    code: 'IT102',
    name: 'Cấu trúc dữ liệu & Giải thuật',
    credits: 4,
    description: 'Các cấu trúc dữ liệu nâng cao.',
    prerequisite_id: 1,
    department_id: 1
  },
  {
    course_id: 3,
    code: 'MATH201',
    name: 'Xác suất thống kê',
    credits: 3,
    description: 'Lý thuyết xác suất ứng dụng.',
    department_id: 3
  },
  {
    course_id: 4,
    code: 'WEB301',
    name: 'Lập trình Web Frontend',
    credits: 3,
    description: 'ReactJS, HTML5, CSS3.',
    department_id: 1
  }
];

export const SEMESTERS: Semester[] = [
  {
    semester_id: 1,
    name: 'HK1-2024-2025',
    start_date: '2024-08-15',
    end_date: '2024-12-30',
    is_active: true
  }
];

export const SECTIONS: Section[] = [
  {
    section_id: 101,
    course_id: 1,
    instructor_id: 1,
    semester_id: 1,
    section_code: 'L01',
    time_slot: 'Thứ 2, 7:00-11:00',
    room: 'B1-201',
    capacity: 50,
    current_enrolled: 45
  },
  {
    section_id: 102,
    course_id: 1,
    instructor_id: 2,
    semester_id: 1,
    section_code: 'L02',
    time_slot: 'Thứ 4, 13:00-17:00',
    room: 'B1-202',
    capacity: 40,
    current_enrolled: 10
  },
  {
    section_id: 103,
    course_id: 2,
    instructor_id: 1,
    semester_id: 1,
    section_code: 'L01',
    time_slot: 'Thứ 3, 7:00-11:00',
    room: 'A2-305',
    capacity: 45,
    current_enrolled: 45
  },
  {
    section_id: 104,
    course_id: 3,
    instructor_id: 3,
    semester_id: 1,
    section_code: 'L01',
    time_slot: 'Thứ 6, 7:00-11:00',
    room: 'C1-101',
    capacity: 100,
    current_enrolled: 88
  },
  {
    section_id: 105,
    course_id: 4,
    instructor_id: 2,
    semester_id: 1,
    section_code: 'L01',
    time_slot: 'Thứ 5, 13:00-17:00',
    room: 'LAB-01',
    capacity: 30,
    current_enrolled: 5
  }
];

export const ENROLLMENTS: Enrollment[] = [
  {
    enrollment_id: 1,
    student_id: 1,
    section_id: 101,
    enrollment_date: '2024-08-01',
    status: 'approved'
  }
];

export const MOCK_MANAGER: Manager = {
  id: 'm1',
  name: 'Trần Quản Lý',
  role: UserRole.MANAGER
};
