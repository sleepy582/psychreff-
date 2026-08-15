import { useQuery } from '@tanstack/react-query';
import * as api from '../lib/api-safe';
import type { Substance } from '../lib/zod/psylog';

export function useSubstance(id?: string | number) {
  return useQuery<Substance, Error>(['substance', id], async () => {
    if (id === undefined || id === null) throw new Error('No id provided');
    return await api.getSubstanceById(id);
  }, {
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 60,
  });
}
