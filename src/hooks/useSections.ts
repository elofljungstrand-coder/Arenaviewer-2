import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Section {
  id: number;
  namn: string | null;
  beskrivning: string | null;
  arena_id: number | null;
  layout_url: string | null;
  created_at: string;
}

export const useSections = (arenaId: string) => {
  return useQuery({
    queryKey: ['sections', arenaId],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('Sektioner')
        .select('*')
        .eq('arena_id', arenaId)
        .order('namn');
      
      if (error) throw error;
      return data as Section[];
    },
    enabled: !!arenaId,
  });
};