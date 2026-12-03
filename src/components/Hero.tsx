import { ChevronDown } from 'lucide-react'
import { SHOWCASE_IDS, dishById, type Dish } from '../data/menu'
import { useStore } from '../lib/store'
import DishOrbitCarousel from './DishOrbitCarousel'

const showcase = SHOWCASE_IDS.map(dishById).filter(Boolean) as Dish[]

export default function Hero() {
  const { t } = useStore()
  return (
    <DishOrbitCarousel
      dishes={showcase}
      variant="hero"
      footer={
        <a
          href="#menu"
          className="mx-auto mt-3 flex h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-bold text-white/80 transition hover:text-white"
        >
          {t('openMenu')} <ChevronDown className="size-4 motion-safe:animate-bounce" />
        </a>
      }
    />
  )
}
