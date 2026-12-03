import { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import { AlertTriangle, ArrowLeft, Download, Printer } from 'lucide-react'
import { asset, storage } from '../lib/utils'
import { Button } from './ui/button'

/**
 * Страница владельца: #/qr
 * Генерирует QR-коды на опубликованный сайт с номером столика (?table=N).
 */

const defaultUrl = () => {
  const { origin, pathname, hostname } = window.location
  const local = /^(localhost|127\.|192\.168\.|\[::1\])/.test(hostname)
  return local ? '' : origin + pathname
}

/** «1-5, 8, 10» → ['1','2','3','4','5','8','10'] */
function parseTables(s: string): string[] {
  const out: string[] = []
  for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
    const m = part.match(/^(\d+)-(\d+)$/)
    if (m) {
      const a = +m[1], b = +m[2]
      for (let i = Math.min(a, b); i <= Math.max(a, b) && out.length < 100; i++) out.push(String(i))
    } else if (/^[\w-]{1,10}$/.test(part)) out.push(part)
  }
  return Array.from(new Set(out)).slice(0, 100)
}

const buildUrl = (base: string, table?: string) => {
  try {
    const u = new URL(base)
    u.hash = ''
    if (table) u.searchParams.set('table', table)
    else u.searchParams.delete('table')
    return u.toString()
  } catch {
    return ''
  }
}

interface Code { table?: string; url: string; png: string; svg: string }

const download = (href: string, name: string) => {
  const a = document.createElement('a')
  a.href = href
  a.download = name
  a.click()
}

export default function QRGenerator() {
  const [base, setBase] = useState(() => storage.get('hasan-qr-base', defaultUrl()))
  const [tables, setTables] = useState(() => storage.get('hasan-qr-tables', '1-6'))
  const [codes, setCodes] = useState<Code[]>([])

  useEffect(() => storage.set('hasan-qr-base', base), [base])
  useEffect(() => storage.set('hasan-qr-tables', tables), [tables])

  const warning = useMemo(() => {
    if (!base) return 'Укажите публичный адрес сайта (например, https://hasan-menu.netlify.app/).'
    if (!/^https?:\/\//.test(base)) return 'Адрес должен начинаться с https://'
    if (/localhost|127\.0\.0\.1|192\.168\.|\[::1\]/.test(base)) return 'Это локальный адрес — с телефона гостя он не откроется. Укажите опубликованный сайт.'
    if (/drive\.google|docs\.google/.test(base)) return 'Это ссылка Google Drive, а не сайт меню. Укажите адрес опубликованного сайта.'
    if (!buildUrl(base)) return 'Некорректный адрес.'
    return ''
  }, [base])

  const list = useMemo(() => parseTables(tables), [tables])

  useEffect(() => {
    if (warning) return setCodes([])
    let alive = true
    const items = list.length ? list.map((t) => t as string | undefined) : [undefined]
    Promise.all(
      items.map(async (table) => {
        const url = buildUrl(base, table)
        const opts = { margin: 2, errorCorrectionLevel: 'M' as const, color: { dark: '#17110E', light: '#FFFFFF' } }
        const [png, svg] = await Promise.all([QRCode.toDataURL(url, { ...opts, width: 1024 }), QRCode.toString(url, { ...opts, type: 'svg' })])
        return { table, url, png, svg }
      }),
    ).then((c) => alive && setCodes(c))
    return () => { alive = false }
  }, [base, list, warning])

  return (
    <div className="min-h-dvh bg-cream">
      <header className="no-print bg-night text-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <a href="#" className="grid size-11 place-items-center rounded-full bg-white/10" aria-label="Назад к меню">
            <ArrowLeft className="size-5" />
          </a>
          <img src={asset('img/logo.webp')} alt="Hasan Family Cafe" className="h-10 w-auto" />
          <span className="ml-auto text-right text-xs font-bold text-gold sm:text-sm">QR-коды</span>
        </div>
      </header>

      <div className="no-print mx-auto max-w-5xl px-4 py-6">
        <div className="grid gap-4 rounded-[24px] bg-white p-5 shadow-soft md:grid-cols-[2fr_1fr_auto] md:items-end">
          <label className="block">
            <span className="text-sm font-bold">Публичный адрес сайта</span>
            <input
              value={base}
              onChange={(e) => setBase(e.target.value.trim())}
              placeholder="https://hasan-menu.netlify.app/"
              inputMode="url"
              className="mt-1.5 h-12 w-full rounded-xl bg-cream px-4 font-semibold outline-none focus-visible:outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-brand"
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold">Столики</span>
            <input
              value={tables}
              onChange={(e) => setTables(e.target.value)}
              placeholder="1-10, 12"
              className="mt-1.5 h-12 w-full rounded-xl bg-cream px-4 font-semibold outline-none focus-visible:outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-brand"
            />
          </label>
          <Button variant="dark" size="lg" onClick={() => window.print()} disabled={!codes.length}>
            <Printer className="size-5" /> Печать
          </Button>
          <p className="text-xs text-muted md:col-span-3">
            Диапазон «1-10», список «1, 2, 5» или пусто — один общий QR без столика. Номер столика появится в корзине гостя.
          </p>
        </div>
        {warning && (
          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-gold/30 p-4 text-sm font-semibold">
            <AlertTriangle className="size-5 shrink-0 text-brand" /> {warning}
          </p>
        )}
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 pb-16 sm:grid-cols-3 print:grid-cols-3 print:gap-6 print:px-0">
        {codes.map((c) => (
          <figure key={c.table ?? 'all'} className="flex break-inside-avoid flex-col items-center rounded-[24px] bg-white p-4 text-center shadow-soft print:rounded-none print:border print:border-black/20 print:shadow-none">
            <p className="text-xs font-black tracking-[0.18em] text-brand uppercase">Hasan Family Cafe</p>
            <img src={c.png} alt={`QR ${c.table ? 'столик ' + c.table : 'меню'}`} className="my-2 aspect-square w-full max-w-[220px]" />
            <figcaption>
              <p className="text-lg leading-tight font-black">{c.table ? `Столик ${c.table}` : 'Меню'}</p>
              <p className="text-xs font-semibold text-muted">Сканируйте — меню · Мәзір</p>
            </figcaption>
            <div className="no-print mt-3 flex flex-wrap justify-center gap-1.5">
              <Button size="sm" variant="outline" onClick={() => download(c.png, `qr-table-${c.table ?? 'menu'}.png`)}>
                <Download className="size-4" /> PNG
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => download(URL.createObjectURL(new Blob([c.svg], { type: 'image/svg+xml' })), `qr-table-${c.table ?? 'menu'}.svg`)}
              >
                <Download className="size-4" /> SVG
              </Button>
            </div>
            <p className="no-print mt-2 w-full truncate text-[10px] text-muted" title={c.url}>{c.url}</p>
          </figure>
        ))}
      </div>
    </div>
  )
}
