import './App.scss';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import HomePage from "../presentation/pages/home/HomePage.tsx";
import SpeakersPage from "../presentation/pages/speakers/SpeakersPage.tsx";
import WorkshopsPage from "../presentation/pages/workshops/WorkshopsPage.tsx";
import VenuePage from "../presentation/pages/venue/VenuePage.tsx";
import RegisterPage from "../presentation/pages/register/RegisterPage.tsx";
import ProgramItem from "../presentation/pages/ProgramItem/ProgramItem.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <HomePage />,
  },
  {
    path: "/Speakers",
    element: <SpeakersPage />,
  },
  {
    path: "/Workshops",
    element: <WorkshopsPage />,
  },
  {
    path: "/Venue",
    element: <VenuePage />,
  },
  {
    path: "/Register",
    element: <RegisterPage />,
  },
  {
    path: "/program/:slug",
    element: <ProgramItem />,
  },
]);

function App() {
  return (
    <div className="app-margin">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
