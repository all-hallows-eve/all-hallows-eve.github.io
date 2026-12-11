import { useEffect, useState } from 'react'

export default function useImageRatios(urls) {
  const [ratios, setRatios] = useState({})
  const key = urls.join('\n')

  useEffect(() => {
    if (!key) return
    let cancelled = false
    for (const url of key.split('\n')) {
      const img = new Image()
      img.onload = () => {
        if (!cancelled) setRatios((r) => ({ ...r, [url]: img.naturalWidth / img.naturalHeight }))
      }
      img.src = url
    }
    return () => { cancelled = true }
  }, [key])

  return ratios
}
