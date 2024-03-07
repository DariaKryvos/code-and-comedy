import { ChevronRightIcon } from '@radix-ui/react-icons'
import {
  Avatar,
  Badge,
  Card as BaseCard,
  Button,
  Flex,
  Heading,
} from '@radix-ui/themes'
import { useNavigate } from 'react-router'
import { Text } from '~/presentation/atoms/text/text'
import { TimeBadge } from '~/presentation/atoms/time-badge/time-badge'
import { ProgramItem } from '~/types/program-item'
import { Workshop } from '~/types/workshop'
import { getSpeakerById } from '~/utils/data'
import styles from './card.module.scss'

type CardProps = {
  item: Workshop | ProgramItem
  route: 'workshops' | 'program'
  showTypeBadge?: boolean
}

export const Card = ({ item, route, showTypeBadge }: CardProps) => {
  const { title, location, time, slug, speakerId, images, url } = item
  const speaker = (speakerId && getSpeakerById(speakerId)) ?? undefined

  const navigate = useNavigate()
  const handleNavigation = () => {
    navigate(`/${route}/${slug}`, {
      state: { item },
    })
  }

  return (
    <BaseCard className={styles.card}>
      <TimeBadge time={time} />

      {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
      <img
        className={[styles.cardImage, slug ? styles.cardLink : undefined].join(
          ' ',
        )}
        src={images.thumbnail}
        height="200"
        onClick={slug ? handleNavigation : undefined}
      />

      <div className={styles.cardBody}>
        {showTypeBadge && 'type' in item && (
          <Badge radius="large" size="2" className={styles.cardBadge}>
            {item.type}
          </Badge>
        )}

        {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
        <Heading
          as="h3"
          className={[
            styles.cardHeading,
            slug ? styles.cardLink : undefined,
          ].join(' ')}
          size="5"
          onClick={slug ? handleNavigation : undefined}
        >
          {title}
        </Heading>

        {speaker && (
          <Flex gap="4" align="center">
            <Avatar
              src={speaker.image}
              fallback="fallback-avatar.jpg"
              alt={`${speaker.name} hosts '${title}'`}
            />
            {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
            <Heading
              as="h4"
              size="4"
              onClick={() =>
                navigate(
                  `/speakers/${speaker.name.toLowerCase().replace(/ /g, '-')}`,
                  { state: { speaker } },
                )
              }
              className={styles.cardLink}
            >
              {speaker.name}
            </Heading>
          </Flex>
        )}

        <Flex justify="between" align="center">
          <Text as="p" size="3" weight="light">
            {location}
          </Text>

          {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
          {(slug || url) && (
            <Button
              radius="full"
              size="3"
              variant="outline"
              onClick={url ? undefined : handleNavigation}
              className={styles.cardButton}
              asChild={!!url}
            >
              {url ? (
                <a href={url} target="_blank" className={styles.cardCta}>
                  Register
                  <ChevronRightIcon />
                </a>
              ) : (
                <>
                  Read more
                  <ChevronRightIcon />
                </>
              )}
            </Button>
          )}
        </Flex>
      </div>
    </BaseCard>
  )
}
