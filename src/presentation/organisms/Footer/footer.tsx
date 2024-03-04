import { Separator } from '@radix-ui/themes'
import { Text } from '../../atoms/text/text.tsx'
import styles from './footer.module.scss'

export default function FooterOrganism() {
  return (
    <footer className={styles.footer}>
      <Separator size="4" className={styles.footerSeparator} />

      <Text size="6" weight="bold">
        Code&Comedy Event
      </Text>

      <Text size="3" color="#646464">
        Your source for coding and comedy events since 2022
      </Text>
    </footer>
  )
}
