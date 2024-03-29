import { Divider } from '~/presentation/atoms/divider/divider'
import { BannerMolecule } from '~/presentation/molecules/banner/banner.tsx'
import { TopBar } from '~/presentation/molecules/top-bar/top-bar.tsx'
import './HeaderOrganism.scss'

interface Props {
  imageUrl: string
  altText: string
}

function HeaderOrganism(props: Props) {
  return (
    <div className="page">
      <div className="header">
        <TopBar />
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
