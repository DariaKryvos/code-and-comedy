import { Heading } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text.tsx'
import styles from './page-header.module.scss'

type PageHeaderProps = {
  title: string
  countTitle?: string
}

export const PageHeader = ({ title, countTitle }: PageHeaderProps) => (
  <section className={styles.pageHeader}>
    <Heading as="h1" size="7" weight="light">
      {title}
    </Heading>

    {countTitle && <Text size="3">{countTitle}</Text>}
  </section>
)
