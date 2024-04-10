import { useLocation } from 'react-router-dom'
import { PageLayout } from '~/presentation/layouts/page'
import { Details } from '~/presentation/organisms/speaker/details/details'
import { type Speaker as SpeakerType } from '~/types/speaker'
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
    <Details speaker={speaker} showSocials={true} />
  ) : (
    <h1>Sorry! No such speaker found.</h1>
  )

  return <PageLayout pageTitle={''}>{content}</PageLayout>
}
