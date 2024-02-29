import { TopBarMolecule } from '../../molecules/TopBar/TopBarMolecule'
import { BannerMolecule } from '../../molecules/BannerMolecule/BannerMolecule'
import DividerAtom from '../../atoms/Divider/DividerAtom'
import './HeaderOrganism.scss'

interface Props {
  imageUrl: string
  altText: string
}

function HeaderOrganism(props: Props) {
  const { imageUrl, altText } = props
  return (
    <div className="page">
      <div className="header">
        <TopBarMolecule buttons={['Upcoming', 'Event Details', 'Previous']} />
        <div>
          <BannerMolecule imageUrl={imageUrl} altText={altText} />
        </div>
        <div className="topDivider">
          <DividerAtom />
        </div>
      </div>
    </div>
  )
}

export default HeaderOrganism
