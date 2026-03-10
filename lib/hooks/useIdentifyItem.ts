import { useState } from 'react';
import functions from '@react-native-firebase/functions';
import { IdentifyItemResponse } from '@/lib/types';

const IDENTIFY_ITEM = 'identifyItem';

interface UseIdentifyItemResult {
  identify: (photoUrl: string) => Promise<IdentifyItemResponse>;
  loading: boolean;
  error: string | null;
}

export function useIdentifyItem(): UseIdentifyItemResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const identify = async (photoUrl: string): Promise<IdentifyItemResponse> => {
    setLoading(true);
    setError(null);
    try {
      const callable = functions().httpsCallable<
        { photoUrl: string },
        IdentifyItemResponse
      >(IDENTIFY_ITEM);
      const result = await callable({ photoUrl });
      return result.data;
    } catch (e: any) {
      const message =
        e?.message ?? 'AI identification is temporarily unavailable.';
      setError(message);
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { identify, loading, error };
}
