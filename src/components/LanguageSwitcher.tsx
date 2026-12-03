import { useStore } from '../lib/store'
import { cn } from '../lib/utils'
import type { Lang } from '../data/menu'

const LANGS: { id: Lang; label: string }[] = [
  { id: 'kz', label: 'KZ' },
  { id: 'ru', label: 'RU' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useStore()
  return (
    <div role="radiogroup" aria-label="Язык / Тіл" className="flex h-10 rounded-full bg-white/10 p-1 ring-1 ring-white/15">
      {LANGS.map((l) => (
        <button
          key={l.id}
          role="radio"
          aria-checked={lang === l.id}
          onClick={() => setLang(l.id)}
          className={cn(
            'min-w-11 rounded-full px-2.5 text-xs font-extrabold tracking-wide transition-colors',
            lang === l.id ? 'bg-gold text-ink' : 'text-white/75 hover:text-white',
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
