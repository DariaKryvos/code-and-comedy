import { Button, Card, Heading } from '@radix-ui/themes'
import { useNavigate } from 'react-router-dom'
import { Text } from '~/presentation/atoms/text/text'
import { Speaker } from '~/types/speaker'
import styles from './card.module.scss'

type SpeakerCardProps = {
  speaker: Speaker
}

export const SpeakerCard = ({ speaker }: SpeakerCardProps) => {
  const speakerLink = `/speakers/${speaker.name.toLowerCase().replace(/ /g, '-')}`

  const navigate = useNavigate()
  const handleNavigation = () => {
    navigate(speakerLink, {
      state: { speaker },
    })
  }

  return (
    <Card className={styles.card}>
      <img
        className={styles.cardImage}
        src={speaker.image}
        height="200"
        alt={speaker.name}
      />

      <div className={styles.cardBody}>
        <Heading as="h2" size="4" className={styles.cardHeading}>
          <span className={styles.cardLink}>{speaker.name}</span>
        </Heading>

        <Text as="p" size="3" charactersToClamp={300}>
          {speaker.description}
        </Text>

        <Button
          radius="full"
          size="3"
          variant="outline"
          className={styles.cardButton}
          onClick={handleNavigation}
        >
          Read more...
        </Button>
      </div>
    </Card>
  )
}
