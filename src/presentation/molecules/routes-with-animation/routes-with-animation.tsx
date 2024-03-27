import { NavLink } from 'react-router-dom'
import styles from '~/presentation/molecules/AnchorMenu/AnchorMenu.module.scss'
import buttonsData from '~/data/buttonsData.json'

interface ButtonData {
  label: string
  route: string
}

// const buttons: ButtonData[] = buttonsData

export default function RoutesWithAnimation() {
  // const location = useLocation()
  const buttons: ButtonData[] = buttonsData

  return (
    <>
      {buttons.map((value) => (
        <NavLink
          to={value.route}
          key={value.label.toString()}
          className={({ isActive }) => (isActive ? styles.activeLink : '')}
        >
          {value.label}
        </NavLink>
      ))}
    </>
  )
}
