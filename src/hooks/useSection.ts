import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Section } from './useSections';

export const useSection = (sectionId: string) => {
  return useQuery({
    queryKey: ['section', sectionId],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('Sektioner')
        .select('*')
        .eq('id', sectionId)
        .maybeSingle();
      
      if (error) throw error;
      return data as Section;
    },
    enabled: !!sectionId,
  });
};