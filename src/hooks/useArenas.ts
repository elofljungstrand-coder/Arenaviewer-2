import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Arena {
  id: number;
  namn: string | null;
  beskrivning: string | null;
  thumnail_url: string | null;
  layout_url: string | null;
  created_at: string;
}

export const useArenas = () => {
  return useQuery({
    queryKey: ['arenas'],
    queryFn: async () => {
      console.log('🔍 Fetching arenas from Supabase...');
      
      try {
        const { data, error } = await supabase
          .from('Arenor')
          .select('*')
          .order('namn');
        
        console.log('📊 Supabase response:', { data, error });
        
        if (error) {
          console.error('❌ Supabase error:', error);
          throw new Error(`Database error: ${error.message} (Code: ${error.code})`);
        }

        if (!data) {
          console.warn('⚠️ No data returned from Supabase');
          return [];
        }

        console.log(`✅ Successfully fetched ${data.length} arenas`);
        return data as Arena[];
      } catch (err) {
        console.error('💥 Query failed:', err);
        throw err;
      }
    },
    retry: (failureCount, error) => {
      console.log(`🔄 Retry attempt ${failureCount + 1} for error:`, error);
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};