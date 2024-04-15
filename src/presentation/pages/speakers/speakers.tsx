import { Container } from '@radix-ui/themes'
import { PageLayout } from '~/presentation/layouts/page'
import { SpeakerCard } from '~/presentation/organisms/speaker/card/card'
import { getSpeakers } from '~/utils/data'
import styles from '../speakers/speakers.module.scss'
import PlaceHolderCard from '~/presentation/atoms/placeholder-card/placeholder-card.tsx'

export const SpeakersPage = () => {
  const speakers = getSpeakers()

  return (
    <PageLayout pageTitle="Speakers">
      <Container size="4">
        <ol className={styles.grid}>
          {speakers.map((speaker, index) => (
            <li key={index} className={styles.gridItem}>
              <SpeakerCard speaker={speaker} />
            </li>
          ))}
          <PlaceHolderCard text={'Stay tuned for more speakers...'} />
        </ol>
      </Container>
    </PageLayout>
  )
}
