import { Container } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getTalks } from '~/utils/data'
import styles from './talks.module.scss'

export const Talks = () => {
  const talks = getTalks()
  const talksCount = `${talks.length} ${talks.length === 1 ? `talk` : 'talks'}`

  return (
    <PageLayout pageTitle="Talks" pageCountTitle={talksCount}>
      <Container size="4">
        <ul className={styles.grid}>
          {talks.map((talk, index) => (
            <li key={index} className={styles.gridItem}>
              <Card item={talk} route="talks" />
            </li>
          ))}
        </ul>
      </Container>
    </PageLayout>
  )
}
