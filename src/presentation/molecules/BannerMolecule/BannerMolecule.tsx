import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'

function BannerMolecule() {
  return (
    <div className="Banner">
      <BannerImage imageUrl={''} altText={''} />
      <BannerText />
      <AnchorMenu />
    </div>
  )
}

export default BannerMolecule
