import React from 'react';
import { Medication, SoapLog } from '../types';
import { Plus, X, ChevronDown, ChevronUp } from 'lucide-react';

interface TreatmentTabProps {
  medications: Medication[];
  setMedications: (m: Medication[]) => void;
  fluids: string;
  setFluids: (f: string) => void;
  fluidRate: string;
  setFluidRate: (r: string) => void;
  fluidVolume: string;
  setFluidVolume: (v: string) => void;
  fluidAdditives: string;
  setFluidAdditives: (a: string) => void;
  supportiveCare: string;
  setSupportiveCare: (c: string) => void;
  soapLogs: SoapLog[];
  setSoapLogs: (l: SoapLog[]) => void;
}

export const TreatmentTab: React.FC<TreatmentTabProps> = ({
  medications,
  setMedications,
  fluids,
  setFluids,
  fluidRate,
  setFluidRate,
  fluidVolume,
  setFluidVolume,
  fluidAdditives,
  setFluidAdditives,
  supportiveCare,
  setSupportiveCare,
  soapLogs,
  setSoapLogs,
}) => {
  const addMedication = () => {
    setMedications([...medications, { id: Math.random().toString(36).substr(2, 9), name: '', dose: '', route: 'PO', frequency: 'BID' }]);
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter((m) => m.id !== id));
  };

  const updateMedication = (id: string, field: keyof Medication, value: string) => {
    setMedications(medications.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const addSoapLog = () => {
    setSoapLogs([
      ...soapLogs,
      {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('vi-VN'),
        subjective: '',
        objective: '',
        assessment: 'Tốt hơn',
        plan: '',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Thuốc điều trị
        </h3>
        <div className="space-y-4">
          {medications.map((med) => (
            <div key={med.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#1A2332] uppercase">Tên thuốc</label>
                <input
                  type="text"
                  value={med.name}
                  onChange={(e) => updateMedication(med.id, 'name', e.target.value)}
                  placeholder="VD: Metronidazole"
                  className="input-field text-[12px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#1A2332] uppercase">Liều</label>
                <input
                  type="text"
                  value={med.dose}
                  onChange={(e) => updateMedication(med.id, 'dose', e.target.value)}
                  placeholder="VD: 15 mg/kg"
                  className="input-field text-[12px]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#1A2332] uppercase">Đường dùng</label>
                <select
                  value={med.route}
                  onChange={(e) => updateMedication(med.id, 'route', e.target.value)}
                  className="input-field text-[12px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238C9BAB%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                >
                  <option value="PO">PO (Uống)</option>
                  <option value="SC">SC (Dưới da)</option>
                  <option value="IM">IM (Tiêm bắp)</option>
                  <option value="IV">IV (Tĩnh mạch)</option>
                </select>
              </div>
              <div className="flex gap-2 items-end">
                <div className="space-y-2 flex-1">
                  <label className="text-[11px] font-bold text-[#1A2332] uppercase">Tần suất</label>
                  <select
                    value={med.frequency}
                    onChange={(e) => updateMedication(med.id, 'frequency', e.target.value)}
                    className="input-field text-[12px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238C9BAB%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                  >
                    <option value="SID">SID (1 lần/ngày)</option>
                    <option value="BID">BID (2 lần/ngày)</option>
                    <option value="TID">TID (3 lần/ngày)</option>
                    <option value="QID">QID (4 lần/ngày)</option>
                  </select>
                </div>
                <button
                  onClick={() => removeMedication(med.id)}
                  className="p-2.5 text-red-500 hover:text-red-600 transition-colors bg-red-50 rounded-lg mb-0.5 border border-red-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addMedication}
            className="flex items-center gap-2 px-4 py-2 text-[11px] font-bold text-[#2D7D6F] bg-[#E8F5E9] border border-[#2D7D6F]/20 rounded-lg hover:bg-[#C8E6C9] transition-all mt-2"
          >
            <Plus className="w-4 h-4" />
            Thêm thuốc
          </button>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          Truyền dịch & chăm sóc hỗ trợ
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Loại dịch</label>
            <select
              value={fluids}
              onChange={(e) => setFluids(e.target.value)}
              className="input-field text-[12px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238C9BAB%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
            >
              <option value="Lactated Ringer's">Lactated Ringer's</option>
              <option value="NaCl 0.9%">NaCl 0.9%</option>
              <option value="Glucose 5%">Glucose 5%</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Lượng (mL/ngày)</label>
            <input
              type="text"
              value={fluidVolume}
              onChange={(e) => setFluidVolume(e.target.value)}
              placeholder="VD: 500"
              className="input-field text-[12px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Tốc độ (mL/giờ)</label>
            <input
              type="text"
              value={fluidRate}
              onChange={(e) => setFluidRate(e.target.value)}
              placeholder="VD: 21"
              className="input-field text-[12px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#1A2332] uppercase">Bổ sung vào dịch</label>
            <input
              type="text"
              value={fluidAdditives}
              onChange={(e) => setFluidAdditives(e.target.value)}
              placeholder="VD: KCl 20 mEq/L"
              className="input-field text-[12px]"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-[#1A2332] uppercase">Chăm sóc hỗ trợ</label>
          <textarea
            value={supportiveCare}
            onChange={(e) => setSupportiveCare(e.target.value)}
            placeholder="Ăn kiêng, nhịn ăn, oxy..."
            className="input-field min-h-[80px] text-[12px] py-3"
          />
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl border border-[#E2E5E8] shadow-sm">
        <h3 className="text-[13px] font-bold text-[#1A2332] mb-6 flex items-center gap-2 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2D7D6F]"></span>
          SOAP Nhật ký nằm viện
        </h3>
        <div className="space-y-6">
          {soapLogs.map((log, idx) => (
            <div key={log.id} className="border border-[#E2E5E8] rounded-xl p-4 bg-[#F7F8F9]">
              <div className="flex items-center justify-between mb-4 border-b border-[#E2E5E8] pb-2">
                <span className="text-[11px] font-bold text-[#2D7D6F]">Ngày {idx + 1} — {log.date}</span>
                <button className="text-[11px] font-bold text-[#8C9BAB] flex items-center gap-1 hover:text-[#1A2332] transition-colors">
                  <ChevronDown className="w-3 h-3" /> Mở rộng
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#1A2332] uppercase">S — Chủ quan</label>
                  <textarea
                    value={log.subjective}
                    onChange={(e) => {
                      const newLogs = soapLogs.map((l) => (l.id === log.id ? { ...l, subjective: e.target.value } : l));
                      setSoapLogs(newLogs);
                    }}
                    placeholder="Chó ăn 50% khẩu phần, nôn 1 lần..."
                    className="input-field min-h-[80px] text-[12px] py-3"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#1A2332] uppercase">O — Khách quan</label>
                  <textarea
                    value={log.objective}
                    onChange={(e) => {
                      const newLogs = soapLogs.map((l) => (l.id === log.id ? { ...l, objective: e.target.value } : l));
                      setSoapLogs(newLogs);
                    }}
                    placeholder="T: 38.9°C, HR: 115, đau bụng giảm..."
                    className="input-field min-h-[80px] text-[12px] py-3"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#1A2332] uppercase">A — Đánh giá</label>
                  <div className="flex flex-wrap gap-2">
                    {['Tốt hơn', 'Ổn định', 'Xấu hơn'].map((a) => (
                      <button
                        key={a}
                        onClick={() => {
                          const newLogs = soapLogs.map((l) => (l.id === log.id ? { ...l, assessment: a } : l));
                          setSoapLogs(newLogs);
                        }}
                        className={`px-4 py-1.5 text-[11px] rounded-full border transition-all ${
                          log.assessment === a
                            ? 'bg-[#E8F5E9] border-[#2D7D6F] text-[#2D7D6F] font-bold'
                            : 'bg-white border-[#CBD2D9] text-[#4A5568]'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#1A2332] uppercase">P — Kế hoạch điều chỉnh</label>
                  <textarea
                    value={log.plan}
                    onChange={(e) => {
                      const newLogs = soapLogs.map((l) => (l.id === log.id ? { ...l, plan: e.target.value } : l));
                      setSoapLogs(newLogs);
                    }}
                    placeholder="Tiếp tục phác đồ, chuyển sang dịch truyền..."
                    className="input-field min-h-[80px] text-[12px] py-3"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addSoapLog}
            className="flex items-center gap-2 px-4 py-2 text-[11px] font-bold text-[#2D7D6F] bg-[#E8F5E9] border border-[#2D7D6F]/20 rounded-lg hover:bg-[#C8E6C9] transition-all"
          >
            <Plus className="w-4 h-4" />
            Thêm ngày SOAP
          </button>
        </div>
      </section>
    </div>
  );
};
