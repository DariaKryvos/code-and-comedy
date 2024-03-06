import { Card, Heading } from '@radix-ui/themes'
import { useNavigate } from 'react-router-dom'
import { Text } from '~/presentation/atoms/text/text'
import { TimeBadge } from '~/presentation/atoms/time-badge/time-badge'
import { Workshop } from '~/types/workshop'
import styles from './card.module.scss'

type WorkshopCardProps = Workshop

export const WorkshopCard = (props: WorkshopCardProps) => {
  const { images, time, title, description, slug, url } = props
  const workshopLinkState = props

  const navigate = useNavigate()
  const handleNavigation = () => {
    navigate(`/workshops/${slug}`, {
      state: { workshop: workshopLinkState },
    })
  }

  return (
    <Card className={styles.card}>
      {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
      <img
        className={styles.cardImage}
        src={images.thumbnail}
        height="200"
        onClick={handleNavigation}
      />

      <div className={styles.cardBody}>
        <div>
          <TimeBadge time={time} />

          <Heading as="h3" size="3" className={styles.cardHeading}>
            {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
            <span className={styles.cardLink} onClick={handleNavigation}>
              {title}
            </span>
          </Heading>

          <Text
            as="p"
            size="3"
            weight="regular"
            linesToClamp={5}
            className={styles.cardDescription}
          >
            {description}
          </Text>
        </div>

        <a href={url} target="_blank" className={styles.cardCta}>
          Register
        </a>
      </div>
    </Card>
  )
}
