import type { DistributionList } from '@/types';

// In-memory data store to simulate a database.
// In a real app, you'd use a database like PostgreSQL, MongoDB, or Firebase.
// We use a global variable to persist data across hot reloads in development.
declare global {
  var distributionLists: DistributionList[] | undefined;
}

const initialData: DistributionList[] = [
  {
    id: '1',
    displayName: 'All Employees',
    mailNickname: 'all.employees',
    mail: 'all.employees@example.com',
    groupType: 'Dynamic',
    description: 'Distribution list for all full-time employees.',
    owner: 'IT Department',
    purpose: 'Company-wide announcements and alerts.',
    visibility: 'Private',
    notes: 'Membership is updated automatically based on employee status.',
  },
  {
    id: '2',
    displayName: 'Marketing Team',
    mailNickname: 'marketing.team',
    mail: 'marketing.team@example.com',
    groupType: 'Assigned',
    description: 'DL for the global marketing team.',
    owner: 'Jane Doe',
    purpose: 'Internal marketing team communications.',
    visibility: 'Private',
    notes: 'Please contact Jane Doe to be added to this list.',
  },
  {
    id: '3',
    displayName: 'Engineering Leads',
    mailNickname: 'eng.leads',
    mail: 'eng.leads@example.com',
    groupType: 'Assigned',
    description: 'All engineering team leads.',
    owner: 'John Smith',
    purpose: 'Coordination and planning for engineering projects.',
    visibility: 'Private',
    notes: '',
  },
  {
    id: '4',
    displayName: 'Company Newsletter',
    mailNickname: 'newsletter',
    mail: 'newsletter@example.com',
    groupType: 'Dynamic',
    description: 'Subscribers to the external company newsletter.',
    owner: 'Corporate Communications',
    purpose: 'External communication and brand promotion.',
    visibility: 'Public',
    notes: 'Users can subscribe and unsubscribe freely.',
  },
  {
    id: '5',
    displayName: 'Project Phoenix Members',
    mailNickname: 'project.phoenix',
    mail: 'project.phoenix@example.com',
    groupType: 'Assigned',
    description: 'All members of the top-secret Project Phoenix.',
    owner: 'CIO Office',
    purpose: 'Confidential project communications.',
    visibility: 'Private',
    notes: 'Membership is highly restricted and requires CIO approval.',
  },
];

const dls = global.distributionLists || (global.distributionLists = initialData);

export async function getDistributionLists(): Promise<DistributionList[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  // Return a deep copy to prevent mutation of the original data store
  return JSON.parse(JSON.stringify(dls));
}

export async function updateDistributionListMetadata(
  id: string,
  metadata: Partial<Pick<DistributionList, 'owner' | 'purpose' | 'visibility' | 'notes'>>
): Promise<DistributionList | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const dlIndex = dls.findIndex(dl => dl.id === id);
  if (dlIndex === -1) {
    return null;
  }
  dls[dlIndex] = { ...dls[dlIndex], ...metadata };
  return JSON.parse(JSON.stringify(dls[dlIndex]));
}
