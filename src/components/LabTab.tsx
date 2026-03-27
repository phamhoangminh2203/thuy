import React from 'react';
import { LabValues } from '../types';
import { Upload, FileText, Image as ImageIcon, Activity } from 'lucide-react';

interface LabTabProps {
  labValues: LabValues;
  setLabValues: (v: LabValues) => void;
}

export const LabTab: React.FC<LabTabProps> = ({ labValues, setLabValues }) => {
  return (
    <div className="space-y-6">
      <section className="bg-sage-bg-sub p-6 rounded-xl border border-sage-border shadow-sm">
        <h3 className="text-sm font-semibold text-sage-primary mb-4 flex items-center gap-2 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-primary"></span>
          Upload kết quả
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <Activity className="w-6 h-6 text-red-500" />, label: 'Huyết học / Sinh hóa', sub: 'PDF / Image' },
            { icon: <ImageIcon className="w-6 h-6 text-sage-text-sub" />, label: 'X-quang / Siêu âm', sub: 'PDF / Image' },
            { icon: <FileText className="w-6 h-6 text-amber-500" />, label: 'Kết quả khác', sub: 'Ký sinh trùng, PCR...' },
          ].map((item, idx) => (
            <div key={idx} className="border-2 border-dashed border-sage-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-sage-primary/50 hover:bg-sage-primary/5 transition-all cursor-pointer group bg-white">
              <div className="p-3 bg-sage-bg-sub rounded-full shadow-sm group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-sage-text-main">{item.label}</p>
                <p className="text-[10px] text-sage-text-sub font-medium">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sage-bg-sub p-6 rounded-xl border border-sage-border shadow-sm">
        <h3 className="text-sm font-semibold text-sage-primary mb-4 flex items-center gap-2 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-primary"></span>
          Nhập giá trị xét nghiệm (Theo dõi theo thời gian)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 'bun', label: 'BUN (mg/dL)', placeholder: '10-30' },
            { id: 'creatinine', label: 'Creatinine (mg/dL)', placeholder: '0.5-1.6' },
            { id: 'alt', label: 'ALT (U/L)', placeholder: '10-90' },
            { id: 'alp', label: 'ALP (U/L)', placeholder: '20-150' },
            { id: 'glucose', label: 'Glucose (mg/dL)', placeholder: '65-120' },
            { id: 'totalProtein', label: 'Total Protein (g/dL)', placeholder: '5.4-7.5' },
            { id: 'pcvHct', label: 'PCV / HCT (%)', placeholder: '37-55' },
            { id: 'wbc', label: 'WBC (×10⁹/μL)', placeholder: '6-17' },
            { id: 'plt', label: 'PLT (×10³/μL)', placeholder: '200-500' },
          ].map((field) => (
            <div key={field.id} className="space-y-1">
              <label className="text-xs font-bold text-sage-text-sub">{field.label}</label>
              <input
                type="text"
                value={(labValues as any)[field.id]}
                onChange={(e) => setLabValues({ ...labValues, [field.id]: e.target.value })}
                placeholder={field.placeholder}
                className="input-field text-sm font-medium"
              />
            </div>
          ))}
        </div>
        <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-3">
          <Activity className="w-5 h-5 text-blue-500 mt-0.5" />
          <p className="text-xs text-blue-600 leading-relaxed">
            Hệ thống tự động vẽ biểu đồ xu hướng theo thời gian — đặc biệt hữu ích cho bệnh mãn tính như suy thận, đái tháo đường.
          </p>
        </div>
        <div className="mt-4 p-4 bg-white border border-sage-border rounded-xl flex items-center justify-center gap-2 text-xs text-sage-text-sub font-medium shadow-sm">
          <Activity className="w-4 h-4" />
          Biểu đồ BUN & Creatinine — Chưa có dữ liệu lịch sử
        </div>
      </section>
    </div>
  );
};
