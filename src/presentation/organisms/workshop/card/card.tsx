import { Card, Heading } from '@radix-ui/themes'
import { Link } from 'react-router-dom'
import { Text } from '~/presentation/atoms/text/text'
import { TimeBadge } from '~/presentation/atoms/time-badge/time-badge'
import { Workshop } from '~/types/workshop'
import styles from './card.module.scss'

type WorkshopCardProps = Workshop

export const WorkshopCard = (props: WorkshopCardProps) => {
  const { images, time, title, description, slug, url } = props
  const workshopLinkState = props
  console.log('WorkshopCard ~ workshopLinkState:', workshopLinkState)

  return (
    <Card className={styles.card}>
      <Link to={`/workshops/${slug}`} state={{ workshop: workshopLinkState }}>
        <img className={styles.cardImage} src={images.thumbnail} height="200" />
      </Link>

      <div className={styles.cardBody}>
        <div>
          <TimeBadge time={time} />

          <Heading as="h3" size="3" className={styles.cardHeading}>
            <Link
              to={`/workshops/${slug}`}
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
