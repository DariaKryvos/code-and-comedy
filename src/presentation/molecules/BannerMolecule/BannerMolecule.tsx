import BannerImage from '~/presentation/atoms/banner-image/banner-image.tsx'
import './BannerMolecule.scss'
import BannerText from '~/presentation/atoms/banner-text/banner-text.tsx'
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
