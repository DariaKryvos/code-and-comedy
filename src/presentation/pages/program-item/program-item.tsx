import { useLocation } from 'react-router-dom'
import { ProgramItem as ProgramItemType } from '../../../types/program-item.js'
import { getSpeakerById } from '../../../utils/data.js'
import { PageLayout } from '../../layouts/page.js'
import { Speaker } from '../../organisms/speaker/details/details.js'
import { WorkshopDetailCard } from '../../organisms/workshop/detail-card/detail-card.js'
import { WorkshopDetails } from '../../organisms/workshop/details/details.js'
// import { WorkshopPrerequisites } from '../../organisms/workshop/prerequisite/prerequisites.js'

export const ProgramItemPage = () => {
  const location = useLocation()
  const program: ProgramItemType = location.state.program
  const speaker = program.speakerId
    ? getSpeakerById(program.speakerId)
    : undefined

  return (
    <PageLayout pageTitle="">
      <WorkshopDetailCard workshop={program} speaker={speaker} />

      {speaker && <Speaker speaker={speaker} />}

      {program.description && <WorkshopDetails details={program.description} />}

      {/* TODO:LR - check if this is necessary */}
      {/* <WorkshopPrerequisites
        steps={program.preparationSteps}
        image={program.images.thumbnail}
      /> */}
    </PageLayout>
  )
}
