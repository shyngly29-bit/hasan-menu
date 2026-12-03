import type { Lang } from '../data/menu'

const dict = {
  menu: { ru: 'Меню', kz: 'Мәзір' },
  search: { ru: 'Поиск', kz: 'Іздеу' },
  searchPh: { ru: 'Найти блюдо…', kz: 'Тағамды іздеу…' },
  nothing: { ru: 'Ничего не найдено', kz: 'Ештеңе табылмады' },
  toCart: { ru: 'В корзину', kz: 'Себетке' },
  add: { ru: 'Добавить', kz: 'Қосу' },
  openMenu: { ru: 'Всё меню', kz: 'Бүкіл мәзір' },
  cart: { ru: 'Корзина', kz: 'Себет' },
  emptyCart: { ru: 'Корзина пуста', kz: 'Себет бос' },
  emptyHint: { ru: 'Добавьте блюда из меню', kz: 'Мәзірден тағам қосыңыз' },
  total: { ru: 'Итого', kz: 'Барлығы' },
  clear: { ru: 'Очистить', kz: 'Тазалау' },
  table: { ru: 'Столик', kz: 'Үстел' },
  showCashier: { ru: 'Показать кассиру', kz: 'Кассирге көрсету' },
  sendWa: { ru: 'Отправить в WhatsApp', kz: 'WhatsApp-қа жіберу' },
  yourOrder: { ru: 'Ваш заказ', kz: 'Сіздің тапсырысыңыз' },
  showHint: {
    ru: 'Покажите этот экран кассиру или официанту',
    kz: 'Осы экранды кассирге немесе даяшыға көрсетіңіз',
  },
  back: { ru: 'Назад', kz: 'Артқа' },
  extras: { ru: 'Дополнительно', kz: 'Қосымша' },
  composition: { ru: 'Состав', kz: 'Құрамы' },
  portion: { ru: 'Порция', kz: 'Порция' },
  grid: { ru: 'Список', kz: 'Тізім' },
  carousel: { ru: 'Карусель', kz: 'Карусель' },
  close: { ru: 'Закрыть', kz: 'Жабу' },
  prev: { ru: 'Предыдущее', kz: 'Алдыңғы' },
  next: { ru: 'Следующее', kz: 'Келесі' },
  pcs: { ru: 'шт', kz: 'дана' },
  remove: { ru: 'Удалить', kz: 'Жою' },
  waNote: {
    ru: 'Заказ откроется в WhatsApp — нажмите «Отправить» там.',
    kz: 'Тапсырыс WhatsApp-та ашылады — сол жерде «Жіберу» басыңыз.',
  },
  hello: { ru: 'Здравствуйте! Заказ:', kz: 'Сәлеметсіз бе! Тапсырыс:' },
  with: { ru: 'с', kz: 'мен' },
} satisfies Record<string, Record<Lang, string>>

export type TKey = keyof typeof dict
export const translate = (lang: Lang, key: TKey) => dict[key][lang]
