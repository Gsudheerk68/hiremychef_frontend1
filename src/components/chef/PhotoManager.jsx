import { useEffect, useRef, useState } from 'react'
import { Plus, Trash2, Star, Save, ImageOff, Upload, Loader2 } from 'lucide-react'
import Button from '../common/Button'
import { useToast } from '../../context/ToastContext'
import { photosService } from '../../services/photosService'

const MAX = 8
const MAX_MB = 5
const TYPES = ['image/jpeg', 'image/png', 'image/webp']
const isHttps = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && !x.username && !x.password } catch { return false } }

function Thumb({ src, alt }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className="grid h-full w-full place-items-center bg-cream-100 text-ink-700"><ImageOff className="h-6 w-6" aria-label="Image could not be loaded" /></div>
    : <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className="h-full w-full object-cover" />
}

export default function PhotoManager() {
  const toast = useToast(); const fileRef = useRef(null)
  const [list, setList] = useState([])   // first item is the main photo
  const [url, setUrl] = useState(''); const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false); const [uploading, setUploading] = useState(false)

  useEffect(() => {
    photosService.mine()
      .then((r) => setList([...new Set([r.photo_url, ...(r.gallery || [])].filter(Boolean))]))
      .catch((e) => toast(e.message, 'error'))
      .finally(() => setLoading(false))
  }, [])

  const add = () => {
    const u = url.trim()
    if (!isHttps(u)) return setErr('Paste a full https:// image link')
    if (u.length > 500) return setErr('That link is too long (500 characters max)')
    if (list.includes(u)) return setErr('That photo is already added')
    if (list.length >= MAX) return setErr(`You can add up to ${MAX} photos`)
    setList([...list, u]); setUrl(''); setErr('')
  }
  const pick = async (e) => {
    const file = e.target.files?.[0]; e.target.value = ''   // lets the same file be chosen again
    if (!file) return
    if (list.length >= MAX) return setErr(`You can add up to ${MAX} photos`)
    if (!TYPES.includes(file.type)) return setErr('Choose a JPEG, PNG or WebP image')
    if (file.size > MAX_MB * 1024 * 1024) return setErr(`That image is larger than ${MAX_MB} MB`)
    setErr(''); setUploading(true)
    try { const r = await photosService.upload(file); setList((l) => (l.includes(r.url) ? l : [...l, r.url])) }
    catch (x) { setErr(x.message) } finally { setUploading(false) }
  }
  const remove = (i) => setList(list.filter((_, k) => k !== i))
  const makeMain = (i) => setList([list[i], ...list.filter((_, k) => k !== i)])
  const save = async () => {
    setBusy(true)
    try {
      const r = await photosService.save({ photo_url: list[0] ?? null, gallery: list.slice(1) })
      setList([...new Set([r.photo_url, ...(r.gallery || [])].filter(Boolean))])
      toast('Photos saved')
    } catch (e) { toast(e.message, 'error') } finally { setBusy(false) }
  }

  return <div className="card space-y-4 p-6">
    <div><h2 className="text-xl">Photos</h2>
      <p className="text-sm text-ink-700">Upload photos of your dishes and your cooking, or paste image links. The first photo is your main photo. Only use photos you own or have permission to use. Uploaded photos are resized, and location data in them is removed.</p></div>
    {loading ? <p className="text-sm text-ink-700">Loading…</p> : <>
      {list.length === 0 && <p className="rounded-xl bg-cream-100 p-4 text-sm text-ink-700">No photos yet. Chefs with photos get more bookings.</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {list.map((src, i) => <div key={src} className="space-y-1.5">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-cream-200">
            <Thumb src={src} alt={i === 0 ? 'Main photo' : `Photo ${i + 1}`} />
            {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">Main</span>}</div>
          <div className="flex gap-1.5">
            {i > 0 && <button type="button" onClick={() => makeMain(i)} className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-cream-200 py-1 text-xs font-medium hover:border-brand-600"><Star className="h-3.5 w-3.5" />Main</button>}
            <button type="button" onClick={() => remove(i)} aria-label={`Remove photo ${i + 1}`} className="flex flex-1 items-center justify-center rounded-lg border border-cream-200 py-1 text-red-600 hover:border-red-400"><Trash2 className="h-3.5 w-3.5" /></button></div></div>)}
      </div>

      <div className="space-y-3">
        <div>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} className="sr-only" id="photo-file" />
          <Button type="button" variant="secondary" onClick={() => fileRef.current?.click()} disabled={uploading || list.length >= MAX}>
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}Upload from device</Button>
          <span className="ml-3 text-xs text-ink-700">JPEG, PNG or WebP, up to {MAX_MB} MB</span></div>
        <div>
          <label htmlFor="photo-url" className="label">Or add a photo link</label>
          <div className="flex gap-2">
            <input id="photo-url" value={url} onChange={(e) => { setUrl(e.target.value); setErr('') }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add() } }} placeholder="https://…" maxLength={500} className="flex-1 rounded-xl border border-cream-200 px-3 py-2.5 text-sm" />
            <Button type="button" variant="secondary" onClick={add} disabled={!url.trim()}><Plus className="h-4 w-4" />Add</Button></div></div>
        {err && <p role="alert" className="text-xs text-red-600">{err}</p>}
        <p className="text-xs text-ink-700">{list.length} of {MAX} photos. Remember to press Save photos.</p></div>
      <Button onClick={save} loading={busy}><Save className="h-4 w-4" />Save photos</Button></>}
  </div>
}
