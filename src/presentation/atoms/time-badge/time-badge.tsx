import { Badge } from '@radix-ui/themes'
import { Time } from '../../../types/common'
import styles from './time-badge.module.scss'
import { formatDate } from '../../../utils/intl'

type TimeBadgeProps = {
  time: Time
}

export const TimeBadge = ({ time }: TimeBadgeProps) => {
  const { start, end } = time
  const startLabel = formatDate(start, {
    hour: 'numeric',
    minute: 'numeric',
  })
  const endLabel = formatDate(end, {
    hour: 'numeric',
    minute: 'numeric',
  })

  return (
    <Badge
      className={styles.time}
      color="gray"
      radius="small"
      size="2"
      variant="soft"
    >
      <time dateTime={start.toString()}>{startLabel}</time> -{' '}
      <time dateTime={end.toString()}>{endLabel}</time>
    </Badge>
  )
}
