export type TabType = 'Hành chính' | 'Lâm sàng' | 'Xét nghiệm' | 'Chẩn đoán' | 'Điều trị' | 'Lịch hẹn';

export interface PetInfo {
  name: string;
  species: string;
  breed: string;
  age: string;
  gender: string;
  weight: number;
  color: string;
  microchip: string;
}

export interface OwnerInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
  preferredChannel: string[];
}

export interface VitalSigns {
  temp: number;
  heartRate: number;
  respRate: number;
  mucousMembrane: string;
  crt: string;
  dehydration: string;
  mentalStatus: string;
  bcs: number;
  posture: string;
}

export interface SystemExam {
  integument: string;
  plns: string;
  eent: string;
  cardio: string;
  respiratory: string;
  gi: string;
  ug: string;
  neuro: string;
  ms: string;
  others: string;
}

export interface LabValues {
  bun: string;
  creatinine: string;
  alt: string;
  alp: string;
  glucose: string;
  totalProtein: string;
  pcvHct: string;
  wbc: string;
  plt: string;
}

export interface Problem {
  id: string;
  name: string;
  differential: string;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  route: string;
  frequency: string;
}

export interface SoapLog {
  id: string;
  date: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}
