'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { updateDistributionListMetadata } from '@/lib/data';
import { metadataSchema } from '@/types';

export async function updateMetadataAction(
  id: string,
  data: z.infer<typeof metadataSchema>
) {
  try {
    // The data is already validated by zod resolver on the client
    await updateDistributionListMetadata(id, data);
    revalidatePath('/');
    return { success: true, message: 'Metadata updated successfully.' };
  } catch (error) {
    return { success: false, message: 'Database Error: Failed to update metadata.' };
  }
}
