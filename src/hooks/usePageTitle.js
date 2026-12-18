import { useEffect } from 'react'

const SITE_NAME = 'The Yodeling Goat'

// Sets a per-page browser tab title, e.g. "Events | The Yodeling Goat"
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Backyard Music Venue`
  }, [title])
}
