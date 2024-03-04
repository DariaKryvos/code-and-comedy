import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HomePage } from '../presentation/pages/home/HomePage.tsx'
import { ProgramItemPage } from '../presentation/pages/program-item/program-item.tsx'
import { SpeakerPage } from '../presentation/pages/speakers/speaker.tsx'
import { SpeakersPage } from '../presentation/pages/speakers/speakers.tsx'
import VenuePage from '../presentation/pages/venue/VenuePage.tsx'
import { WorkshopPage } from '../presentation/pages/workshops/workshop.tsx'
import { Workshops } from '../presentation/pages/workshops/workshops.tsx'
import './App.scss'

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
    errorElement: <HomePage />,
  },
  {
    path: '/program/:slug',
    element: <ProgramItemPage />,
  },
  {
    path: '/speakers',
    element: <SpeakersPage />,
  },
  {
    path: '/speakers/:name',
    element: <SpeakerPage />,
  },
  {
    path: '/workshops',
    element: <Workshops />,
  },
  {
    path: '/workshops/:slug',
    element: <WorkshopPage />,
  },
  {
    path: '/venue',
    element: <VenuePage />,
  },
])

const App = () => (
  <div className="app-margin">
    <RouterProvider router={router} />
  </div>
)

export default App
