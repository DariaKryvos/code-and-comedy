import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import { HomePage } from '~/presentation/pages/homepage/homepage'
import { ProgramItemPage } from '~/presentation/pages/program-item/program-item'
import { SpeakerPage } from '~/presentation/pages/speakers/speaker'
import { SpeakersPage } from '~/presentation/pages/speakers/speakers'
import Venue from '~/presentation/pages/venue/venue.tsx'
import { About } from '~/presentation/pages/about/about'
import { WorkshopPage } from '~/presentation/pages/workshops/workshop'
import { Workshops } from '~/presentation/pages/workshops/workshops'
import './App.scss'
import { Static } from '~/presentation/pages/static/static'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Static />,
    errorElement: <Static />,
    // element: <HomePage />,
    // errorElement: <HomePage />,
  },
  {
    path: 'program/:slug',
    element: <ProgramItemPage />,
  },
  {
    path: 'speakers',
    element: <SpeakersPage />,
  },
  {
    path: 'speakers/:name',
    element: <SpeakerPage />,
  },
  {
    path: 'workshops',
    element: <Workshops />,
  },
  {
    path: 'workshops/:slug',
    element: <WorkshopPage />,
  },
  {
    path: 'venue',
    element: <Venue />,
  },
  {
    path: 'about',
    element: <About />,
  },
])

const App = () => (
  <div className="app-margin">
    <RouterProvider router={router} />
  </div>
)

export default App
