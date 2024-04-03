import { useLocation, useNavigate } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Speaker } from '~/presentation/organisms/speaker/details/details'
import { WorkshopDetailCard } from '~/presentation/organisms/workshop/detail-card/detail-card'
import { WorkshopDetails } from '~/presentation/organisms/workshop/details/details'
import { ProgramItem as ProgramItemType } from '~/types/program-item'
import { getSpeakerById } from '~/utils/data'
import { useEffect } from 'react'

export const ProgramItemPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const program: ProgramItemType = location?.state?.item
  const speaker = program?.speakerId
    ? getSpeakerById(program?.speakerId)
    : undefined

  useEffect(() => {
    if (!program) navigate('/')
  })

  const content = program ? (
    <div>
      <WorkshopDetailCard workshop={program} speaker={speaker} />

      {speaker && <Speaker speaker={speaker} />}

      {program.details && <WorkshopDetails details={program.details} />}

      {/* TODO:LR - check if this is necessary */}
      {/* <WorkshopPrerequisites
        steps={program.preparationSteps}
        image={program.images.thumbnail}
      /> */}
    </div>
  ) : (
    <div>Program not found</div>
  )

  return <PageLayout pageTitle="Program">{content}</PageLayout>
}
