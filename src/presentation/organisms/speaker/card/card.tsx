import { Card, Heading } from '@radix-ui/themes'
import styles from './card.module.scss'
import { Speaker } from '../../../../types/speaker'
import { Text } from '../../../atoms/text/text.tsx'

type SpeakerCardProps = {
  speaker: Speaker
}

export const SpeakerCard = ({ speaker }: SpeakerCardProps) => {
  return (
    <Card className={styles.card}>
      <img
        className={styles.cardImage}
        src={`./${speaker.image}`}
        height="200"
      />

      <div className={styles.cardBody}>
        <Heading as="h3" size="3" className={styles.cardHeading}>
          {speaker.name}
        </Heading>

        <Text as="p" size="3">
          {speaker.description}
        </Text>
      </div>
    </Card>
  )
}
