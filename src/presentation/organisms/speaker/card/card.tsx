import { Card, Heading } from '@radix-ui/themes'
import { Link } from 'react-router-dom'
import { Speaker } from '../../../../types/speaker'
import { Text } from '../../../atoms/text/text.tsx'
import styles from './card.module.scss'

type SpeakerCardProps = {
  speaker: Speaker
}

export const SpeakerCard = ({ speaker }: SpeakerCardProps) => {
  const speakerLink = `/speakers/${speaker.name.toLowerCase().replace(/ /g, '-')}`

  return (
    <Card className={styles.card}>
      <Link to={speakerLink} state={{ speaker }}>
        <img className={styles.cardImage} src={speaker.image} height="200" />
      </Link>

      <div className={styles.cardBody}>
        <Heading as="h3" size="3" className={styles.cardHeading}>
          <Link
            to={speakerLink}
            state={{ speaker }}
            className={styles.cardLink}
          >
            {speaker.name}
          </Link>
        </Heading>

        <Text as="p" size="3">
          {speaker.description}
        </Text>
      </div>
    </Card>
  )
}
