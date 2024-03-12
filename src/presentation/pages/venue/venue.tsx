import { PageLayout } from '~/presentation/layouts/page.tsx'
import styles from './venue.module.scss'
import LocationMap from '~/presentation/molecules/location-map/location-map.tsx'
import { Flex } from '@radix-ui/themes'
import { Divider } from '~/presentation/atoms/divider/divider.tsx'

function Venue() {
  return (
    // Todo: pick the used banner image based on screen size to have smaller image for mobile
    <PageLayout
      pageTitle="Venue"
      pageBannerImage={'/venue/HighRes_Ordina_2.jpeg'}
    >
      <Flex className={styles.venue}>
        <div className={styles.locationInfo}>
          <h2 className={styles.company}>Ordina</h2>

          <span className={styles.address}>Ringwade 1, 3439 LM Nieuwegein</span>

          <div className={styles.eventTime}>
            <p>June 15, 2024</p>
            <p>17:00 - 22:00</p>
          </div>

          <Divider />

          <div className={styles.instructions}>
            <h3 className={styles.instructionsHeader}>How to get there?</h3>
            <div>
              <div>
                <p className={styles.directionType}>Car:</p>
                <p>
                  The Ordina office is centrally located in the Netherlands near
                  A12 highway. From the highway, you can reach our location
                  within 5 minutes. Free parking will be available during the
                  event. Please note that there are no charging points available
                  for electric cars in the parking lot. Plan your route using
                  Google Maps.
                </p>
              </div>
              <div>
                <p className={styles.directionType}>Public transport:</p>
                <p>
                  At Utrecht Centraal, take BUS 65/74/77 or Tram 60, both stop
                  at Westraven, from there it’s a 5-10 min walk to the Ordina
                  office.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.locationContainer}>
          <LocationMap />
        </div>
      </Flex>
    </PageLayout>
  )
}

export default Venue
