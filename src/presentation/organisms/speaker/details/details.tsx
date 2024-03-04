import { Heading } from '@radix-ui/themes'
import { Speaker as SpeakerType } from '../../../../types/speaker'
import { Text } from '../../../atoms/text/text.tsx'
import styles from './speaker.module.scss'

type SpeakerProps = {
  speaker: SpeakerType
}

export const Speaker = ({ speaker }: SpeakerProps) => (
  <section className={styles.speakerContainer}>
    <img
      src={`../${speaker.image}`}
      width="200"
      className={styles.speakerImage}
    />

    <div>
      <Heading as="h2" size="7" className={styles.speakerName}>
        {speaker.name}
      </Heading>

      <Text weight="regular" size="2">
        {speaker.description}
      </Text>
    </div>
  </section>
)
