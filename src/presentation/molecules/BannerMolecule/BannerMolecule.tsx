// import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'
interface Props {
  imageUrl: string
  altText: string
}

export const BannerMolecule = (props: Props) => {
  return (
    <div className="Banner">
      <BannerImage imageUrl={props.imageUrl} altText={props.altText} />
      <BannerText />
      {/* <AnchorMenu isOpen={false} /> // Comented for the static page*/}
    </div>
  )
}
