import { Container } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { SpeakerCard } from '~/presentation/organisms/speaker/card/card'
import { getSpeakers } from '~/utils/data'
import styles from '../speakers/speakers.module.scss'

export const SpeakersPage = () => {
  const speakers = getSpeakers()

  return (
    <PageLayout pageTitle="Speakers">
      <section>
        <Container size="4">
          <ol className={styles.grid}>
            {speakers.map((speaker, index) => (
              <li key={index} className={styles.gridItem}>
                <SpeakerCard speaker={speaker} />
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </PageLayout>
  )
}
