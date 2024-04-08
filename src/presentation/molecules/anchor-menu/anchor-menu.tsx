import styles from './anchor-menu.module.scss'
import { NavLink } from 'react-router-dom'
import navigationPaths from '~/data/navigation-paths.json'

interface NavigationPaths {
  label: string
  route: string
}

type AnchorMenuProps = {
  isOpen: boolean
}

export default function AnchorMenu(props: AnchorMenuProps) {
  const buttons: NavigationPaths[] = navigationPaths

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
