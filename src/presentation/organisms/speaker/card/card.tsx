import { Card, Heading } from '@radix-ui/themes'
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
      {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
      <img
        className={styles.cardImage}
        src={speaker.image}
        height="200"
        onClick={handleNavigation}
      />

      <div className={styles.cardBody}>
        <Heading as="h3" size="3" className={styles.cardHeading}>
          {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
          <span className={styles.cardLink} onClick={handleNavigation}>
            {speaker.name}
          </span>
        </Heading>

        <Text as="p" size="3">
          {speaker.description}
        </Text>
      </div>
    </Card>
  )
}
