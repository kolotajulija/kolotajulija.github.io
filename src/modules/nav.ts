import { updateSection } from './url'

/** Мобильное меню, подсветка активного раздела, тень у шапки при прокрутке. */
export function initNav(): void {
  const header = document.getElementById('site-header')!
  const nav = document.getElementById('site-nav')!
  const toggle = document.getElementById('nav-toggle')!
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))

  const closeMenu = () => {
    nav.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
  }

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
  })
  links.forEach((link) => link.addEventListener('click', closeMenu))
  window.addEventListener('resize', closeMenu)

  // кнопки фильтра липнут под шапкой, поэтому её высота нужна стилям
  const setHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', `${Math.round(header.offsetHeight)}px`)
  }
  setHeaderHeight()
  new ResizeObserver(setHeaderHeight).observe(header)
  window.addEventListener('resize', setHeaderHeight)

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  // на телефоне шапка тесная: кнопка темы уезжает внутрь бургер-меню
  const theme = document.getElementById('theme-toggle')!
  const actions = document.querySelector('.header-actions')!
  const narrow = window.matchMedia('(max-width: 860px)')
  const placeTheme = () => {
    if (narrow.matches) nav.append(theme)
    else actions.prepend(theme)
  }
  placeTheme()
  narrow.addEventListener('change', placeTheme)

  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((el): el is HTMLElement => Boolean(el))

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        links.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`))
        // адрес показывает раздел, на котором человек сейчас находится
        if (!document.getElementById('lightbox')?.classList.contains('is-open')) {
          updateSection(entry.target.id)
        }
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  sections.forEach((section) => observer.observe(section))
}
