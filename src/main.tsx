import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './main/App.tsx'
import './index.scss'
// import { Theme, ThemePanel } from '@radix-ui/themes'
import { Theme } from '@radix-ui/themes'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Theme radius="full">
      {/* <ThemePanel /> */}
      <App />
    </Theme>
  </React.StrictMode>,
)
