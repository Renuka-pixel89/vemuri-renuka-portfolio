import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** True only when fancy pointer effects (tilt/parallax) are appropriate. */
export function useFancyMotion() {
  const reduced = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => { setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches) }, [])
  return !reduced && fine
}
