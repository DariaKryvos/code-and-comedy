import styles from './location-map.module.scss'
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api'

const libraries = ['places']
const containerStyle = {
  width: '100%',
  height: '24rem',
}
const center = {
  lat: 52.05756596069336,
  lng: 5.111469540405273,
}

export default function LocationMap() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS,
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
      <GoogleMap mapContainerStyle={containerStyle} zoom={17} center={center}>
        <Marker position={center} />
      </GoogleMap>
    </div>
  )
}
