import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.scss'
import { Theme, ThemePanel } from '@radix-ui/themes';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import HomePage from './presentation/pages/home/HomePage.tsx';
import SpeakersPage from './presentation/pages/speakers/SpeakersPage.tsx';
import WorkshopsPage from './presentation/pages/workshops/WorkshopsPage.tsx';
import VenuePage from './presentation/pages/venue/VenuePage.tsx';
import RegisterPage from './presentation/pages/register/RegisterPage.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <HomePage />,
  },
  {
    path: "/Speakers",
    element: <SpeakersPage/>,
  },
  {
    path: "/Workshops",
    element: <WorkshopsPage/>,
  },
  {
    path: "/Venue",
    element: <VenuePage/>,
  },
  {
    path: "/Register",
    element: <RegisterPage/>,
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
        <Theme radius='full'>
          <ThemePanel/>
          <RouterProvider router={router} />
        </Theme>
  </React.StrictMode>,
)
