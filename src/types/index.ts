import { z } from 'zod';

export type DistributionList = {
  id: string;
  displayName: string;
  mailNickname: string;
  mail: string;
  groupType: 'Assigned' | 'Dynamic';
  description: string | null;
  // Custom metadata
  owner: string;
  purpose: string;
  visibility: 'Public' | 'Private';
  notes: string;
};

export const metadataSchema = z.object({
  owner: z.string().min(1, { message: 'Owner is required.' }),
  purpose: z.string().min(1, { message: 'Purpose is required.' }),
  visibility: z.enum(['Public', 'Private']),
  notes: z.string().optional(),
});
