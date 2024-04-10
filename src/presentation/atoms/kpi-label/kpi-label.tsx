import { Text } from '~/presentation/atoms/text/text.tsx'
import styles from './kpi-label.module.scss'
import clsx from 'clsx'

type KpiLabelProps = {
  label: string
  value: string
  className?: string
}

export const KpiLabel = ({ label, value, className }: KpiLabelProps) => {
  const classes = clsx(styles.kpi, className && className)

  return (
    <div className={classes}>
      <Text size="1" weight="light" className={styles.kpiLabel}>
        {label}
      </Text>

      <Text size="6" weight="medium" className={styles.kpiValue}>
        {value}
      </Text>
    </div>
  )
}
