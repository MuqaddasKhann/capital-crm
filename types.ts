
export enum ServiceType {
  HOME_SHIFTING = 'Home Shifting',
  OFFICE_SHIFTING = 'Office Shifting',
  CONSTRUCTION = 'Construction/Building',
  RENOVATION = 'Renovation'
}

export enum SalesStage {
  NEW_INQUIRY = 'New Inquiry',
  INTERESTED = 'Interested Client',
  VISITED = 'Site Visit Complete',
  FOLLOW_UP = 'Follow-up Stage',
  QUOTE_SENT = 'Quote Sent',
  NEGOTIATION = 'Negotiation',
  WON = 'Closed Won',
  LOST = 'Closed Lost'
}

export enum LeadTemperature {
  HOT = 'Hot',
  WARM = 'Warm',
  COLD = 'Cold'
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  service: ServiceType;
  temperature: LeadTemperature;
  source: string;
  stage: SalesStage;
  estimatedValue: number;
  lastContactDate: string;
  nextFollowupDate: string;
  notes: string;
  assignee?: 'Partner A' | 'Partner B';
  unit?: string;
}

export interface SalesTask {
  id: string;
  leadId: string;
  leadName: string;
  title: string;
  type: 'Call' | 'Message' | 'Email' | 'Visit';
  dueDate: string;
  isDone: boolean;
  priority: 'High' | 'Medium' | 'Low';
  assignee: 'Partner A' | 'Partner B';
}

export enum ProjectCategory {
  MOVER = 'Mover',
  BUILDER = 'Builder'
}

export interface Project {
  id: string;
  siteName: string;
  clientName: string;
  category: ProjectCategory;
  totalContract: number;
  amountReceived: number;
  vendorDues: number;
  progress: number;
  stage: string;
  lastUpdateDate: string;
  deadline: string;
}

export interface Alert {
  id: string;
  type: 'FOLLOW_UP' | 'QUOTE' | 'STALE_LEAD' | 'OPPORTUNITY' | 'CONSTRUCTION_DELAY' | 'PAYMENT';
  severity: 'CRITICAL' | 'WARNING';
  message: string;
  targetId: string;
}
