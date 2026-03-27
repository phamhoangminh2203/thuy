import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  Calendar,
  BarChart3,
  History,
  Settings,
  Database,
  Plus,
  MoreHorizontal,
  Bell,
  Search,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  X,
  Clock,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';

const data = [
  { name: 'T2', value: 40 },
  { name: 'T3', value: 30 },
  { name: 'T4', value: 20 },
  { name: 'T5', value: 27 },
  { name: 'T6', value: 18 },
  { name: 'T7', value: 23 },
  { name: 'CN', value: 34 },
];

export const AdminDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState('Dashboard');
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false);

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Đã thêm nhân viên mới thành công!');
    setIsAddStaffModalOpen(false);
  };

  const handleExportReport = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: 'Đang chuẩn bị báo cáo...',
      success: 'Báo cáo đã được tải xuống!',
      error: 'Lỗi khi xuất báo cáo.',
    });
  };

  const handleBackup = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 3000)), {
      loading: 'Đang tiến hành sao lưu dữ liệu...',
      success: 'Sao lưu hoàn tất! (25/03/2026 11:22)',
      error: 'Lỗi sao lưu.',
    });
  };

  const renderContent = () => {
    switch (activeView) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                label="Ca khám tháng này"
                value="284"
                trend="+18%"
                trendUp={true}
                sub="so tháng trước"
                color="border-sage-primary"
              />
              <StatCard
                label="Tỉ lệ tái khám"
                value="67%"
                trend="+5%"
                trendUp={true}
                sub="mục tiêu 70%"
                color="border-emerald-500"
              />
              <StatCard
                label="Lịch hẹn hôm nay"
                value="12"
                sub="3 chưa xác nhận"
                color="border-blue-500"
              />
              <StatCard
                label="Recall thành công"
                value="43%"
                trend="-2%"
                trendUp={false}
                sub="tuần này"
                color="border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Staff Table */}
              <div className="lg:col-span-2 bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-sage-text-main">Tài khoản nhân viên</h3>
                  <button className="text-[10px] font-bold text-sage-primary hover:underline">+ Thêm</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest border-b border-sage-border">
                        <th className="text-left pb-4">Nhân viên</th>
                        <th className="text-left pb-4">Vai trò</th>
                        <th className="text-left pb-4">Trạng thái</th>
                        <th className="text-left pb-4">Đăng nhập cuối</th>
                        <th className="text-right pb-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sage-border">
                      <StaffRow
                        name="Dr. Trần Linh"
                        email="linh@pawclinic.vn"
                        role="Admin"
                        status="Online"
                        lastLogin="Hôm nay"
                        initials="TL"
                      />
                      <StaffRow
                        name="Dr. Nguyễn Minh"
                        email="minh@pawclinic.vn"
                        role="Bác sĩ"
                        status="Online"
                        lastLogin="Hôm nay"
                        initials="NM"
                      />
                      <StaffRow
                        name="Phạm Hương"
                        email="huong@pawclinic.vn"
                        role="Lễ tân"
                        status="Online"
                        lastLogin="Hôm nay"
                        initials="PH"
                      />
                      <StaffRow
                        name="Lê Ngân"
                        email="ngan@pawclinic.vn"
                        role="Lễ tân"
                        status="Offline"
                        lastLogin="Hôm qua"
                        initials="LN"
                      />
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Activity Log */}
              <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-sage-text-main">Nhật ký thao tác</h3>
                  <span className="text-[10px] font-bold text-sage-text-sub uppercase">Hôm nay</span>
                </div>
                <div className="space-y-6">
                  <ActivityItem
                    user="Dr. Nguyễn Minh"
                    action="tạo bệnh án"
                    target="BA-2026-00421"
                    time="08:32"
                    color="text-sage-primary"
                  />
                  <ActivityItem
                    user="Phạm Hương"
                    action="xác nhận lịch hẹn"
                    target="#LH-0381"
                    time="08:45"
                    color="text-emerald-600"
                  />
                  <ActivityItem
                    user="Dr. Nguyễn Minh"
                    action="upload kết quả XN máu"
                    time="09:10"
                    color="text-blue-600"
                  />
                  <ActivityItem
                    user="Dr. Trần Linh"
                    action="sửa đơn thuốc"
                    target="BA-2026-00418"
                    time="09:55"
                    color="text-amber-600"
                  />
                  <ActivityItem
                    user="Hệ thống"
                    action="gửi nhắc lần 1"
                    target="cho 8 khách hẹn"
                    time="10:00"
                    color="text-emerald-600"
                  />
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-sage-text-main">Xu hướng ca khám</h3>
                <span className="text-[10px] font-bold text-sage-text-sub uppercase">Tuần này</span>
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E5E8" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8C9BAB' }} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E5E8', borderRadius: '8px', fontSize: '10px' }}
                      itemStyle={{ color: '#2D7D6F' }}
                    />
                    <Bar dataKey="value" fill="#2D7D6F" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>


            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Reminder Performance */}
              <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-sage-text-main">Hiệu quả nhắc hẹn</h3>
                  <span className="text-[10px] font-bold text-sage-text-sub uppercase">Tháng 3</span>
                </div>
                <div className="space-y-4">
                  <ProgressBar label="Nhắc lần 1 (5-7 ngày)" value={82} color="bg-sage-primary" />
                  <ProgressBar label="Nhắc lần 2 (24h)" value={71} color="bg-blue-500" />
                  <ProgressBar label="Nhắc lần 3 (sáng hẹn)" value={65} color="bg-orange-500" />
                  <ProgressBar label="Recall (không đến)" value={43} color="bg-red-500" />
                </div>
              </div>

              {/* Auto Settings */}
              <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-sage-text-main mb-6">Cài đặt tự động</h3>
                <div className="space-y-6">
                  <ToggleItem
                    label="Nhắc Zalo tự động"
                    sub="Gửi qua Zalo OA đã kết nối"
                    active={true}
                  />
                  <ToggleItem
                    label="Nhắc SMS dự phòng"
                    sub="Gửi SMS nếu Zalo thất bại"
                    active={true}
                  />
                  <ToggleItem
                    label="Recall tự động"
                    sub="Gửi lại sau 2 ngày nếu không đến"
                    active={true}
                  />
                </div>
              </div>

              {/* Backup Status */}
              <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-sage-text-main">Backup & dữ liệu</h3>
                  <button
                    onClick={handleBackup}
                    className="text-[10px] font-bold text-sage-primary hover:underline"
                  >
                    Backup ngay
                  </button>
                </div>
                <div className="space-y-4">
                  <BackupItem date="25/03/2026" time="02:00" size="128 MB" success={true} />
                  <BackupItem date="24/03/2026" time="02:00" size="126 MB" success={true} />
                  <BackupItem date="23/03/2026" time="02:00" size="125 MB" success={true} />
                </div>
              </div>
            </div>
          </div>
        );
      case 'Nhân viên':
        return (
          <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-sage-text-main">Quản lý nhân viên</h3>
              <button
                onClick={() => setIsAddStaffModalOpen(true)}
                className="px-4 py-1.5 bg-sage-primary text-white rounded-lg text-xs font-bold shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Thêm nhân viên
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest border-b border-sage-border">
                    <th className="text-left pb-4">Nhân viên</th>
                    <th className="text-left pb-4">Vai trò</th>
                    <th className="text-left pb-4">Trạng thái</th>
                    <th className="text-left pb-4">Đăng nhập cuối</th>
                    <th className="text-right pb-4">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-border">
                  <StaffRow name="Dr. Trần Linh" email="linh@pawclinic.vn" role="Admin" status="Online" lastLogin="Hôm nay" initials="TL" />
                  <StaffRow name="Dr. Nguyễn Minh" email="minh@pawclinic.vn" role="Bác sĩ" status="Online" lastLogin="Hôm nay" initials="NM" />
                  <StaffRow name="Phạm Hương" email="huong@pawclinic.vn" role="Lễ tân" status="Online" lastLogin="Hôm nay" initials="PH" />
                  <StaffRow name="Lê Ngân" email="ngan@pawclinic.vn" role="Lễ tân" status="Offline" lastLogin="Hôm qua" initials="LN" />
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'Bệnh án':
        return (
          <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-sage-text-main">Danh sách bệnh án</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-white text-sage-text-main border border-sage-border rounded-lg text-xs font-bold hover:bg-sage-bg-sub transition-colors">Lọc</button>
                <button className="px-3 py-1.5 bg-sage-primary text-white rounded-lg text-xs font-bold hover:opacity-90 transition-colors flex items-center gap-2 shadow-sm">
                  <Plus className="w-4 h-4" /> Tạo mới
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest border-b border-sage-border">
                    <th className="text-left pb-4">Mã số</th>
                    <th className="text-left pb-4">Thú cưng</th>
                    <th className="text-left pb-4">Chủ sở hữu</th>
                    <th className="text-left pb-4">Ngày khám</th>
                    <th className="text-left pb-4">Trạng thái</th>
                    <th className="text-right pb-4">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-border">
                  <MedicalRecordRow id="BA-2026-00421" pet="Milo (Poodle)" owner="Nguyễn Văn A" date="25/03/2026" status="Đang điều trị" />
                  <MedicalRecordRow id="BA-2026-00420" pet="Luna (Mèo Anh)" owner="Trần Thị B" date="24/03/2026" status="Hoàn tất" />
                  <MedicalRecordRow id="BA-2026-00419" pet="Bơ (Corgi)" owner="Lê Văn C" date="24/03/2026" status="Hẹn tái khám" />
                  <MedicalRecordRow id="BA-2026-00418" pet="Kiki (Phốc sóc)" owner="Phạm Thị D" date="23/03/2026" status="Hoàn tất" />
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'Lịch hẹn':
        return (
          <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-sage-text-main">Lịch hẹn sắp tới</h3>
              <button className="px-3 py-1.5 bg-sage-primary text-white rounded-lg text-xs font-bold hover:opacity-90 transition-colors flex items-center gap-2 shadow-sm">
                <Plus className="w-4 h-4" /> Đặt lịch
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest border-b border-sage-border">
                    <th className="text-left pb-4">Thời gian</th>
                    <th className="text-left pb-4">Khách hàng</th>
                    <th className="text-left pb-4">Dịch vụ</th>
                    <th className="text-left pb-4">Bác sĩ</th>
                    <th className="text-left pb-4">Trạng thái</th>
                    <th className="text-right pb-4">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-border">
                  <AppointmentRow time="14:30 Hôm nay" customer="Lê Minh" service="Tiêm phòng" doctor="Dr. Nguyễn Minh" status="Đã xác nhận" />
                  <AppointmentRow time="15:45 Hôm nay" customer="Hoàng Lan" service="Khám tổng quát" doctor="Dr. Trần Linh" status="Chờ xác nhận" />
                  <AppointmentRow time="09:00 Ngày mai" customer="Đỗ Hùng" service="Phẫu thuật" doctor="Dr. Trần Linh" status="Đã xác nhận" />
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'Báo cáo':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard label="Doanh thu tháng" value="142.5M" trend="+12%" trendUp={true} sub="so với tháng 2" color="border-orange-500/50" />
              <StatCard label="Khách hàng mới" value="48" trend="+8%" trendUp={true} sub="tháng này" color="border-blue-500/50" />
              <StatCard label="Tỉ lệ hài lòng" value="4.8/5" trend="+0.2" trendUp={true} sub="từ 124 đánh giá" color="border-emerald-500/50" />
            </div>
              <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-sage-text-main mb-6">Phân bổ dịch vụ</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Khám bệnh', value: 45 },
                      { name: 'Tiêm phòng', value: 30 },
                      { name: 'Phẫu thuật', value: 15 },
                      { name: 'Spa/Grooming', value: 25 },
                      { name: 'Thuốc/TPCN', value: 35 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E5E8" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8C9BAB' }} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E5E8', borderRadius: '8px', fontSize: '10px' }}
                        itemStyle={{ color: '#2D7D6F' }}
                      />
                      <Bar dataKey="value" fill="#2D7D6F" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
          </div>
        );
      case 'Nhật ký':
        return (
          <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-sage-text-main mb-6">Nhật ký thao tác hệ thống</h3>
            <div className="space-y-6">
              <ActivityItem user="Dr. Nguyễn Minh" action="tạo bệnh án" target="BA-2026-00421" time="08:32" color="text-sage-primary" />
              <ActivityItem user="Phạm Hương" action="xác nhận lịch hẹn" target="#LH-0381" time="08:45" color="text-emerald-600" />
              <ActivityItem user="Dr. Nguyễn Minh" action="upload kết quả XN máu" time="09:10" color="text-blue-600" />
              <ActivityItem user="Dr. Trần Linh" action="sửa đơn thuốc" target="BA-2026-00418" time="09:55" color="text-amber-600" />
              <ActivityItem user="Hệ thống" action="gửi nhắc lần 1" target="cho 8 khách hẹn" time="10:00" color="text-emerald-600" />
              <ActivityItem user="Dr. Trần Linh" action="đăng nhập hệ thống" time="08:00" color="text-sage-text-sub" />
              <ActivityItem user="Lê Ngân" action="xuất báo cáo tháng 2" time="Hôm qua" color="text-blue-600" />
            </div>
          </div>
        );
      case 'Cài đặt':
        return (
          <div className="max-w-2xl space-y-8">
            <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-sage-text-main mb-6">Thông tin phòng khám</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-sage-text-sub uppercase">Tên phòng khám</label>
                    <input type="text" defaultValue="PawClinic" className="input-field w-full" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-sage-text-sub uppercase">Số điện thoại</label>
                    <input type="text" defaultValue="0987 654 321" className="input-field w-full" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-sage-text-sub uppercase">Địa chỉ</label>
                  <input type="text" defaultValue="123 Đường ABC, Quận 1, TP.HCM" className="input-field w-full" />
                </div>
              </div>
            </div>
            <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-sage-text-main mb-6">Cấu hình nhắc hẹn</h3>
              <div className="space-y-6">
                <ToggleItem label="Nhắc Zalo tự động" sub="Gửi qua Zalo OA đã kết nối" active={true} />
                <ToggleItem label="Nhắc SMS dự phòng" sub="Gửi SMS nếu Zalo thất bại" active={true} />
                <ToggleItem label="Recall tự động" sub="Gửi lại sau 2 ngày nếu không đến" active={true} />
              </div>
            </div>
          </div>
        );
      case 'Backup':
        return (
          <div className="bg-sage-bg-sub border border-sage-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-sage-text-main">Lịch sử sao lưu</h3>
              <button onClick={handleBackup} className="px-4 py-1.5 bg-sage-primary text-white rounded-lg text-xs font-bold shadow-lg hover:opacity-90 transition-all">
                Sao lưu ngay
              </button>
            </div>
            <div className="space-y-4">
              <BackupItem date="25/03/2026" time="02:00" size="128 MB" success={true} />
              <BackupItem date="24/03/2026" time="02:00" size="126 MB" success={true} />
              <BackupItem date="23/03/2026" time="02:00" size="125 MB" success={true} />
              <BackupItem date="22/03/2026" time="02:00" size="124 MB" success={true} />
              <BackupItem date="21/03/2026" time="02:00" size="123 MB" success={true} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-sage-bg-main text-sage-text-sub font-sans flex relative">
      <Toaster position="top-right" theme="light" />

      {/* Add Staff Modal */}
      {isAddStaffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sage-text-main/20 backdrop-blur-sm">
          <div className="bg-sage-bg-main border border-sage-border rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-sage-border flex items-center justify-between">
              <h3 className="text-sm font-bold text-sage-text-main">Thêm nhân viên mới</h3>
              <button
                onClick={() => setIsAddStaffModalOpen(false)}
                className="p-1 text-sage-text-sub hover:text-sage-text-main transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddStaff} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest">Họ và tên</label>
                <input
                  required
                  type="text"
                  placeholder="VD: Nguyễn Văn A"
                  className="input-field w-full"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest">Email</label>
                <input
                  required
                  type="email"
                  placeholder="email@pawclinic.vn"
                  className="input-field w-full"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest">Vai trò</label>
                <select className="input-field w-full appearance-none">
                  <option>Bác sĩ</option>
                  <option>Lễ tân</option>
                  <option>Kỹ thuật viên</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddStaffModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-sage-bg-sub text-sage-text-main rounded-lg text-xs font-bold hover:bg-sage-border transition-colors border border-sage-border"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-sage-primary text-white rounded-lg text-xs font-bold shadow-lg hover:opacity-90 transition-all"
                >
                  Lưu nhân viên
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-sage-bg-sub border-r border-sage-border flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-sage-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-sage-primary/20">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-sage-text-main tracking-tight">PawClinic</h2>
            <p className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <p className="px-2 text-[10px] font-bold text-sage-text-sub uppercase tracking-widest mb-2 opacity-50">Tổng quan</p>
          <NavItem
            icon={<LayoutDashboard className="w-4 h-4" />}
            label="Dashboard"
            active={activeView === 'Dashboard'}
            onClick={() => setActiveView('Dashboard')}
          />
          <NavItem
            icon={<Users className="w-4 h-4" />}
            label="Nhân viên"
            count={4}
            active={activeView === 'Nhân viên'}
            onClick={() => setActiveView('Nhân viên')}
          />

          <p className="px-2 text-[10px] font-bold text-sage-text-sub uppercase tracking-widest mt-8 mb-2 opacity-50">Vận hành</p>
          <NavItem
            icon={<FileText className="w-4 h-4" />}
            label="Bệnh án"
            active={activeView === 'Bệnh án'}
            onClick={() => setActiveView('Bệnh án')}
          />
          <NavItem
            icon={<Calendar className="w-4 h-4" />}
            label="Lịch hẹn"
            active={activeView === 'Lịch hẹn'}
            onClick={() => setActiveView('Lịch hẹn')}
          />
          <NavItem
            icon={<BarChart3 className="w-4 h-4" />}
            label="Báo cáo"
            active={activeView === 'Báo cáo'}
            onClick={() => setActiveView('Báo cáo')}
          />

          <p className="px-2 text-[10px] font-bold text-sage-text-sub uppercase tracking-widest mt-8 mb-2 opacity-50">Hệ thống</p>
          <NavItem
            icon={<History className="w-4 h-4" />}
            label="Nhật ký"
            active={activeView === 'Nhật ký'}
            onClick={() => setActiveView('Nhật ký')}
          />
          <NavItem
            icon={<Settings className="w-4 h-4" />}
            label="Cài đặt"
            active={activeView === 'Cài đặt'}
            onClick={() => setActiveView('Cài đặt')}
          />
          <NavItem
            icon={<Database className="w-4 h-4" />}
            label="Backup"
            active={activeView === 'Backup'}
            onClick={() => setActiveView('Backup')}
          />
        </nav>

        <div className="p-4 border-t border-sage-border">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white transition-colors cursor-pointer group relative border border-transparent hover:border-sage-border">
            <div className="w-8 h-8 bg-sage-primary/10 rounded-lg flex items-center justify-center text-sage-primary font-bold text-xs">
              TL
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-sage-text-main truncate">Dr. Trần Linh</p>
              <p className="text-[10px] text-sage-text-sub truncate">Chủ phòng khám • Admin</p>
            </div>
            <button 
              onClick={() => toast.info('Đang đăng xuất...')}
              className="opacity-0 group-hover:opacity-100 p-1.5 text-sage-text-sub hover:text-red-500 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-sage-border flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-bold text-sage-text-main">{activeView}</h1>
            <span className="text-[10px] text-sage-text-sub font-medium">Thứ Tư, 25/03/2026</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-text-sub" />
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="input-field pl-10 w-64"
              />
            </div>
            <button className="p-2 text-sage-text-sub hover:text-sage-text-main transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-sage-primary rounded-full border-2 border-white"></span>
            </button>
            <button
              onClick={handleExportReport}
              className="px-4 py-1.5 bg-sage-bg-sub text-sage-text-main rounded-lg text-xs font-bold hover:bg-sage-border transition-colors border border-sage-border"
            >
              Xuất báo cáo
            </button>
            <button
              onClick={() => setIsAddStaffModalOpen(true)}
              className="px-4 py-1.5 bg-sage-primary text-white rounded-lg text-xs font-bold shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Thêm nhân viên
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="flex-1 overflow-y-auto p-8 bg-sage-bg-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({
  icon,
  label,
  active = false,
  count,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
}) => (
  <div
    onClick={onClick}
    className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all group ${
      active ? 'bg-sage-primary/10 text-sage-primary' : 'text-sage-text-sub hover:bg-white hover:text-sage-text-main'
    }`}
  >
    <div className="flex items-center gap-3">
      <span className={active ? 'text-sage-primary' : 'text-sage-text-sub group-hover:text-sage-text-main'}>{icon}</span>
      <span className="text-xs font-bold">{label}</span>
    </div>
    {count && <span className="text-[10px] font-bold bg-sage-primary text-white px-1.5 py-0.5 rounded-full">{count}</span>}
  </div>
);

const StatCard = ({ label, value, trend, trendUp, sub, color }: { label: string; value: string; trend?: string; trendUp?: boolean; sub: string; color: string }) => (
  <div className={`bg-sage-bg-sub border-l-4 ${color} border-y border-r border-sage-border rounded-2xl p-5 shadow-sm`}>
    <p className="text-[10px] font-bold text-sage-text-sub uppercase tracking-widest mb-2">{label}</p>
    <div className="flex items-end gap-3 mb-1">
      <h4 className="text-3xl font-bold text-sage-text-main leading-none">{value}</h4>
      {trend && (
        <div className={`flex items-center gap-0.5 text-[10px] font-bold ${trendUp ? 'text-emerald-600' : 'text-red-500'}`}>
          {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend}
        </div>
      )}
    </div>
    <p className="text-[10px] text-sage-text-sub font-medium opacity-70">{sub}</p>
  </div>
);

const StaffRow = ({ name, email, role, status, lastLogin, initials }: { name: string; email: string; role: string; status: string; lastLogin: string; initials: string }) => (
  <tr className="group hover:bg-sage-bg-sub transition-colors">
    <td className="py-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-sage-bg-sub border border-sage-border rounded-lg flex items-center justify-center text-[10px] font-bold text-sage-text-sub group-hover:bg-sage-primary/10 group-hover:text-sage-primary transition-colors">
          {initials}
        </div>
        <div>
          <p className="text-xs font-bold text-sage-text-main">{name}</p>
          <p className="text-[10px] text-sage-text-sub">{email}</p>
        </div>
      </div>
    </td>
    <td className="py-4">
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${role === 'Admin' ? 'bg-sage-primary/10 text-sage-primary' : role === 'Bác sĩ' ? 'bg-blue-500/10 text-blue-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
        {role}
      </span>
    </td>
    <td className="py-4">
      <div className="flex items-center gap-1.5">
        <div className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-emerald-500' : 'bg-sage-text-sub'}`}></div>
        <span className="text-[10px] font-bold text-sage-text-sub">{status}</span>
      </div>
    </td>
    <td className="py-4 text-[10px] text-sage-text-sub font-medium">{lastLogin}</td>
    <td className="py-4 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => toast.info(`Đang mở chỉnh sửa cho ${name}`)}
          className="px-2 py-1 bg-sage-bg-sub text-sage-text-sub hover:text-sage-text-main rounded text-[10px] font-bold border border-sage-border"
        >
          Sửa
        </button>
        {role !== 'Admin' && (
          <button
            onClick={() => toast.error(`Đã xóa nhân viên ${name}`)}
            className="px-2 py-1 bg-sage-bg-sub text-sage-text-sub hover:text-red-500 rounded text-[10px] font-bold border border-sage-border"
          >
            Xóa
          </button>
        )}
      </div>
    </td>
  </tr>
);

const ActivityItem = ({ user, action, target, time, color }: { user: string; action: string; target?: string; time: string; color: string }) => (
  <div className="flex gap-3 items-start">
    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${color.replace('text-', 'bg-')}`}></div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-sage-text-sub leading-relaxed">
        <span className={`font-bold ${color}`}>{user}</span> {action} <span className="font-bold text-sage-text-main">{target}</span>
      </p>
      <p className="text-[10px] text-sage-text-sub font-medium mt-0.5 opacity-70">{time} • Bác sĩ</p>
    </div>
  </div>
);

const ProgressBar = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center">
      <span className="text-[10px] font-bold text-sage-text-sub">{label}</span>
      <span className="text-[10px] font-bold text-white">{value}%</span>
    </div>
    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const ToggleItem = ({ label, sub, active: initialActive }: { label: string; sub: string; active: boolean }) => {
  const [active, setActive] = useState(initialActive);

  const handleToggle = () => {
    const newState = !active;
    setActive(newState);
    toast.success(`${label} đã được ${newState ? 'bật' : 'tắt'}`);
  };

  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-bold text-white">{label}</p>
        <p className="text-[10px] text-zinc-600">{sub}</p>
      </div>
      <button
        onClick={handleToggle}
        className={`w-10 h-5 rounded-full relative transition-colors ${active ? 'bg-emerald-500' : 'bg-zinc-800'}`}
      >
        <div
          className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${active ? 'right-1' : 'left-1'}`}
        ></div>
      </button>
    </div>
  );
};

const BackupItem = ({ date, time, size, success }: { date: string; time: string; size: string; success: boolean }) => (
  <div className="flex items-center justify-between p-3 bg-zinc-800/30 rounded-xl border border-zinc-800/50">
    <div className="flex items-center gap-3">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
          success ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
        }`}
      >
        <CheckCircle2 className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs font-bold text-white">Auto backup {date}</p>
        <p className="text-[10px] text-zinc-600">{time} • Thành công</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold text-zinc-50">{size}</span>
      <button
        onClick={() => toast.info(`Đang tải bản backup ngày ${date}`)}
        className="text-[10px] font-bold text-orange-500 hover:underline"
      >
        Tải về
      </button>
    </div>
  </div>
);

const MedicalRecordRow = ({ id, pet, owner, date, status }: { id: string; pet: string; owner: string; date: string; status: string }) => (
  <tr className="group hover:bg-zinc-800/30 transition-colors">
    <td className="py-4 text-xs font-bold text-orange-500">{id}</td>
    <td className="py-4">
      <p className="text-xs font-bold text-white">{pet}</p>
    </td>
    <td className="py-4 text-xs text-zinc-400">{owner}</td>
    <td className="py-4 text-xs text-zinc-500">{date}</td>
    <td className="py-4">
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
        status === 'Hoàn tất' ? 'bg-emerald-500/10 text-emerald-500' : 
        status === 'Đang điều trị' ? 'bg-blue-500/10 text-blue-500' : 
        'bg-amber-500/10 text-amber-500'
      }`}>
        {status}
      </span>
    </td>
    <td className="py-4 text-right">
      <button className="p-1 text-zinc-500 hover:text-white transition-colors">
        <MoreHorizontal className="w-4 h-4" />
      </button>
    </td>
  </tr>
);

const AppointmentRow = ({ time, customer, service, doctor, status }: { time: string; customer: string; service: string; doctor: string; status: string }) => (
  <tr className="group hover:bg-zinc-800/30 transition-colors">
    <td className="py-4">
      <div className="flex items-center gap-2">
        <Clock className="w-3 h-3 text-orange-500" />
        <span className="text-xs font-bold text-white">{time}</span>
      </div>
    </td>
    <td className="py-4 text-xs text-zinc-400 font-medium">{customer}</td>
    <td className="py-4 text-xs text-zinc-500">{service}</td>
    <td className="py-4 text-xs text-zinc-500">{doctor}</td>
    <td className="py-4">
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
        status === 'Đã xác nhận' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
      }`}>
        {status}
      </span>
    </td>
    <td className="py-4 text-right">
      <div className="flex items-center justify-end gap-2">
        <button className="px-2 py-1 bg-zinc-800 text-zinc-400 hover:text-white rounded text-[10px] font-bold">Duyệt</button>
        <button className="p-1 text-zinc-500 hover:text-white transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </td>
  </tr>
);
