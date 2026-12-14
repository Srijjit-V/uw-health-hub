import { Phone, Globe, FileText, ShieldCheck, Building2, IdCard, HeartHandshake, Umbrella } from 'lucide-react'
import type { Resource } from '../data/resources'

const MAP = { phone: Phone, globe: Globe, file: FileText, shield: ShieldCheck, clinic: Building2, idcard: IdCard, heart: HeartHandshake, umbrella: Umbrella }
export function ResIcon({ name, size = 26 }: { name: Resource['icon']; size?: number }) {
  const I = MAP[name]
  return <I size={size} aria-hidden="true" strokeWidth={1.8} />
}

/** Welcome illustration: clipboard with a cross, folder, stethoscope. Drawn for this project. */
export function Hero() {
  return (
    <svg viewBox="0 0 570 386" role="img" aria-label="Illustration of a clipboard with a medical cross, a folder and a stethoscope">
      <ellipse cx="285" cy="322" rx="190" ry="14" fill="#d9cdee" />
      <circle cx="300" cy="165" r="105" fill="#e3d9f2" />
      <path d="M118 150h72v-18h30v18h140v-8h30v180H118z" fill="#32006e" opacity=".0" />
      <rect x="96" y="150" width="372" height="170" rx="10" fill="#32006e" />
      <rect x="118" y="130" width="64" height="30" rx="6" fill="#b7a57a" />
      <rect x="96" y="150" width="372" height="22" rx="8" fill="#4b2488" />
      <g transform="rotate(5 270 190)">
        <rect x="170" y="66" width="190" height="250" rx="14" fill="#fff" stroke="#d9cdee" strokeWidth="6" />
        <rect x="232" y="50" width="66" height="34" rx="10" fill="#b9a6d6" />
        <rect x="252" y="58" width="26" height="12" rx="6" fill="#fff" />
        <path d="M262 112h26v26h26v26h-26v26h-26v-26h-26v-26h26z" fill="#32006e" />
        <rect x="204" y="214" width="126" height="9" rx="4.5" fill="#b9a6d6" />
        <rect x="204" y="240" width="126" height="9" rx="4.5" fill="#cbbbe4" />
        <rect x="204" y="266" width="96" height="9" rx="4.5" fill="#d9cdee" />
        <rect x="204" y="288" width="60" height="9" rx="4.5" fill="#e6dff1" />
      </g>
      <path d="M392 200c-16 0-24 12-24 34 0 40 8 58 40 58 28 0 44-14 44-38" fill="none" stroke="#9b82c4" strokeWidth="9" strokeLinecap="round" />
      <path d="M392 200v-30M432 200v-30" stroke="#9b82c4" strokeWidth="9" strokeLinecap="round" />
      <circle cx="400" cy="290" r="20" fill="#fff" stroke="#b9a6d6" strokeWidth="8" />
      <circle cx="400" cy="290" r="8" fill="#e3d9f2" />
    </svg>
  )
}
