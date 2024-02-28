import TopBarMolecule from '../../molecules/TopBar/TopBarMolecule'
import BannerMolecule from '../../molecules/BannerMolecule/BannerMolecule'
import DividerAtom from '../../atoms/Divider/DividerAtom'
import './HeaderOrganism.scss'

function HeaderOrganism() {
  return (
    <div className="page">
      <div className="header">
        <TopBarMolecule buttons={['Upcoming', 'Event Details', 'Previous']} />
        <div>
          <BannerMolecule />
        </div>
        <div className="topDivider">
          <DividerAtom />
        </div>
      </div>
    </div>
  )
}

export default HeaderOrganism
