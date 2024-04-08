import { Flex, Heading } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text.tsx'
import { Speaker as SpeakerType } from '~/types/speaker'
import styles from './details.module.scss'
import { SocialLink } from '~/presentation/atoms/social-link/social-link.tsx'

type SpeakerProps = {
  speaker: SpeakerType
  showSocials?: boolean
}

export const Details = ({ speaker, showSocials = false }: SpeakerProps) => (
  <section className={styles.speakerContainer}>
    <img
      src={speaker.image}
      width="200"
      className={styles.speakerImage}
      alt={speaker.name}
    />

    <div className={styles.speakerText}>
      <Heading as="h2" size="7" className={styles.speakerName}>
        {speaker.subtext}
        <span>{speaker.name}</span>
      </Heading>

      <Text weight="regular" size="2" className={styles.speakerDescription}>
        {speaker.description}
      </Text>
      <Text weight="regular" size="2" className={styles.speakerNotes}>
        {speaker.notes}
      </Text>

      {showSocials && (
        <section className={styles.speakerSocials}>
          <Flex direction={{ initial: 'column', md: 'row' }} gap="4">
            {speaker.socials.map((social, index) => (
              <SocialLink social={social} key={index} />
            ))}
          </Flex>
        </section>
      )}
    </div>
  </section>
)
