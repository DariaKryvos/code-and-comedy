import styles from './AnchorMenu.module.scss'
import { NavLink } from 'react-router-dom'
import buttonsData from '../../../data/buttonsData.json'
import { useEffect, useState } from 'react'
interface ButtonData {
  label: string
  route: string
}

type AnchorMenuProps = {
  isOpen: boolean
  menuRef?: React.RefObject<HTMLDivElement>
}

export default function AnchorMenu(props: AnchorMenuProps) {
  const buttons: ButtonData[] = buttonsData
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const anchorMenu = props?.menuRef?.current

    if (!anchorMenu) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting)
      },
      { threshold: 0.2 },
    )

    observer.observe(anchorMenu)

    return () => {
      observer.unobserve(anchorMenu)
    }
  }, [props.menuRef])

  return (
    <div className={`${styles.container} ${isSticky ? styles.sticky : ''}`}>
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
    </div>
  )
}
