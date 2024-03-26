import styles from './about.module.scss'
import { PageLayout } from '~/presentation/layouts/page'
import PastEvents from '~/presentation/organisms/past-events/past-events.tsx'
import { getPastEventImages } from '~/utils/data.ts'

export const About = () => {
  return (
    <PageLayout pageTitle="About">
      <div className={styles.text}>
        <p>
          The conference for and by developers where code and humour come
          together.
        </p>
        Code & Comedy is back for its 6th edition, and we’re bringing together a
        vibrant community of 250 developers ready to code, laugh, and inspire.
        You can expect inspiration, uplifting stories, and connect with your
        fellow devs.
        <p>
          This year is all about “AI” – we’re diving into the exciting blend of
          AI technology and developing.
        </p>
        <div>
          Join us for an unforgettable evening where you’ll expand your
          horizons, network, and explore the endless possibilities of the tech
          industry.
        </div>
        <div>
          The evening will start with a keynote talk followed by some awesome
          breakout sessions around software development topics.
        </div>
        <div>
          At the end of the evening there will be a comedian who will finish the
          evening with a laugh.
        </div>
      </div>

      <PastEvents images={getPastEventImages()} />
    </PageLayout>
  )
}
