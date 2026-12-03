/**
 * Данные меню Hasan Family Cafe.
 * Источник: постеры «МЕНЮ 1–3» (Google Drive). Цены в тенге.
 * Чтобы изменить цену, название или фото — правьте только этот файл.
 * Фото лежат в public/img/ (WebP).
 */

export type Lang = 'ru' | 'kz'
export type L10n = Record<Lang, string>

export interface Category {
  id: string
  name: L10n
  /** Цвет акцента для орбитальной карусели */
  accent: string
}

export interface Extra {
  id: string
  name: L10n
  price: number
}

export interface Dish {
  id: string
  category: string
  name: L10n
  /** Состав, если указан в исходном меню */
  description?: L10n
  /** Порция / вес / объём, если указаны в исходном меню */
  portion?: L10n
  price: number
  image: string
  /** id дополнительных опций из EXTRAS */
  extras?: string[]
}

export const EXTRAS: Record<string, Extra> = {
  cheese: { id: 'cheese', name: { ru: 'Сыр', kz: 'Ірімшік' }, price: 200 },
}

export const CATEGORIES: Category[] = [
  { id: 'doner', name: { ru: 'Донер', kz: 'Донер' }, accent: '#E9A23B' },
  { id: 'burgers', name: { ru: 'Бургеры', kz: 'Бургерлер' }, accent: '#F2B53A' },
  { id: 'pizza', name: { ru: 'Пицца', kz: 'Пицца' }, accent: '#D61F26' },
  { id: 'sushi', name: { ru: 'Суши роллы', kz: 'Суши роллдар' }, accent: '#F0683A' },
  { id: 'chicken', name: { ru: 'Чикен', kz: 'Чикен' }, accent: '#C9781F' },
]

const img = (f: string) => `img/${f}.webp`
const same = (s: string): L10n => ({ ru: s, kz: s })

const doner = (id: string, name: string, price: number): Dish => ({
  id, category: 'doner', name: same(name), price, image: img('doner'), extras: ['cheese'],
})
const burger = (id: string, name: string, price: number, photo: string): Dish => ({
  id, category: 'burgers', name: same(name), price, image: img(photo), extras: ['cheese'],
})
const pizza = (id: string, name: string, price: number, ru: string, kz: string): Dish => ({
  id, category: 'pizza', name: same(name), price, image: img('pizza'), description: { ru, kz },
})
const roll = (id: string, name: string, price: number): Dish => ({
  id, category: 'sushi', name: same(name), price, image: img('sushi'),
})

export const DISHES: Dish[] = [
  // ДОНЕР
  doner('doner-chicken', 'Донер куриный', 1250),
  doner('doner-assorti', 'Донер ассорти', 1500),
  doner('doner-beef', 'Донер говяжий', 1600),
  doner('doner-cheese', 'Донер с сыром', 1450),
  doner('doner-fried', 'Донер жареный', 1600),
  doner('doner-baton', 'Батон донер', 1600),
  doner('doner-mega', 'Мега донер', 2350),

  // БУРГЕРЫ
  burger('burger-chicken', 'Бургер куриный', 1600, 'burger-poster'),
  burger('burger-beef', 'Бургер говяжий', 1800, 'burger'),
  burger('burger-chicken-2', 'Чикен бургер', 1700, 'burger-poster'),
  burger('burger-cheese', 'Сырный бургер', 3800, 'cheeseburger'),

  // ПИЦЦА
  pizza('pizza-margarita', 'Маргарита', 2500,
    'Томатный соус, сыр моцарелла, помидоры',
    'Томат соусы, моцарелла ірімшігі, қызанақ'),
  pizza('pizza-pepperoni', 'Пепперони', 2700,
    'Томатный соус, сыр моцарелла, колбаса',
    'Томат соусы, моцарелла ірімшігі, колбаса'),
  pizza('pizza-bolognese', 'Болоньезе', 3190,
    'Томатный соус, сыр моцарелла, говяжий фарш, помидоры',
    'Томат соусы, моцарелла ірімшігі, сиыр етінің фаршы, қызанақ'),
  pizza('pizza-chicken-cheese', 'Курица сырная', 3290,
    'Томатный соус, сырный соус, курица, сыр моцарелла, помидоры',
    'Томат соусы, ірімшік соусы, тауық еті, моцарелла ірімшігі, қызанақ'),
  pizza('pizza-four-seasons', 'Четыре сезона', 3290,
    'Томатный соус, сыр моцарелла, колбаса, курица, грибы, помидоры',
    'Томат соусы, моцарелла ірімшігі, колбаса, тауық еті, саңырауқұлақ, қызанақ'),
  pizza('pizza-mushroom', 'Пицца с грибами', 3290,
    'Томатный соус, сыр моцарелла, шампиньоны',
    'Томат соусы, моцарелла ірімшігі, шампиньон саңырауқұлағы'),
  pizza('pizza-veggie', 'Вегетарианская', 3350,
    'Томатный соус, сыр моцарелла, помидоры, шампиньоны, листья салата',
    'Томат соусы, моцарелла ірімшігі, қызанақ, шампиньон саңырауқұлағы, салат жапырағы'),

  // СУШИ РОЛЛЫ
  roll('roll-california', 'Калифорния', 1990),
  roll('roll-california-baked', 'Калифорния запечённая', 2290),
  roll('roll-tempura', 'Темпура', 2190),
  roll('roll-sake-tempura', 'Саке темпура', 2190),
  roll('roll-caesar', 'Цезарь', 2290),
  roll('roll-philadelphia', 'Филадельфия', 2190),
  roll('roll-philadelphia-fried', 'Филадельфия жареная', 2390),
  roll('roll-philadelphia-light', 'Филадельфия лайт', 2800),
  roll('roll-philadelphia-baked', 'Филадельфия запечённая', 2390),
  roll('roll-geisha', 'Поцелуй гейши', 2500),
  roll('roll-burger', 'Roll Burger', 3190),

  // ЧИКЕН
  { id: 'chicken-7', category: 'chicken', name: { ru: 'Чикен 7 шт', kz: 'Чикен 7 дана' },
    portion: { ru: '7 шт', kz: '7 дана' }, price: 1800, image: img('chicken') },
  { id: 'chicken-14', category: 'chicken', name: { ru: 'Чикен 14 шт', kz: 'Чикен 14 дана' },
    portion: { ru: '14 шт', kz: '14 дана' }, price: 3200, image: img('chicken') },
]

/** Блюда для орбитальной карусели на главном экране (по одному на каждое фото). */
export const SHOWCASE_IDS = [
  'burger-beef', 'doner-chicken', 'pizza-pepperoni', 'roll-philadelphia', 'chicken-7', 'burger-cheese',
]

export const dishById = (id: string) => DISHES.find((d) => d.id === id)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)!
