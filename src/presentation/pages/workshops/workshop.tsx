import { useLocation } from 'react-router-dom'
import { Workshop } from '../../../types/workshop'
import { getSpeakerById } from '../../../utils/data'
import { PageLayout } from '../../layouts/page'
import { Speaker } from '../../organisms/speaker/details/details'
import { WorkshopDetailCard } from '../../organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '../../organisms/workshop/details/details'
import { WorkshopPrerequisites } from '../../organisms/workshop/prerequisite/prerequisites'

export const WorkshopPage = () => {
  const location = useLocation()
  const workshop: Workshop = location.state.workshop
  const speaker = getSpeakerById(workshop.speakerId)

  return (
    <PageLayout pageTitle="">
      <WorkshopDetailCard workshop={workshop} speaker={speaker} />

      {speaker && <Speaker speaker={speaker} />}

      <WorkshopDetails details={workshop.description} />

      <WorkshopPrerequisites
        steps={workshop.preparationSteps}
        image={workshop.images.thumbnail}
      />
    </PageLayout>
  )
}
