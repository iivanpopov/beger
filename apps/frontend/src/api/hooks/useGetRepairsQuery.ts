import { useQuery } from '@tanstack/react-query'

import type { GetRepairsPayload, QuerySettings } from '@/api/types'

import { getRepairs } from '@/api/requests/repairs'

export function useGetRepairsQuery(
  payload: GetRepairsPayload,
  settings?: QuerySettings<typeof getRepairs>,
) {
  return useQuery({
    queryKey: ['getRepairs', payload],
    queryFn: () => getRepairs({ payload, config: settings?.config }),
    ...settings?.options,
  })
}
