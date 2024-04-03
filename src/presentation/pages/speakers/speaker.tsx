import { Flex, Heading } from '@radix-ui/themes'
import { useLocation } from 'react-router-dom'
import { SocialLink } from '~/presentation/atoms/social-link/social-link'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { type Speaker as SpeakerType } from '~/types/speaker'
import styles from './speaker.module.scss'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const SpeakerPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const speaker: SpeakerType = location?.state?.speaker

  useEffect(() => {
    if (!speaker) navigate('/speakers')
  })

  const content = speaker ? (
    <div>
      <Speaker speaker={speaker} />
      {speaker.socials.length > 0 && (
        <section className={styles.speakerSocials}>
          <Heading
            as="h3"
            weight="light"
            className={styles.speakerSocialsHeading}
          >
            Connect with me
          </Heading>

          <Flex direction={{ initial: 'column', md: 'row' }} gap="4">
            {speaker.socials.map((social, index) => (
              <SocialLink social={social} key={index} />
            ))}
          </Flex>
        </section>
      )}
    </div>
  ) : (
    <h1>Sorry! No such speaker found.</h1>
  )

  return <PageLayout pageTitle={''}>{content}</PageLayout>
}
