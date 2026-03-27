import React from 'react';
import { Problem } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface DiagnosisTabProps {
  problems: Problem[];
  setProblems: (p: Problem[]) => void;
  tempDiagnosis: string;
  setTempDiagnosis: (d: string) => void;
  finalDiagnosis: string;
  setFinalDiagnosis: (d: string) => void;
  notes: string;
  setNotes: (n: string) => void;
}

export const DiagnosisTab: React.FC<DiagnosisTabProps> = ({
  problems,
  setProblems,
  tempDiagnosis,
  setTempDiagnosis,
  finalDiagnosis,
  setFinalDiagnosis,
  notes,
  setNotes,
}) => {
  const addProblem = () => {
    setProblems([...problems, { id: Math.random().toString(36).substr(2, 9), name: '', differential: '' }]);
  };

  const removeProblem = (id: string) => {
    setProblems(problems.filter((p) => p.id !== id));
  };

  const updateProblem = (id: string, field: keyof Problem, value: string) => {
    setProblems(problems.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  return (
    <div className="space-y-6">
      <section className="bg-sage-bg-sub p-6 rounded-xl border border-sage-border shadow-sm">
        <h3 className="text-sm font-semibold text-sage-primary mb-4 flex items-center gap-2 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-primary"></span>
          Danh sách vấn đề (Problem List)
        </h3>
        <div className="space-y-4">
          {problems.map((problem, idx) => (
            <div key={problem.id} className="flex gap-4 items-start group">
              <div className="w-8 h-8 rounded-lg bg-sage-primary/10 flex items-center justify-center text-[10px] font-bold text-sage-primary shrink-0 mt-1">
                A{idx + 1}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={problem.name}
                  onChange={(e) => updateProblem(problem.id, 'name', e.target.value)}
                  placeholder="Tên vấn đề..."
                  className="input-field text-sm font-bold"
                />
                <input
                  type="text"
                  value={problem.differential}
                  onChange={(e) => updateProblem(problem.id, 'differential', e.target.value)}
                  placeholder="Chẩn đoán phân biệt: Parvo, HGE, Thức ăn, Ký sinh trùng..."
                  className="input-field text-xs italic"
                />
              </div>
              <button
                onClick={() => removeProblem(problem.id)}
                className="p-2 text-sage-text-sub hover:text-red-500 transition-colors mt-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <button
            onClick={addProblem}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-sage-primary bg-sage-primary/10 rounded-lg hover:bg-sage-primary/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            Thêm vấn đề
          </button>
        </div>
      </section>

      <section className="bg-sage-bg-sub p-6 rounded-xl border border-sage-border shadow-sm">
        <h3 className="text-sm font-semibold text-sage-primary mb-4 flex items-center gap-2 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-sage-primary"></span>
          Chẩn đoán
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-sage-text-sub">Chẩn đoán tạm thời</label>
            <input
              type="text"
              value={tempDiagnosis}
              onChange={(e) => setTempDiagnosis(e.target.value)}
              placeholder="VD: Viêm dạ dày ruột cấp"
              className="input-field text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-sage-text-sub">Chẩn đoán xác định (sau XN)</label>
            <input
              type="text"
              value={finalDiagnosis}
              onChange={(e) => setFinalDiagnosis(e.target.value)}
              placeholder="VD: Parvo virus type 2"
              className="input-field text-sm"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-sage-text-sub">Ghi chú thêm</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tiên lượng, lưu ý điều trị..."
            className="input-field min-h-[100px] text-sm"
          />
        </div>
      </section>
    </div>
  );
};
