
export enum CaseStatus {
  SCREENING = 'Screening',
  STRATEGY = 'Strategimøde',
  DRAFTING = 'Udarbejdelse af klage',
  COMPLETED = 'Afsluttet'
}

export enum CustomerType {
  SINGLE = 'Enkeltkøb',
  SUBSCRIBER = 'Abonnent'
}

export interface Case {
  id: string;
  title: string;
  studentName: string;
  status: CaseStatus;
  deadline: string;
  checklist: {
    aktindsigt: boolean;
    journaler: boolean;
    studieordning: boolean;
  };
}

export interface Student {
  id: string;
  name: string;
  email: string;
  type: CustomerType;
  semester: number;
  history: string[];
}

export interface Staff {
  id: string;
  name: string;
  position: string;
  email: string;
  initials: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  category: string;
}
