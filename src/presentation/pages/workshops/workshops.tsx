import { Container } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { Card } from '~/presentation/organisms/card/card'
import { getWorkshops } from '~/utils/data'
import styles from './workshops.module.scss'

export const Workshops = () => {
  const workshops = getWorkshops()
  const workshopsCount = `${workshops.length} ${workshops.length === 1 ? `workshop` : 'workshops'}`

  return (
    <PageLayout pageTitle="Workshops" pageCountTitle={workshopsCount}>
      <Container size="4">
        <ul className={styles.grid}>
          {workshops.map((workshop, index) => (
            <li key={index} className={styles.gridItem}>
              <Card item={workshop} route="workshops" />
            </li>
          ))}
        </ul>
      </Container>
    </PageLayout>
  )
}
