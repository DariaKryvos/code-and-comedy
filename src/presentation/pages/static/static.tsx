import styles from './static.module.scss'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { getSpeakers } from '~/utils/data'

export const Static = () => {
  const speakers = getSpeakers()
  return (
    <PageLayout pageTitle="Introduction">
      <div className={styles.text}>
        <p>
          The conference for and by developers where code and humour come
          together.
        </p>
        <div>
          Code & Comedy is back for its 6th edition, and we’re bringing together
          a vibrant community of 250 developers ready to code, laugh, and
          inspire. You can expect inspiration, uplifting stories, and connect
          with your fellow devs.
        </div>
        <p>
          This year is all about “AI” – we’re diving into the exciting blend of
          AI technology and developing.
        </p>
        <div>
          Join us for an unforgettable evening where you’ll expand your
          horizons, network, and explore the endless possibilities of the tech
          industry. The evening will start with a keynote talk followed by some
          awesome breakout sessions around software development topics. At the
          end of the evening there will be a comedian who will finish the
          evening with a laugh.
        </div>
      </div>

      <div className={styles.speakerCard}>
        {speakers.map((speaker, index) => (
          <div key={index}>
            <Speaker speaker={speaker} />
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
