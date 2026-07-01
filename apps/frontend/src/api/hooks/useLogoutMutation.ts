import { useMutation } from '@tanstack/react-query'

import type { MutationSettings } from '@/api/types'

import { logout } from '@/api/requests/auth'

export function useLogoutMutation(settings?: MutationSettings<void, typeof logout>) {
  return useMutation({
    mutationKey: ['logout'],
    mutationFn: () => logout({ config: settings?.config }),
    ...settings?.options,
  })
}
