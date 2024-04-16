import AnchorMenu from '../anchor-menu/anchor-menu'
import BannerImage from '../../atoms/banner-image/banner-image'
import './BannerMolecule.scss'
import BannerText from '../../atoms/banner-text/banner-text'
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
