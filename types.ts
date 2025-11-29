
// Database Schema mappings

export interface Department {
  department_id: number;
  name: string;
  code: string;
}

export interface Student {
  student_id: number;
  student_code: string;
  full_name: string;
  email: string;
  phone: string;
  department_id: number;
  enrollment_year: number;
  status: 'active' | 'inactive';
  avatar?: string; // Optional UI helper
}

export interface Instructor {
  instructor_id: number;
  instructor_code?: string;
  full_name: string;
  email: string;
  phone: string;
  department_id: number;
  title: string;
}

export interface Course {
  course_id: number;
  code: string;
  name: string;
  credits: number;
  description: string;
  prerequisite_id?: number;
  department_id: number;
}

export interface Semester {
  semester_id: number;
  name: string;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

export interface Section {
  section_id: number;
  course_id: number;
  instructor_id: number;
  semester_id: number;
  section_code: string; // e.g., 'A1'
  time_slot: string; // e.g., 'T2 8:00-10:00'
  room: string;
  capacity: number;
  current_enrolled: number;
}

export interface Enrollment {
  enrollment_id: number;
  student_id: number;
  section_id: number;
  enrollment_date: string;
  grade?: string;
  status: 'pending' | 'approved' | 'dropped';
}

// App specific types
export enum UserRole {
  STUDENT = 'STUDENT',
  MANAGER = 'MANAGER'
}

export interface Manager {
  id: string;
  name: string;
  role: UserRole.MANAGER;
}

export type CurrentUser = (Student & { role: UserRole.STUDENT }) | Manager;
