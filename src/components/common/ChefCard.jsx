import { Link } from 'react-router-dom'
import { Star, MapPin, Heart } from 'lucide-react'
import Badge from './Badge'

const MAX_TAGS = 3

export default function ChefCard({ chef, fav, onToggleFav }) {
  const tags = chef.cuisines || []
  const shown = tags.slice(0, MAX_TAGS)
  const extra = tags.length - shown.length
  const hasPrice = Number(chef.price) > 0
  const hasReviews = Number(chef.reviews) > 0

  return (
    <article className="card flex h-full flex-col p-5 transition hover:-translate-y-1 hover:shadow-lift">
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between">
          <Badge tone={chef.available ? 'Completed' : 'Cancelled'}>{chef.available ? 'Available' : 'Booked'}</Badge>
          {onToggleFav && (
            <button
              type="button"
              aria-pressed={!!fav}
              aria-label={fav ? 'Remove from favourites' : 'Save to favourites'}
              onClick={() => onToggleFav(chef.id, !fav)}
              className="grid h-9 w-9 place-items-center rounded-full border border-cream-200 bg-white transition hover:scale-105"
            >
              <Heart className={`h-5 w-5 ${fav ? 'fill-red-500 text-red-500' : 'text-ink-700'}`} />
            </button>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate text-lg leading-tight" title={chef.name}>{chef.name}</h3>
          {hasReviews ? (
            <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {chef.rating}
              <span className="font-normal text-ink-700">({chef.reviews})</span>
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-cream-200 px-2 py-0.5 text-xs font-medium text-ink-700">New</span>
          )}
        </div>

        <p className="flex items-center gap-1 text-sm text-ink-700">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="truncate">{chef.city || 'Location not set'} · {chef.years} yrs</span>
        </p>

        <div className="flex min-h-[3.25rem] flex-wrap content-start gap-1.5">
          {shown.map((c) => <Badge key={c}>{c}</Badge>)}
          {extra > 0 && <span className="rounded-full bg-cream-200 px-2.5 py-0.5 text-xs font-semibold text-ink-700">+{extra}</span>}
          {tags.length === 0 && <span className="text-xs text-ink-700">No cuisines added yet</span>}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-cream-200 pt-4">
        {hasPrice ? (
          <p>
            <span className="text-lg font-bold">₹{Number(chef.price).toLocaleString('en-IN')}</span>
            <span className="text-xs text-ink-700"> /session</span>
          </p>
        ) : (
          <p className="text-sm text-ink-700">Price not set</p>
        )}
        <Link to={`/chefs/${chef.id}`} className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          View Profile
        </Link>
      </div>
    </article>
  )
}











{/*import { Link } from 'react-router-dom'
import { Star, MapPin, Heart } from 'lucide-react'

import Badge from './Badge'

export default function ChefCard({ chef, fav, onToggleFav }) {
  return (
    <article className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
      
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <Badge tone={chef.available ? 'Completed' : 'Cancelled'}>{chef.available ? 'Available' : 'Booked'}</Badge>
          {onToggleFav && (
            <button
              type="button"
              aria-pressed={!!fav}
              aria-label={fav ? 'Remove from favourites' : 'Save to favourites'}
              onClick={() => onToggleFav(chef.id, !fav)}
              className="grid h-9 w-9 place-items-center rounded-full border border-cream-200 bg-white transition hover:scale-105"
            >
              <Heart className={`h-5 w-5 ${fav ? 'fill-red-500 text-red-500' : 'text-ink-700'}`} />
            </button>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg leading-tight">{chef.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {chef.rating}
            <span className="font-normal text-ink-700">({chef.reviews})</span>
          </span>
        </div>

        <p className="flex items-center gap-1 text-sm text-ink-700">
          <MapPin className="h-4 w-4" />
          {chef.city || 'Location not set'} · {chef.years} yrs
        </p>

        <div className="flex flex-wrap gap-1.5">
          {chef.cuisines.map((c) => <Badge key={c}>{c}</Badge>)}
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-cream-200 pt-3">
          <p>
            <span className="text-lg font-bold">₹{chef.price.toLocaleString('en-IN')}</span>
            <span className="text-xs text-ink-700"> /session</span>
          </p>
          <Link to={`/chefs/${chef.id}`} className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            View Profile
          </Link>
        </div>
      </div>
    </article>
  )
}*/}
