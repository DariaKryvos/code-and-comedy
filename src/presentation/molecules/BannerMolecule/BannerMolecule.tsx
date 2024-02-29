import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'
interface Props {
  imageUrl: string
  altText: string
}

export const BannerMolecule = (props: Props) => {
  const { imageUrl, altText } = props
  return (
    <div className="Banner">
      <BannerImage imageUrl={imageUrl} altText={altText} />
      <BannerText />
      <AnchorMenu isOpen={false} />
    </div>
  )
}
