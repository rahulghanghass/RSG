import { MapPin, Phone } from 'lucide-react'
import type { Demo } from '../content/demos'
import { useGoogleFont } from '../lib/useGoogleFont'

/** A small phone-shaped preview of a sample site. Decorative: the real page is one click away. */
export default function PhonePreview({ demo, className = '' }: { demo: Demo; className?: string }) {
  useGoogleFont(demo.fontQuery)
  const t = demo.theme
  const Icon = demo.icon
  const heading = { fontFamily: `"${demo.font}"`, fontWeight: demo.headingWeight ?? 700 }
  return (
    <div
      aria-hidden="true"
      className={`w-56 shrink-0 rounded-[2.2rem] border-[7px] border-[#1f1b16] bg-[#1f1b16] shadow-[0_8px_24px_rgba(31,27,22,0.12)] ${className}`}
    >
      <div className="overflow-hidden rounded-[1.7rem]" style={{ background: t.bg, color: t.text }}>
        <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-[#1f1b16]/80" />
        <div className="flex items-center gap-1.5 px-4 pt-3 pb-2 text-[11px] font-bold" style={heading}>
          <Icon className="size-3.5" style={{ color: t.primary }} />
          {demo.name}
        </div>
        <div className="px-4 pt-3 pb-4">
          <span
            className="inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold"
            style={{ background: t.primary, color: t.onPrimary }}
          >
            {demo.badge}
          </span>
          <p className="mt-2 text-xl leading-tight font-bold" style={heading}>
            {demo.headline}
          </p>
          <div className="mt-3 flex gap-1.5">
            <span
              className="flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-[10px] font-semibold"
              style={{ background: t.cta, color: t.onCta }}
            >
              <Phone className="size-3" /> Call
            </span>
            <span
              className="flex flex-1 items-center justify-center gap-1 rounded-md border py-1.5 text-[10px] font-semibold"
              style={{ borderColor: t.line }}
            >
              <MapPin className="size-3" /> Directions
            </span>
          </div>
        </div>
        <div className="mx-3 mb-4 rounded-lg p-3" style={{ background: t.surface }}>
          <p className="text-[10px] font-bold" style={heading}>
            {demo.servicesTitle}
          </p>
          {demo.services.slice(0, 4).map((s) => (
            <div key={s.name} className="mt-1.5 flex gap-1 text-[9px]">
              <span className="truncate" style={{ color: t.muted }}>
                {s.name}
              </span>
              <span className="mb-[3px] min-w-3 flex-1 self-end border-b border-dotted" style={{ borderColor: t.muted }} />
              <span className="font-semibold">{s.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
