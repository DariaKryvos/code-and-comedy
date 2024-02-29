import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import './TopBarMolecule.scss'
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom'
import { HamburgerMenu } from '../../atoms/HamburgerMenu/HamburgerMenu'
interface Props {
  buttons: string[]
}

export const TopBarMolecule = (props: Props) => {
  const buttons = props.buttons.map((value) => (
    <TextButtonAtom key={value.toString()}>{value}</TextButtonAtom>
  ))
  return (
    <div className="TopBar">
      <LogoIcon />
      <HamburgerMenu />
    </div>
  )
}
