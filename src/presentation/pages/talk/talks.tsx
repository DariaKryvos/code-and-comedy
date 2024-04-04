import { Container } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getWorkshops } from '~/utils/data'
import styles from './talks.module.scss'

export const Talks = () => {
  const workshops = getWorkshops()
  const workshopsCount = `${workshops.length} ${workshops.length === 1 ? `talk` : 'talks'}`

  return (
    <PageLayout pageTitle="Talks" pageCountTitle={workshopsCount}>
      <Container size="4">
        <ul className={styles.grid}>
          {workshops.map((workshop, index) => (
            <li key={index} className={styles.gridItem}>
              <Card item={workshop} route="talks" />
            </li>
          ))}
        </ul>
      </Container>
    </PageLayout>
  )
}
