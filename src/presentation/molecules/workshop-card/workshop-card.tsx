import { Card, Heading } from '@radix-ui/themes'
import { Link } from 'react-router-dom'
import { Workshop } from '../../../types/workshop'
import { TimeBadge } from '../../atoms/time-badge/time-badge'
import styles from './workshop-card.module.scss'
import { Text } from '../../atoms/text/text'

type WorkshopCardProps = Workshop

export const WorkshopCard = (props: WorkshopCardProps) => {
  const { images, time, title, description, slug, url } = props
  const workshopLinkState = props

  return (
    <Card className={styles.card}>
      <Link to={`/workshop/${slug}`} state={{ workshop: workshopLinkState }}>
        <img
          className={styles.cardImage}
          src={`./${images.thumbnail}`}
          height="200"
        />
      </Link>

      <div className={styles.cardBody}>
        <div>
          <TimeBadge time={time} />

          <Heading as="h3" size="3" className={styles.cardHeading}>
            <Link
              to={`/workshop/${slug}`}
              state={{
                workshop: workshopLinkState,
              }}
              className={styles.cardLink}
            >
              {title}
            </Link>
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
