import { useQuery } from '@tanstack/react-query';
import * as api from '../lib/api-safe';
import type { Substance } from '../lib/zod/psylog';

export function useSubstancesList() {
  return useQuery<Substance[], Error>(['substances', 'list'], async () => {
    return await api.getSubstancesList();
  }, {
    staleTime: 1000 * 60 * 2,
    cacheTime: 1000 * 60 * 10,
  });
}
