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
      {/*<PageLayout pageTitle="Venue" pageBannerImage={"/venue_original.png"}>*/}
      {/*<PageLayout pageTitle="Venue">*/}
      <Flex className={styles.venue}>
        <div className={styles.locationInfo}>
          <h2 className={styles.company}>Ordina</h2>

          <span className={styles.address}>Ringwade 1, 3439 LM Nieuwegein</span>
          {/*<p className={styles.address}>Ringwade 1, 3439 LM Nieuwegein</p>*/}

          <div className={styles.eventTime}>
            <p>June 15, 2024</p>
            <p>17:00 - 22:00</p>
          </div>

          <Divider />

          <div className={styles.instructions}>
            <h3>How to get there?</h3>
            <div>
              <div>
                <p className={styles.directionType}>By car?</p>
                <p>
                  At Utrecht Centraal, take BUS 65/74/77 or Tram 60, both stop
                  at Westraven, from there it’s a 5-10 min walk to the Ordina
                  office.
                </p>
              </div>
              <div>
                <p className={styles.directionType}>By public transport?</p>
                <p>
                  You have free parking outside the Ordina office (Ringwade 1,
                  Nieuwegein).
                </p>
              </div>
            </div>
          </div>

          {/*<p>*/}
          {/*  Developers, programmers, and tech aficionados come together to share*/}
          {/*  insights, hacks, and humorous anecdotes about the quirks of*/}
          {/*  programming languages and the tech industry. This event not only*/}
          {/*  fosters community and networking among tech professionals but also*/}
          {/*  highlights the lighter side of the often-intense tech world,*/}
          {/*  promoting well-being and creativity through a blend of coding*/}
          {/*  challenges and comedic relief.*/}
          {/*</p>*/}
        </div>
        <div className={styles.locationContainer}>
          <LocationMap />
        </div>
      </Flex>
    </PageLayout>
  )
}

export default Venue
