import { Heading, Text } from '@radix-ui/themes'
import { getWorkshops } from '../../../utils/data'
import { WorkshopCard } from '../../molecules/workshop-card/workshop-card'
import FooterOrganism from '../../organisms/Footer/FooterOrganism'
import HeaderOrganism from '../../organisms/Header/HeaderOrganism'
import styles from './workshops.module.scss'

export const Workshops = () => {
  const workshops = getWorkshops()
  const workshopsLabel = `${workshops.length} ${workshops.length === 1 ? `workshop` : 'workshops'}`

  return (
    <>
      <HeaderOrganism />

      <main className={styles.page}>
        <section>
          <div className={styles.pageTitle}>
            <Heading as="h1" size="7" weight="light">
              Workshops
            </Heading>

            <Text size="3">{workshopsLabel}</Text>
          </div>

          <ul className={styles.grid}>
            {workshops.map((workshop, index) => (
              <li key={index} className={styles.gridItem}>
                <WorkshopCard {...workshop} />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <FooterOrganism />
    </>
  )
}
