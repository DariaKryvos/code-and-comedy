import TopBarMolecule from '../../molecules/TopBar/TopBarMolecule'
import BannerMolecule from '../../molecules/BannerMolecule/BannerMolecule'
import { Divider } from '../../atoms/divider/divider'
import './HeaderOrganism.scss'

function HeaderOrganism() {
  return (
    <header className="header">
      <TopBarMolecule buttons={['Upcoming', 'Event Details', 'Previous']} />

      <BannerMolecule />

      <Divider />
    </header>
  )
}

export default HeaderOrganism
