import styles from './AnchorMenu.module.scss'
import { useNavigate, NavLink } from 'react-router-dom'
import buttonsData from './buttonsData.json'

interface ButtonData {
  label: string
  route: string
}

type AnchorMenuProps = {
  isOpen: boolean
}

export default function AnchorMenu(props: AnchorMenuProps) {
  const buttons: ButtonData[] = buttonsData
  const navigate = useNavigate()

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
