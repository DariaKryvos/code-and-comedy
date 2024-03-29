import styles from './anchor-menu.module.scss'
import { NavLink } from 'react-router-dom'
import buttonsData from '../../../data/navigation-links.json'

interface ButtonData {
  label: string
  route: string
}

type AnchorMenuProps = {
  isOpen: boolean
}

export default function AnchorMenu(props: AnchorMenuProps) {
  const buttons: ButtonData[] = buttonsData

  return (
    <div
      className={`${styles.AnchorMenu} ${props.isOpen ? styles.isOpen : ''}`}
    >
      <nav className={styles.Navlinks}>
        {buttons.map((value) => (
          <NavLink
            to={value.route}
            key={value.label.toString()}
            className={({ isActive }) => (isActive ? styles.activeLink : '')}
          >
            {value.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
