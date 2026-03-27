import React from 'react';
import { VitalSigns, SystemExam } from '../types';

interface ClinicalTabProps {
  vitals: VitalSigns;
  exam: SystemExam;
  setVitals: (v: VitalSigns) => void;
  setExam: (e: SystemExam) => void;
}

export const ClinicalTab: React.FC<ClinicalTabProps> = ({ vitals, exam, setVitals, setExam }) => {
  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Dấu hiệu sống
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-[#F7F8F9] rounded-xl border border-[#E2E5E8]">
            <label className="text-[11px] font-bold text-[#1A2332] block mb-2">Nhiệt độ (°C)</label>
            <div className="space-y-2">
              <input
                type="number"
                step="0.1"
                value={vitals.temp}
                onChange={(e) => setVitals({ ...vitals, temp: parseFloat(e.target.value) })}
                className="w-full bg-white border border-[#E2E5E8] rounded-lg px-3 py-2 text-lg font-bold text-[#1A2332] outline-none focus:border-[#2D7D6F]"
              />
              <span className={`text-[11px] font-bold ${vitals.temp > 39.2 ? 'text-red-500' : 'text-[#2D7D6F]'}`}>
                {vitals.temp > 39.2 ? 'Sốt' : 'Bình thường'}
              </span>
            </div>
          </div>
          <div className="p-4 bg-[#F7F8F9] rounded-xl border border-[#E2E5E8]">
            <label className="text-[11px] font-bold text-[#1A2332] block mb-2">Nhịp tim (lần/phút)</label>
            <div className="space-y-2">
              <input
                type="number"
                value={vitals.heartRate}
                onChange={(e) => setVitals({ ...vitals, heartRate: parseInt(e.target.value) })}
                className="w-full bg-white border border-[#E2E5E8] rounded-lg px-3 py-2 text-lg font-bold text-[#1A2332] outline-none focus:border-[#2D7D6F]"
              />
              <span className="text-[11px] font-bold text-[#8C9BAB] uppercase">BPM</span>
            </div>
          </div>
          <div className="p-4 bg-[#F7F8F9] rounded-xl border border-[#E2E5E8]">
            <label className="text-[11px] font-bold text-[#1A2332] block mb-2">Nhịp thở (lần/phút)</label>
            <div className="space-y-2">
              <input
                type="number"
                value={vitals.respRate}
                onChange={(e) => setVitals({ ...vitals, respRate: parseInt(e.target.value) })}
                className="w-full bg-white border border-[#E2E5E8] rounded-lg px-3 py-2 text-lg font-bold text-[#1A2332] outline-none focus:border-[#2D7D6F]"
              />
              <span className="text-[11px] font-bold text-[#8C9BAB] uppercase">Breaths/min</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          <div className="space-y-6">
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">Niêm mạc</label>
              <div className="flex flex-wrap gap-2">
                {['Hồng', 'Nhợt', 'Xanh tái', 'Vàng', 'Xanh xám'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setVitals({ ...vitals, mucousMembrane: m })}
                    className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                      vitals.mucousMembrane === m
                        ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                        : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">Thời gian hồi mao mạch (CRT)</label>
              <div className="flex flex-wrap gap-2">
                {['<2 giây', '2-3 giây', '>3 giây'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setVitals({ ...vitals, crt: c })}
                    className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                      vitals.crt === c
                        ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                        : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">Mức độ mất nước</label>
              <div className="flex flex-wrap gap-2">
                {['Không', 'Nhẹ 5-6%', 'Trung bình 7-8%', 'Nặng >10%'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setVitals({ ...vitals, dehydration: d })}
                    className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                      vitals.dehydration === d
                        ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                        : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">Tinh thần</label>
              <div className="flex flex-wrap gap-2">
                {['Sáng suốt', 'Lờ đờ', 'Ngủ li bì', 'Co giật'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setVitals({ ...vitals, mentalStatus: s })}
                    className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                      vitals.mentalStatus === s
                        ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                        : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">BCS (Body Condition Score 1-9)</label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="9"
                  value={vitals.bcs}
                  onChange={(e) => setVitals({ ...vitals, bcs: parseInt(e.target.value) })}
                  className="flex-1 accent-[#2D7D6F]"
                />
                <span className="text-[13px] font-bold text-[#1A2332]">{vitals.bcs}/9</span>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1A2332] block mb-3">Tư thế & dáng đi</label>
              <input
                type="text"
                value={vitals.posture}
                onChange={(e) => setVitals({ ...vitals, posture: e.target.value })}
                placeholder="VD: Đi khập khiễng chân sau P"
                className="input-field"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Khám theo hệ (System-by-system)
        </h3>
        <div className="space-y-6">
          {[
            { id: 'integument', label: 'Da & lông (Integument)', placeholder: 'Lông bóng mượt / rụng lông / ghẻ / vết thương...' },
            { id: 'plns', label: 'Hạch lympho (PLNs)', placeholder: 'Không sưng / sưng đối xứng / cứng / mềm...' },
            { id: 'eent', label: 'Mắt - Tai - Mũi - Họng (EENT)', placeholder: 'Mắt trong / dịch mắt / ráy tai / chảy mũi...' },
            { id: 'cardio', label: 'Tim mạch (Cardio)', placeholder: 'Nhịp đều / âm thổi / rung miu...' },
            { id: 'respiratory', label: 'Hô hấp (Respiratory)', placeholder: 'Phổi trong / ran ẩm / khó thở...' },
            { id: 'gi', label: 'Tiêu hóa (GI)', placeholder: 'Bụng mềm / đau / gan to / lách to / quai ruột...' },
            { id: 'ug', label: 'Tiết niệu - sinh dục (UG)', placeholder: 'Bàng quang bình thường / đau / dịch tiết...' },
            { id: 'neuro', label: 'Thần kinh (Neuro)', placeholder: 'Phản xạ bình thường / yếu / liệt...' },
            { id: 'ms', label: 'Cơ xương khớp (MS)', placeholder: 'Đi đứng bình thường / teo cơ / đau khớp...' },
            { id: 'others', label: 'Khác', placeholder: 'Vết thương, khối u, dị vật...' },
          ].map((field) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 items-start">
              <label className="text-[11px] font-bold text-[#1A2332] pt-3">{field.label}</label>
              <textarea
                value={(exam as any)[field.id]}
                onChange={(e) => setExam({ ...exam, [field.id]: e.target.value })}
                placeholder={field.placeholder}
                className="input-field min-h-[60px] text-[12px] py-3"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
