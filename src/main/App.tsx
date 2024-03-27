import { BrowserRouter } from 'react-router-dom'
import RoutesWithAnimation from '~/presentation/molecules/routes-with-animation/routes-with-animation.tsx'
import LocationProvider from '~/presentation/molecules/location-provider/location-provider.tsx'

const App = () => (
  <div className="app-margin">
    <BrowserRouter>
      <LocationProvider>
        <RoutesWithAnimation />
      </LocationProvider>
    </BrowserRouter>
  </div>
)

export default App
