import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'
import { TopBarMolecule } from '../TopBar/TopBarMolecule'
import { useRef } from 'react'
interface Props {
  imageUrl: string
  altText: string
  menuRef?: React.RefObject<HTMLDivElement>
}

export const BannerMolecule = (props: Props) => {
  const menuRef = useRef(null)

  return (
    <>
      <TopBarMolecule />
      <div className="Banner" ref={menuRef}>
        <BannerImage imageUrl={props.imageUrl} altText={props.altText} />
        <BannerText />
        <AnchorMenu isOpen={false} menuRef={menuRef} />
      </div>
    </>
  )
}
