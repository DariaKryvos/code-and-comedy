import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import './TopBarMolecule.scss'
import TextButtonAtom from '../../atoms/TextButton/TextButtonAtom'

interface Props {
  buttons: string[]
}

function TopBarMolecule(props: Props) {
  const buttons = props.buttons.map((value: string) => (
    <TextButtonAtom key={value.toString()}>{value}</TextButtonAtom>
  ))
  return (
    <div className="TopBar">
      <LogoIcon />
      <div className="Buttons">{buttons}</div>
    </div>
  )
}

export default TopBarMolecule
