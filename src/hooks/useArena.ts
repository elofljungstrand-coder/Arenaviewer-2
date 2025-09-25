import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Arena } from './useArenas';

export const useArena = (id: string) => {
  return useQuery({
    queryKey: ['arena', id],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('Arenor')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      
      if (error) throw error;
      return data as Arena;
    },
    enabled: !!id,
  });
};