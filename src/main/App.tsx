import './App.scss';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import HomePage from "../presentation/pages/home/HomePage.tsx";
import SpeakersPage from "../presentation/pages/speakers/SpeakersPage.tsx";
import WorkshopsPage from "../presentation/pages/workshops/WorkshopsPage.tsx";
import VenuePage from "../presentation/pages/venue/VenuePage.tsx";
import RegisterPage from "../presentation/pages/register/RegisterPage.tsx";
import ProgramItem from "../presentation/pages/ProgramItem/ProgramItem.tsx";
import Help from "../presentation/pages/help/Help.tsx";
import Contact from "../presentation/pages/contact/Contact.tsx";
import FAQPage from "../presentation/pages/faq/FAQPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <HomePage />,
  },
  {
    path: "/speakers",
    element: <SpeakersPage />,
  },
  {
    path: "/workshops",
    element: <WorkshopsPage />,
  },
  {
    path: "/venue",
    element: <VenuePage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/help",
    element: <Help />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/faq",
    element: <FAQPage />,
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
