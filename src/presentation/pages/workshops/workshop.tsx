import { useLocation } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { WorkshopDetailCard } from '~/presentation/organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '~/presentation/organisms/workshop/details/details'
import { WorkshopPrerequisites } from '~/presentation/organisms/workshop/prerequisite/prerequisites'
import { Workshop } from '~/types/workshop'
import { getSpeakerById } from '~/utils/data'
import styles from './workshop.module.scss'

export const WorkshopPage = () => {
  const location = useLocation()
  const workshop: Workshop = location.state.item
  const speaker = getSpeakerById(workshop.speakerId)

  return (
    <PageLayout pageTitle="Workshop">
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
    </PageLayout>
  )
}
