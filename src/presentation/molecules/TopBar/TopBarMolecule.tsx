import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import './TopBarMolecule.scss'
import { HamburgerMenu } from '../../atoms/HamburgerMenu/HamburgerMenu'

export const TopBarMolecule = () => {
  return (
    <div className="TopBar">
      <LogoIcon />
      <HamburgerMenu />
    </div>
  )
}
