import { BrowserRouter } from 'react-router-dom'
import LocationProvider from '~/presentation/molecules/location-provider/location-provider.tsx'
import PageRoutes from '~/presentation/molecules/page-routes/page-routes.tsx'

const App = () => (
  <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
    <BrowserRouter>
      <LocationProvider>
        <PageRoutes />
      </LocationProvider>
    </BrowserRouter>
  </div>
)

export default App
