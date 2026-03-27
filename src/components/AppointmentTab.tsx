import React from 'react';
import { Calendar, Clock, Bell, ShieldCheck } from 'lucide-react';

export const AppointmentTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Tạo lịch hẹn tái khám
        </h3>
        <div className="bg-[#E8F5E9] border border-[#2D7D6F]/10 p-3 rounded-lg mb-6 text-[11px] text-[#2D7D6F] font-bold">
          Bác sĩ chọn lý do tái khám — hệ thống gợi ý thời gian phù hợp tự động.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            { label: 'Gợi ý cho bệnh cấp tính (parvo, nôn tiêu chảy)', sub: 'Tái khám sau 3 ngày' },
            { label: 'Kiểm tra đáp ứng thuốc', sub: 'Tái khám sau 7-10 ngày' },
            { label: 'Bệnh mãn tính (suy thận, tiểu đường)', sub: 'Theo dõi sau 14-30 ngày' },
            { label: 'Tiêm phòng định kỳ', sub: 'Nhắc vaccine 6-12 tháng' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 border border-[#E2E5E8] rounded-xl hover:border-[#2D7D6F] hover:bg-[#F7F8F9] transition-all cursor-pointer group bg-white">
              <p className="text-[11px] font-bold text-[#8C9BAB] uppercase mb-1">{item.label}</p>
              <p className="text-[13px] font-bold text-[#1A2332] group-hover:text-[#2D7D6F] transition-colors">{item.sub}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Ngày hẹn</label>
            <div className="relative">
              <input type="date" className="input-field text-[12px] pr-10" />
              <Calendar className="absolute right-3 top-2.5 w-4 h-4 text-[#8C9BAB] pointer-events-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Giờ hẹn</label>
            <div className="relative">
              <input type="time" defaultValue="09:00" className="input-field text-[12px] pr-10" />
              <Clock className="absolute right-3 top-2.5 w-4 h-4 text-[#8C9BAB] pointer-events-none" />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-[#1A2332] uppercase">Ghi chú hẹn khám</label>
          <input type="text" placeholder="VD: Kiểm tra phân, tái xét nghiệm máu" className="input-field text-[12px]" />
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Lịch trình nhắc nhở tự động
        </h3>
        <div className="space-y-4">
          {[
            { time: '5-7 ngày trước hẹn', label: 'Nhắc lần 1 — Sắp đến lịch tái khám của Milo', channels: ['Zalo', 'SMS'], color: 'bg-[#2D7D6F]' },
            { time: '24-48 giờ trước hẹn', label: 'Nhắc lần 2 — Xác nhận lại lịch hẹn ngày mai', channels: ['Zalo'], color: 'bg-[#2D7D6F]' },
            { time: 'Sáng hôm hẹn', label: 'Nhắc lần 3 — Nhắc giờ đến khám hôm nay', channels: ['Zalo', 'SMS'], color: 'bg-[#2D7D6F]' },
            { time: 'Nếu không đến — sau 2 ngày', label: 'Recall lần 1 — Nhắc nhở chủ ý sức khỏe của thú cưng', channels: ['Cảnh báo'], color: 'bg-amber-500' },
            { time: 'Nếu vẫn không đến — sau 1-2 tuần', label: 'Recall lần 2-3 — Nhấn mạnh hậu quả bỏ lỡ tái khám', channels: ['Khẩn cấp'], color: 'bg-red-500' },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4 items-start">
              <div className="flex flex-col items-center shrink-0 pt-1">
                <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                {idx !== 4 && <div className="w-0.5 h-12 bg-[#E2E5E8]"></div>}
              </div>
              <div className="flex-1 bg-[#F7F8F9] p-4 rounded-xl border border-[#E2E5E8]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[11px] font-bold text-[#8C9BAB] uppercase">{item.time}</span>
                  <div className="flex gap-1">
                    {item.channels.map(c => (
                      <span key={c} className={`text-[9px] font-bold px-2 py-0.5 rounded ${c === 'Zalo' ? 'bg-blue-50 text-blue-600 border border-blue-100' : c === 'SMS' ? 'bg-[#E8F5E9] text-[#2D7D6F] border border-[#2D7D6F]/20' : c === 'Cảnh báo' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[12px] font-bold text-[#1A2332]">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Lịch vaccine
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Mũi 1 — Năm đầu', date: '25/03/2026', status: 'Đã tiêm', color: 'text-[#2D7D6F] bg-[#E8F5E9] border-[#2D7D6F]/20' },
            { label: 'Mũi 2 — Cách 21 ngày', date: '15/04/2026', status: 'Chờ', color: 'text-amber-600 bg-amber-50 border-amber-100' },
            { label: 'Mũi 3 — Cách 21 ngày', date: '06/05/2026', status: 'Chờ', color: 'text-amber-600 bg-amber-50 border-amber-100' },
            { label: 'Nhắc hàng năm', date: '25/03/2027', status: 'Lên lịch', color: 'text-blue-600 bg-blue-50 border-blue-100' },
          ].map((v, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border-b border-[#E2E5E8] last:border-0 bg-white first:rounded-t-xl last:rounded-b-xl">
              <div>
                <p className="text-[12px] font-bold text-[#1A2332]">{v.label}</p>
                <p className="text-[11px] text-[#8C9BAB] font-bold">{v.date}</p>
              </div>
              <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${v.color}`}>
                {v.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
