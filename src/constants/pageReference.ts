export const formatPageReference = (page: string): string => {
  const value = page.trim()
  if (!value) return ''

  const pageNumber = value.match(
    /^(?:PHB\s*)?(?:p(?:age)?\.?)?\s*(\d+)$/i,
  )
  return pageNumber ? `PHB p. ${pageNumber[1]}` : ''
}
