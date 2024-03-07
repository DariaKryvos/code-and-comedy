import { PageLayout } from '~/presentation/layouts/page.tsx'
import styles from './venue.module.scss'
import LocationMap from '~/presentation/molecules/location-map/location-map.tsx'

function Venue() {
  return (
    <PageLayout pageTitle="Venue">
      <div className={styles.venue}>
        <h1>Code & Comedy</h1>
        <p>Ringwade 1, 3439 LM Nieuwegein</p>
        <p>Date: June 15, 2024</p>
        <p>Time: 17:00</p>

        <div className={styles.locationContainer}>
          <LocationMap />
        </div>
      </div>
    </PageLayout>
  )
}

export default Venue
