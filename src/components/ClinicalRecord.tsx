import React, { useState } from 'react';
import { TabType, PetInfo, OwnerInfo, VitalSigns, SystemExam, LabValues, Problem, Medication, SoapLog } from '../types';
import { AdministrativeTab } from './AdministrativeTab';
import { ClinicalTab } from './ClinicalTab';
import { LabTab } from './LabTab';
import { DiagnosisTab } from './DiagnosisTab';
import { TreatmentTab } from './TreatmentTab';
import { AppointmentTab } from './AppointmentTab';
import { User, ClipboardList, Activity, Stethoscope, Pill, Calendar, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ClinicalRecord: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Lâm sàng');

  // State for all data
  const [pet, setPet] = useState<PetInfo>({
    name: 'Milo',
    species: 'Chó',
    breed: 'Golden Retriever',
    age: '2 tuổi 3 tháng',
    gender: 'Đực đã thiến',
    weight: 12.5,
    color: 'Vàng kem',
    microchip: 'XXXXXXXXXXXXXXXX',
  });

  const [owner, setOwner] = useState<OwnerInfo>({
    name: 'Nguyễn Văn A',
    phone: '09xxxxxxxx',
    email: 'email@gmail.com',
    address: 'Quận/Huyện, TP',
    preferredChannel: ['Zalo', 'SMS'],
  });

  const [vitals, setVitals] = useState<VitalSigns>({
    temp: 38.6,
    heartRate: 110,
    respRate: 23,
    mucousMembrane: 'Hồng',
    crt: '<2 giây',
    dehydration: 'Không',
    mentalStatus: 'Sáng suốt',
    bcs: 5,
    posture: '',
  });

  const [exam, setExam] = useState<SystemExam>({
    integument: '',
    plns: '',
    eent: '',
    cardio: '',
    respiratory: '',
    gi: '',
    ug: '',
    neuro: '',
    ms: '',
    others: '',
  });

  const [labValues, setLabValues] = useState<LabValues>({
    bun: '10-30',
    creatinine: '0.5-1.6',
    alt: '10-90',
    alp: '20-150',
    glucose: '65-120',
    totalProtein: '5.4-7.5',
    pcvHct: '37-55',
    wbc: '6-17',
    plt: '200-500',
  });

  const [problems, setProblems] = useState<Problem[]>([
    { id: '1', name: 'Tiêu chảy cấp', differential: 'Chẩn đoán phân biệt: Parvo, HGE, Thức ăn, Ký sinh trùng...' },
    { id: '2', name: 'Mất nước trung bình', differential: 'Chẩn đoán phân biệt...' },
  ]);

  const [tempDiagnosis, setTempDiagnosis] = useState('');
  const [finalDiagnosis, setFinalDiagnosis] = useState('');
  const [notes, setNotes] = useState('');

  const [medications, setMedications] = useState<Medication[]>([
    { id: '1', name: 'Metronidazole', dose: '15 mg/kg', route: 'PO', frequency: 'BID' },
    { id: '2', name: 'Cerenia (Maropitant)', dose: '1 mg/kg', route: 'IM', frequency: 'SID' },
  ]);

  const [fluids, setFluids] = useState("Lactated Ringer's");
  const [fluidRate, setFluidRate] = useState('21');
  const [fluidVolume, setFluidVolume] = useState('500');
  const [fluidAdditives] = useState('KCl 20 mEq/L');
  const [supportiveCare, setSupportiveCare] = useState('Ăn kiêng Royal Canin Gastrointestinal, nhịn ăn 12h đầu, oxy qua mặt nạ nếu SpO2 < 94%...');

  const [soapLogs, setSoapLogs] = useState<SoapLog[]>([
    {
      id: '1',
      date: '25/03/2026',
      subjective: 'Chó ăn 50% khẩu phần, nôn 1 lần, phân vẫn lỏng...',
      objective: 'T: 38.9°C, HR: 115, đau bụng giảm, CRT <2s...',
      assessment: 'Tốt hơn',
      plan: 'Tiếp tục phác đồ, chuyển sang dịch truyền 10 mL/h, thêm probiotics...',
    },
  ]);

  const tabs: { type: TabType; icon: React.ReactNode }[] = [
    { type: 'Hành chính', icon: <User className="w-4 h-4" /> },
    { type: 'Lâm sàng', icon: <Stethoscope className="w-4 h-4" /> },
    { type: 'Xét nghiệm', icon: <Activity className="w-4 h-4" /> },
    { type: 'Chẩn đoán', icon: <ClipboardList className="w-4 h-4" /> },
    { type: 'Điều trị', icon: <Pill className="w-4 h-4" /> },
    { type: 'Lịch hẹn', icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-sage-bg-main p-4 md:p-8 font-sans text-sage-text-sub">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="bg-white p-4 rounded-2xl border border-sage-border shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#2D7D6F] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#2D7D6F]/20">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#1A2332] leading-tight">Bệnh án điện tử thú y</h1>
              <p className="text-xs font-medium text-[#8C9BAB]">Hệ thống quản lý hồ sơ & lịch khám</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-[#8C9BAB] uppercase tracking-widest">BA-2026-00421</p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold border border-[#C8E6C9] mt-1">
              Ca mới
            </span>
          </div>
        </header>

        {/* Tab Navigation */}
        <nav className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.type}
              onClick={() => setActiveTab(tab.type)}
              className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg text-[11px] font-bold transition-all border min-w-[100px] h-[60px] ${
                activeTab === tab.type
                  ? 'bg-white border-[#2D7D6F] text-[#1A2332] shadow-sm'
                  : 'bg-[#F7F8F9] border-[#E2E5E8] text-[#8C9BAB] hover:bg-white'
              }`}
            >
              <span className={activeTab === tab.type ? 'text-[#2D7D6F]' : 'text-[#8C9BAB]'}>
                {tab.icon}
              </span>
              {tab.type}
            </button>
          ))}
        </nav>

        {/* Tab Content */}
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'Hành chính' && (
                <AdministrativeTab pet={pet} owner={owner} setPet={setPet} setOwner={setOwner} />
              )}
              {activeTab === 'Lâm sàng' && (
                <ClinicalTab vitals={vitals} exam={exam} setVitals={setVitals} setExam={setExam} />
              )}
              {activeTab === 'Xét nghiệm' && <LabTab labValues={labValues} setLabValues={setLabValues} />}
              {activeTab === 'Chẩn đoán' && (
                <DiagnosisTab
                  problems={problems}
                  setProblems={setProblems}
                  tempDiagnosis={tempDiagnosis}
                  setTempDiagnosis={setTempDiagnosis}
                  finalDiagnosis={finalDiagnosis}
                  setFinalDiagnosis={setFinalDiagnosis}
                  notes={notes}
                  setNotes={setNotes}
                />
              )}
              {activeTab === 'Điều trị' && (
                <TreatmentTab
                  medications={medications}
                  setMedications={setMedications}
                  fluids={fluids}
                  setFluids={setFluids}
                  fluidRate={fluidRate}
                  setFluidRate={setFluidRate}
                  fluidVolume={fluidVolume}
                  setFluidVolume={setFluidVolume}
                  fluidAdditives={fluidAdditives}
                  setFluidAdditives={() => {}}
                  supportiveCare={supportiveCare}
                  setSupportiveCare={setSupportiveCare}
                  soapLogs={soapLogs}
                  setSoapLogs={setSoapLogs}
                />
              )}
              {activeTab === 'Lịch hẹn' && <AppointmentTab />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer Actions */}
        <footer className="flex items-center justify-end gap-3 pt-4 border-t border-sage-border">
          <button className="px-6 py-2.5 text-xs font-bold text-sage-text-sub hover:text-sage-text-main transition-colors">
            Hủy bỏ
          </button>
          <button className="px-8 py-2.5 bg-sage-primary text-white rounded-xl text-xs font-bold shadow-lg hover:opacity-90 transition-all transform active:scale-95">
            Lưu bệnh án
          </button>
        </footer>
      </div>
    </div>
  );
};
