import styles from './AnchorMenu.module.scss'
// import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom'
import { useNavigate, NavLink } from 'react-router-dom'
import buttonsData from './buttonsData.json'
import { useState } from 'react'

interface ButtonData {
  label: string
  route: string
}

// type Props =  {
//   isOpen: boolean;
// }

type AnchorMenuProps = {
  isOpen: boolean
}

// interface HamburgerMenuProps {
//   buttons: ButtonData[]
//   closeMenu: () => void
// }

export default function AnchorMenu(props: AnchorMenuProps) {
  const [activeLink, setActiveLink] = useState<string>('')
  const buttons: ButtonData[] = buttonsData
  const navigate = useNavigate()

  const handleLinkClick = (link: string) => {
    setActiveLink(link)
  }

  return (
    <div
      className={`${styles.AnchorMenu} ${props.isOpen ? styles.isOpen : ''}`}
    >
      {/* onClicked={() => navigate(value.route)} */}
      <nav className={styles.Navlinks}>
        {buttons.map((value) => (
          // <Button size="4" variant="soft">
          <NavLink
            to={value.route}
            key={value.label.toString()}
            className={styles.activeLink === value.label ? 'active' : ''}
            onClick={() => handleLinkClick(value.label)}
          >
            {value.label}
          </NavLink>
          // </Button>
        ))}
      </nav>
    </div>
  )
}
