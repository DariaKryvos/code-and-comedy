import { useLocation } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Details } from '~/presentation/organisms/speaker/details/details'
import { WorkshopDetailCard } from '~/presentation/organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '~/presentation/organisms/workshop/details/details'
import { WorkshopPrerequisites } from '~/presentation/organisms/workshop/prerequisite/prerequisites'
import { Workshop } from '~/types/workshop'
import { getPastEventImages, getSpeakerById } from '~/utils/data'
import styles from './talk.module.scss'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PastEvents from '~/presentation/organisms/past-events/past-events.tsx'

export const Talk = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const talk: Workshop = location?.state?.item
  const speaker = getSpeakerById(talk?.speakerId)

  useEffect(() => {
    if (!talk) navigate('/talks')
  })

  const content = talk ? (
    <div>
      <WorkshopDetailCard workshop={talk} speaker={speaker} />
      {speaker && <Details speaker={speaker} />}
      {talk.details && (
        <WorkshopDetails details={talk.details} heading={'Talk details'} />
      )}
      {talk.preparationSteps && (
        <div className={styles.preparationWrapper}>
          <WorkshopPrerequisites
            steps={talk.preparationSteps}
            image={talk.images.thumbnail}
          />
        </div>
      )}
      <PastEvents images={getPastEventImages()} />
    </div>
  ) : (
    <h1>Sorry! No such workshop found.</h1>
  )

  return <PageLayout pageTitle="Talk">{content}</PageLayout>
}
