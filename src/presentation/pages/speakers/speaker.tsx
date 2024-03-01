import { Flex, Heading } from '@radix-ui/themes'
import { useLocation } from 'react-router-dom'
import { SocialLink } from '~/presentation/atoms/social-link/social-link'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { type Speaker as SpeakerType } from '~/types/speaker'
import styles from './speaker.module.scss'

export const SpeakerPage = () => {
  const location = useLocation()
  const speaker: SpeakerType = location.state.speaker

  return (
    <PageLayout pageTitle={speaker.name}>
      <Speaker speaker={speaker} />

      {speaker.socials && (
        <section className={styles.speakerSocials}>
          <Heading
            as="h3"
            weight="light"
            className={styles.speakerSocialsHeading}
          >
            Connect with me
          </Heading>

          <Flex direction={{ initial: 'column', md: 'row' }} gap="4">
            {speaker.socials.length > 0 &&
              speaker.socials.map((social, index) => (
                <SocialLink social={social} key={index} />
              ))}
          </Flex>
        </section>
      )}
    </PageLayout>
  )
}
