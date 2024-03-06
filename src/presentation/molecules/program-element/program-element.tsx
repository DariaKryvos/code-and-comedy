import { Avatar, Badge, Button, Flex } from '@radix-ui/themes'
import { useNavigate } from 'react-router-dom'
import { Divider } from '~/presentation/atoms/divider/divider'
import { ProgramImage } from '~/presentation/atoms/program-image/program-image'
import { Text } from '~/presentation/atoms/text/text'
import { TimeBadge } from '~/presentation/atoms/time-badge/time-badge'
import { ProgramItem } from '~/types/program-item'
import { getSpeakerById } from '~/utils/data'
import styles from './program-element.module.scss'

type ProgramElementProps = {
  programItem: ProgramItem
}

export const ProgramElement = ({ programItem }: ProgramElementProps) => {
  const { title, type, location, time, image, slug, speakerId } = programItem
  const speaker = (speakerId && getSpeakerById(speakerId)) ?? undefined

  const navigate = useNavigate()
  const handleNavigation = () => {
    navigate(`/program/${slug}`, {
      state: { program: programItem },
    })
  }

  return (
    <div className={styles.programElement}>
      <TimeBadge time={time} />

      <div className={styles.programElementInformation}>
        <div>
          <Badge size="1" variant="soft" color="orange" radius="medium">
            {type}
          </Badge>
        </div>

        <Text size="5" as="p" weight="bold">
          {title}
        </Text>

        <Text size="2" as="p" weight="light" color="#535353">
          {location}
        </Text>

        {speaker && (
          <>
            <Divider />

            <Flex
              align="center"
              justify="between"
              className={styles.speakerInformation}
            >
              <Flex align="center" gap="4">
                <Avatar
                  size="4"
                  variant="soft"
                  radius="small"
                  src={speaker.image}
                  fallback="/fallback-avatar.jpg"
                />

                <Text size="3" as="p" weight="light" color="#535353">
                  {speaker.name}
                </Text>
              </Flex>

              {/* TODO:LR - convert this to a proper <Link> instead of a button with an onClick handler */}
              <Button
                size="3"
                variant="solid"
                color="orange"
                asChild
                onClick={handleNavigation}
              >
                <span>Read more</span>
              </Button>
            </Flex>
          </>
        )}
      </div>

      <div className={styles.programElementImage}>
        <ProgramImage imageUrl={image.thumbnail} altText={title} />
      </div>
    </div>
  )
}
