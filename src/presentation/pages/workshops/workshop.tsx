import { useLocation } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { WorkshopDetailCard } from '~/presentation/organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '~/presentation/organisms/workshop/details/details'
import { WorkshopPrerequisites } from '~/presentation/organisms/workshop/prerequisite/prerequisites'
import { Workshop } from '~/types/workshop'
import { getSpeakerById } from '~/utils/data'
import styles from './workshop.module.scss'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const WorkshopPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const workshop: Workshop = location?.state?.item
  const speaker = getSpeakerById(workshop?.speakerId)

  useEffect(() => {
    if (!workshop) navigate('/workshops')
  })

  const content = workshop ? (
    <div>
      <WorkshopDetailCard workshop={workshop} speaker={speaker} />
      {speaker && <Speaker speaker={speaker} />}
      {workshop.details && (
        <WorkshopDetails
          details={workshop.details}
          heading={'Workshop details'}
        />
      )}
      {workshop.preparationSteps && (
        <div className={styles.preparationWrapper}>
          <WorkshopPrerequisites
            steps={workshop.preparationSteps}
            image={workshop.images.thumbnail}
          />
        </div>
      )}
    </div>
  ) : (
    <h1>Sorry! No such workshop found.</h1>
  )

  return <PageLayout pageTitle="Workshop">{content}</PageLayout>
}
