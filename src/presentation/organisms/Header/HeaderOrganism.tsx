import { TopBarMolecule } from '../../molecules/TopBar/TopBarMolecule'
import { BannerMolecule } from '../../molecules/BannerMolecule/BannerMolecule'
import DividerAtom from '../../atoms/Divider/DividerAtom'
import './HeaderOrganism.scss'

interface Props {
  imageUrl: string
  altText: string
}

function HeaderOrganism(props: Props) {
  return (
    <div className="page">
      <div className="header">
        <TopBarMolecule />
        <div>
          <BannerMolecule imageUrl={props.imageUrl} altText={props.altText} />
        </div>
        <div className="topDivider">
          <DividerAtom />
        </div>
      </div>
    </div>
  )
}

export default HeaderOrganism
