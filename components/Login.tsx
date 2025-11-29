
import React, { useState } from 'react';
import { UserRole } from '../types';
import { GraduationCap, ShieldCheck, ArrowRight, Lock, User } from 'lucide-react';
import { Button } from './Button';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-4xl flex flex-col md:flex-row">
        
        {/* Left Side: Branding & Role Selection */}
        <div className="w-full md:w-5/12 bg-blue-600 p-8 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-8">
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <GraduationCap size={32} className="text-white" />
               </div>
               <h1 className="text-2xl font-bold">UniCredit</h1>
            </div>
            
            <p className="text-blue-100 mb-12">
              Cổng thông tin đăng ký tín chỉ trực tuyến dành cho sinh viên và cán bộ quản lý.
            </p>

            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-wider text-blue-200">Chọn vai trò đăng nhập</p>
              
              <button 
                onClick={() => setRole(UserRole.STUDENT)}
                className={`w-full flex items-center p-3 rounded-lg transition-all ${role === UserRole.STUDENT ? 'bg-white text-blue-600 shadow-lg' : 'bg-blue-700 text-blue-100 hover:bg-blue-500'}`}
              >
                <GraduationCap size={20} className="mr-3" />
                <span className="font-medium">Sinh viên</span>
              </button>

              <button 
                onClick={() => setRole(UserRole.MANAGER)}
                className={`w-full flex items-center p-3 rounded-lg transition-all ${role === UserRole.MANAGER ? 'bg-white text-blue-600 shadow-lg' : 'bg-blue-700 text-blue-100 hover:bg-blue-500'}`}
              >
                <ShieldCheck size={20} className="mr-3" />
                <span className="font-medium">Quản lý</span>
              </button>
            </div>
          </div>
          
          <div className="mt-8 text-xs text-blue-200">
            © 2024 University Credit System
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 bg-white">
          <div className="h-full flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {role === UserRole.STUDENT ? 'Chào mừng trở lại!' : 'Đăng nhập Quản lý'}
            </h2>
            <p className="text-gray-500 mb-8">
              {role === UserRole.STUDENT 
                ? 'Vui lòng nhập mã sinh viên và mật khẩu để tiếp tục.' 
                : 'Truy cập hệ thống quản trị đào tạo.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                   {role === UserRole.STUDENT ? 'Mã sinh viên' : 'Email quản trị'}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type={role === UserRole.STUDENT ? "text" : "email"}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder={role === UserRole.STUDENT ? "Ví dụ: 20240001" : "admin@uni.edu.vn"}
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Mật khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="password"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {role === UserRole.STUDENT && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-gray-600">Ghi nhớ đăng nhập</span>
                  </label>
                  <a href="#" className="text-blue-600 hover:underline">Quên mật khẩu?</a>
                </div>
              )}

              <Button 
                type="submit"
                size="lg" 
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2 group"
              >
                Đăng nhập
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
