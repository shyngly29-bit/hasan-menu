import { Search } from 'lucide-react'
import { useStore } from '../lib/store'
import { asset } from '../lib/utils'
import LanguageSwitcher from './LanguageSwitcher'
import { Button } from './ui/button'

export default function Header() {
  const { t, table, setSearchOpen } = useStore()
  return (
    <header className="pt-safe bg-night text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
        <h1 className="mr-auto">
          <img src={asset('img/logo.webp')} alt="Hasan Family Cafe" width={535} height={165} className="h-9 w-auto min-[380px]:h-11 sm:h-12" />
        </h1>
        {table && (
          <span className="hidden rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-gold min-[380px]:inline">
            {t('table')} {table}
          </span>
        )}
        <LanguageSwitcher />
        <Button variant="glass" size="icon" aria-label={t('search')} onClick={() => setSearchOpen(true)}>
          <Search className="size-5" />
        </Button>
      </div>
    </header>
  )
}
