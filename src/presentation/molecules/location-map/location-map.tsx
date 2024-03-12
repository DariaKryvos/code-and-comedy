import styles from './location-map.module.scss'
import { GoogleMap, useLoadScript } from '@react-google-maps/api'

const containerStyle = {
  width: '100%',
  height: '24rem',
}

const center = {
  lat: 52.05776596069336,
  lng: 5.111469540405273,
}

export default function LocationMap() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS,
  })

  if (loadError) {
    return <div>Error loading maps</div>
  }

  if (!isLoaded) {
    // Todo: add loading spinner
    return <div>Loading map...</div>
  }

  return (
    <div className={styles.locationMap}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        zoom={18}
        center={center}
      ></GoogleMap>
    </div>
  )
}
