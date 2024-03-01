import { Text } from '~/presentation/atoms/text/text.tsx'
import styles from './kpi-label.module.scss'

type KpiLabelProps = {
  label: string
  value: string
}

export const KpiLabel = ({ label, value }: KpiLabelProps) => (
  <div className={styles.kpi}>
    <Text size="1" weight="light" className={styles.kpiLabel}>
      {label}
    </Text>

    <Text size="6" weight="medium" className={styles.kpiValue}>
      {value}
    </Text>
  </div>
)
