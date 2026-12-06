import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { photosService } from '../../services/photosService'

function SafeImg({ src, alt, className }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])
  return bad
    ? <div className={`grid place-items-center bg-cream-100 text-ink-700 ${className}`}><ImageOff className="h-8 w-8" aria-label="Image could not be loaded" /></div>
    : <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

export default function ChefGallery({ chefId, name = 'Chef', fallback }) {
  const [photos, setPhotos] = useState(fallback ? [fallback] : [])
  const [i, setI] = useState(0)
  useEffect(() => {
    let off = false
    photosService.forChef(chefId).then((r) => {
      if (off) return
      const l = [...new Set([r.photo_url, ...(r.gallery || [])].filter(Boolean))]
      if (l.length) { setPhotos(l); setI(0) }
    }).catch(() => { /* keep the fallback photo */ })
    return () => { off = true }
  }, [chefId])
  if (!photos.length) return null
  return <div className="space-y-3">
    <SafeImg src={photos[i]} alt={`${name}, photo ${i + 1} of ${photos.length}`} className="aspect-[4/3] w-full rounded-2xl" />
    {photos.length > 1 && <div className="flex gap-2 overflow-x-auto pb-1">
      {photos.map((src, k) => <button key={src} type="button" onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-current={k === i}
        className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${k === i ? 'border-brand-600' : 'border-transparent'}`}>
        <SafeImg src={src} alt="" className="h-full w-full" /></button>)}</div>}
  </div>
}
