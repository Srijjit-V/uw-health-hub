import { useEffect } from 'react'
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · UW Health Hub` : 'UW Health Hub'
  }, [title])
}
