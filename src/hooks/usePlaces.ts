import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Place {
  id: number;
  namn: string | null;
  panorama_url: string | null;
  sektion_id: number | null;
  created_at: string;
}

export const usePlaces = (sectionId: string) => {
  return useQuery({
    queryKey: ['places', sectionId],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('Platser')
        .select('*')
        .eq('sektion_id', sectionId)
        .order('namn');
      
      if (error) throw error;
      return data as Place[];
    },
    enabled: !!sectionId,
  });
};