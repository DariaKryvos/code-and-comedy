import { Divider } from '~/presentation/atoms/divider/divider'
import { BannerMolecule } from '~/presentation/molecules/BannerMolecule/BannerMolecule'
import { TopBarMolecule } from '~/presentation/molecules/TopBar/TopBarMolecule'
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
          <Divider />
        </div>
      </div>
    </div>
  )
}

export default HeaderOrganism
