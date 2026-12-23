type Theme = 'light' | 'dark'

function apply(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  document.getElementById('theme-toggle')?.setAttribute('aria-pressed', String(theme === 'dark'))
}

export function initTheme(): void {
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  apply(system.matches ? 'dark' : 'light')

  system.addEventListener('change', (event) => {
    apply(event.matches ? 'dark' : 'light')
  })

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')
  })
}
