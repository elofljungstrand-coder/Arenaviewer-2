import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Place {
  id: number;
  namn: string | null;
  panorama_url: string | null;
  sektion_id: number | null;
  created_at: string;
}

export const usePlace = (placeId: string) => {
  return useQuery({
    queryKey: ['place', placeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('Platser')
        .select('*')
        .eq('id', parseInt(placeId))
        .single();
      
      if (error) throw error;
      return data as Place;
    },
    enabled: !!placeId,
  });
};