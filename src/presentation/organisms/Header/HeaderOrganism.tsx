import TopBarMolecule from '../../molecules/TopBar/TopBarMolecule'
import BannerMolecule from '../../molecules/BannerMolecule/BannerMolecule'
import DividerAtom from '../../atoms/Divider/DividerAtom'
import './HeaderOrganism.scss'

function HeaderOrganism() {
  return (
    <header className="header">
      <TopBarMolecule buttons={['Upcoming', 'Event Details', 'Previous']} />

      <BannerMolecule />

      <DividerAtom />
    </header>
  )
}

export default HeaderOrganism
