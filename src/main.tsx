import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './main/App.tsx'
import './index.scss'
import { Theme } from '@radix-ui/themes';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/test",
    element: <p>test</p>,
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
        <Theme radius='full'>
          <RouterProvider router={router} />
        </Theme>
  </React.StrictMode>,
)
