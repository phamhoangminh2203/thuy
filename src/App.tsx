/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ClinicalRecord } from './components/ClinicalRecord';
import { AdminDashboard } from './components/AdminDashboard';
import { LayoutDashboard, Stethoscope } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'clinical' | 'admin'>('clinical');

  return (
    <div className="relative bg-sage-bg-main text-sage-text-main min-h-screen">
      {/* View Toggle (Floating for demo) */}
      <div className="fixed bottom-6 left-6 z-50 flex gap-2 p-1.5 bg-sage-bg-sub backdrop-blur-md rounded-2xl border border-sage-border shadow-2xl">
        <button
          onClick={() => setView('clinical')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            view === 'clinical'
              ? 'bg-sage-primary text-white shadow-lg'
              : 'text-sage-text-sub hover:bg-white hover:text-sage-text-main'
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          Bệnh án
        </button>
        <button
          onClick={() => setView('admin')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            view === 'admin'
              ? 'bg-sage-primary text-white shadow-lg'
              : 'text-sage-text-sub hover:bg-white hover:text-sage-text-main'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Admin Panel
        </button>
      </div>

      {view === 'clinical' ? <ClinicalRecord /> : <AdminDashboard />}
    </div>
  );
}

