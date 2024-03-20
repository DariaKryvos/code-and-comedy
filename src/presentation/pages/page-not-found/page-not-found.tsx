import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function PageNotFound() {
  const location = useLocation()
  const navigate = useNavigate()

  /** For some reason external links are directing correctly out of the page. This (ugly) solution fixes the issue for the Google map links. */
  useEffect(() => {
    if (window.location.href.includes('https://maps.google.com/')) {
      const url =
        'https://maps.google.com/' +
        window.location.href.split('https://maps.google.com/')[1]
      window.open(url, '_blank', 'noopener noreferrer')
      navigate('/venue')
    }

    if (!window.location.href.includes('/venue')) {
      navigate('/')
    }
  }, [location, navigate])

  return <h1>Sorry! No such page not found.</h1>
}
