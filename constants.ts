
import { Lead, ServiceType, SalesStage, LeadTemperature } from './types';

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'l1',
    name: 'Zubair Ahmed',
    phone: '923005551234',
    service: ServiceType.HOME_SHIFTING,
    temperature: LeadTemperature.HOT,
    source: 'Facebook',
    stage: SalesStage.INTERESTED,
    estimatedValue: 45000,
    lastContactDate: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    nextFollowupDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    notes: 'Inquiry for G-11 home shift. Needs site visit.',
    assignee: 'Partner A',
    unit: '5 Marla'
  },
  {
    id: 'l2',
    name: 'Malik House DHA',
    phone: '923331112222',
    service: ServiceType.CONSTRUCTION,
    temperature: LeadTemperature.HOT,
    source: 'Reference',
    stage: SalesStage.INTERESTED,
    estimatedValue: 8500000,
    lastContactDate: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    nextFollowupDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Initial discussion done. Negotiating on Grey Structure costs.',
    assignee: 'Partner B',
    unit: '1 Kanal'
  },
  {
    id: 'l3',
    name: 'Irfan Sheikh',
    phone: '923219876543',
    service: ServiceType.RENOVATION,
    temperature: LeadTemperature.WARM,
    source: 'Website',
    stage: SalesStage.FOLLOW_UP,
    estimatedValue: 250000,
    lastContactDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    nextFollowupDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Waiting for client confirmation on material selection.',
    assignee: 'Partner A',
    unit: 'Kitchen'
  }
];

export const INITIAL_TASKS: any[] = [];
