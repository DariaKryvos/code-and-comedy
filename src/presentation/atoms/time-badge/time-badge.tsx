import { Badge } from '@radix-ui/themes'
import { Time } from '../../../types/common'
import styles from './time-badge.module.scss'

type TimeBadgeProps = {
  time: Time
}

export const TimeBadge = ({ time }: TimeBadgeProps) => {
  const { start, end } = time
  return (
    <Badge
      className={styles.time}
      color="gray"
      radius="small"
      size="2"
      variant="soft"
    >
      <time dateTime={start}>{start}</time> - <time dateTime={end}>{end}</time>
    </Badge>
  )
}
