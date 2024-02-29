import { Time } from '../types/common'

export const calculateWorkshopDuration = ({ start, end }: Time) => {
  const startDate = new Date(start)
  const endDate = new Date(end)

  const timeDifference = Math.floor(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60),
  )
  return timeDifference
}

export const getWorkshopDurationLabel = ({ start, end }: Time) => {
  const timeDifference = calculateWorkshopDuration({ start, end })
  if (timeDifference === 0) return '0 minutes'

  const hours = Math.floor(timeDifference / 60)
  const remainingMinutes = timeDifference % 60

  let label = ''
  if (hours > 0) label += `${hours} hour${hours > 1 ? 's' : ''}`

  if (remainingMinutes) {
    if (label !== '') label += ' '

    label += `${remainingMinutes} minute${remainingMinutes > 1 ? 's' : ''}`
  }

  return label
}
