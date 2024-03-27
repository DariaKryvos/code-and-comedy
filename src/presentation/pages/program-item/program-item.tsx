import { useLocation } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { WorkshopDetailCard } from '~/presentation/organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '~/presentation/organisms/workshop/details/details'
import { ProgramItem as ProgramItemType } from '~/types/program-item'
import { getSpeakerById } from '~/utils/data'

export const ProgramItemPage = () => {
  const location = useLocation()
  const program: ProgramItemType = location.state.item
  const speaker = program.speakerId
    ? getSpeakerById(program.speakerId)
    : undefined

  return (
    <PageLayout pageTitle="Program">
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
