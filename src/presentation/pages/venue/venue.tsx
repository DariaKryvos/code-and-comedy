import { PageLayout } from '~/presentation/layouts/page.tsx'
import styles from './venue.module.scss'
import LocationMap from '~/presentation/molecules/location-map/location-map.tsx'
import { Flex } from '@radix-ui/themes'

function Venue() {
  return (
    <PageLayout pageTitle="Venue">
      <Flex className={styles.venue}>
        <div className={styles.locationInfo}>
          <h2 className={styles.company}>Ordina</h2>
          <p className={styles.address}>Ringwade 1, 3439 LM Nieuwegein</p>
          <p className={styles.date}>June 15, 2024</p>
          <p className={styles.time}>17:00</p>
        </div>
        <div className={styles.locationContainer}>
          <LocationMap />
        </div>
      </Flex>
    </PageLayout>
  )
}

export default Venue
