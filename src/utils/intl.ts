export const formatDate = (
  dateString: Date | string,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'long' },
) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('nl-NL', options).format(date)
}
