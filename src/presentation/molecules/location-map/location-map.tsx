import styles from './location-map.module.scss'
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api'

const apiKey = 'AIzaSyCAyWy9ipXS2z5WzRwmx5V_C2qggx6Gw5A'

const libraries = ['places']
const containerStyle = {
  width: '100%',
  height: '400px',
}
const center = {
  lat: 52.05776596069336, // default latitude
  lng: 5.111669540405273, // default longitude
}

export default function LocationMap() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
    libraries,
  })

  if (loadError) {
    return <div>Error loading maps</div>
  }

  if (!isLoaded) {
    return <div>Loading maps</div>
  }

  return (
    <div className={styles.locationMap}>
      <GoogleMap mapContainerStyle={containerStyle} zoom={16} center={center}>
        <Marker position={center} />
      </GoogleMap>
    </div>
  )
}
