import { Route, Routes, useLocation } from 'react-router-dom'
import { ProgramItemPage } from '~/presentation/pages/program-item/program-item.tsx'
import { SpeakersPage } from '~/presentation/pages/speakers/speakers.tsx'
import { SpeakerPage } from '~/presentation/pages/speakers/speaker.tsx'
import { Talks } from '~/presentation/pages/talks/talks.tsx'
import { Talk } from '~/presentation/pages/talks/talk.tsx'
import PageNotFound from '~/presentation/pages/page-not-found/page-not-found.tsx'
import Venue from '~/presentation/pages/venue/venue.tsx'
import { About } from '~/presentation/pages/about/about.tsx'
import CodeOfConduct from '~/presentation/pages/code-of-conduct/code-of-conduct.tsx'
import { WorkshopPage } from '~/presentation/pages/workshops/workshop.tsx'
import { Workshops } from '~/presentation/pages/workshops/workshops.tsx'

export default function PageRoutes() {
  const location = useLocation()

  return (
    <>
      <Routes location={location} key={location.key}>
        {/*Todo: Full release: Remove the below line */}
        <Route path="/" element={<Talks />} />
        {/*Todo: Full release: Uncomment the below line to enable the homepage*/}
        {/*<Route path="/" element={<HomePage />} />*/}
        {/*<Route path="/static" element={<Static />} />*/}
        <Route path="/program/:slug" element={<ProgramItemPage />} />
        <Route path="/speakers" element={<SpeakersPage />} />
        <Route path={'/speakers/:name'} element={<SpeakerPage />} />
        <Route path={'/talks'} element={<Talks />} />
        <Route path={'/talks/:slug'} element={<Talk />} />
        <Route path={'/workshops'} element={<Workshops />} />
        <Route path={'/workshops/:slug'} element={<WorkshopPage />} />
        <Route path={'/venue'} element={<Venue />} />
        <Route path={'/about'} element={<About />} />
        <Route path={'/code-of-conduct'} element={<CodeOfConduct />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  )
}
