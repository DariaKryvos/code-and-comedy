import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Contact from '../presentation/pages/contact/Contact.tsx'
import FAQPage from '../presentation/pages/faq/FAQPage.tsx'
import Help from '../presentation/pages/help/Help.tsx'
import HomePage from '../presentation/pages/home/HomePage.tsx'
import ProgramItem from '../presentation/pages/ProgramItem/ProgramItem.tsx'
import RegisterPage from '../presentation/pages/register/RegisterPage.tsx'
import { SpeakersPage } from '../presentation/pages/speakers/SpeakersPage.tsx'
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
    path: '/speakers',
    element: <SpeakersPage />,
  },
  {
    path: '/workshops',
    element: <Workshops />,
  },
  {
    path: '/workshop/:slug',
    element: <WorkshopPage />,
  },
  {
    path: '/venue',
    element: <VenuePage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/help',
    element: <Help />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
  {
    path: '/faq',
    element: <FAQPage />,
  },
  {
    path: '/program/:slug',
    element: <ProgramItem />,
  },
])

const App = () => (
  <div className="app-margin">
    <RouterProvider router={router} />
  </div>
)

export default App
