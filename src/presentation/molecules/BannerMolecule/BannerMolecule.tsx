// import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'
import AnchorMenu from '~/presentation/molecules/AnchorMenu/AnchorMenu.tsx'
interface Props {
  imageUrl: string
  altText: string
}

export const BannerMolecule = (props: Props) => {
  return (
    <div className="Banner">
      <BannerImage imageUrl={props.imageUrl} altText={props.altText} />
      <BannerText />
      <AnchorMenu isOpen={false} />
    </div>
  )
}
