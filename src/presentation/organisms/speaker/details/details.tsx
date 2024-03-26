import { Heading } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text.tsx'
import { Speaker as SpeakerType } from '~/types/speaker'
import styles from './details.module.scss'
import PurifiedText from '~/presentation/molecules/purified-text/purified-text.tsx'

type SpeakerProps = {
  speaker: SpeakerType
}

export const Speaker = ({ speaker }: SpeakerProps) => (
  <section className={styles.speakerContainer}>
    <img
      src={speaker.image}
      width="200"
      className={styles.speakerImage}
      alt={speaker.name}
    />

    <div className={styles.speakerText}>
      <Heading as="h2" size="7" className={styles.speakerName}>
        {speaker.subtext}
        <span>{speaker.name}</span>
      </Heading>

      <Text weight="regular" size="2" className={styles.speakerDescription}>
        <PurifiedText text={speaker.description} />
      </Text>
      <Text weight="regular" size="2" className={styles.speakerNotes}>
        {speaker.notes}
      </Text>
    </div>
  </section>
)
