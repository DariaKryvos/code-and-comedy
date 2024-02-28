import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import './TopBarMolecule.scss'
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom'
import HamburgerMenu from '../../atoms/HamburgerMenu/HamburgerMenu'
interface Props {
  buttons: string[]
}

function TopBarMolecule(props: Props) {
  let buttons = props.buttons.map((value: String) => (
    <TextButtonAtom key={value.toString()}>{value}</TextButtonAtom>
  ))
  return (
    <div className="TopBar">
      <LogoIcon />
      {/* <div className="TopButtons">{buttons}</div> */}
      {/* <HamburgerMenu menuItems={menuItems} /> */}
      <HamburgerMenu isOpen={false} closeMenu={false} />
    </div>
  )
}

export default TopBarMolecule
