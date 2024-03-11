import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import styles from './TopBarMolecule.module.scss'
import { HamburgerMenu } from '../../atoms/HamburgerMenu/HamburgerMenu'
import { useNavigate } from 'react-router-dom'

export const TopBarMolecule = () => {
  const navigate = useNavigate()

  return (
    <div className={styles.topBar}>
      <LogoIcon navigate={() => navigate('/')} />
      <HamburgerMenu />
    </div>
  )
}
