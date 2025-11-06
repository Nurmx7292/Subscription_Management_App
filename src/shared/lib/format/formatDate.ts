export function formatDate(iso: string, locale: string = 'en-US') {
  const date = new Date(iso)
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date)
}


