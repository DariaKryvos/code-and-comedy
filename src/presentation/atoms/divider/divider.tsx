import styles from './divider.module.scss'
import { Separator } from '@radix-ui/themes'

export const Divider = () => (
  <div className={styles.divider}>
    <Separator size="4" />
  </div>
)
