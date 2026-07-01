import { useQuery } from '@tanstack/react-query'

import type { QuerySettings } from '@/api/types'

import { getSelfRepairs } from '@/api/requests/repairs'

export function useGetSelfRepairsQuery(settings?: QuerySettings<typeof getSelfRepairs>) {
  return useQuery({
    queryKey: ['getSelfRepairs'],
    queryFn: () => getSelfRepairs({ config: settings?.config }),
    ...settings?.options,
  })
}
