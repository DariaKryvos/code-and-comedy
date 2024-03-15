import { Link } from 'react-router-dom'
import styles from './logo.module.scss'

export const Logo = () => (
  <Link to="/" className={styles.logo}>
    <img src="/SVG/LogoBlack.svg" alt="Code and Comedy Logo" />
  </Link>
)
