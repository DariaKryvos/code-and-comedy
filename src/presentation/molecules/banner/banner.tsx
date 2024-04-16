import BannerImage from '~/presentation/atoms/banner-image/banner-image.tsx'
import './banner.module.scss'
import BannerText from '~/presentation/atoms/banner-text/banner-text.tsx'
import AnchorMenu from '~/presentation/molecules/anchor-menu/anchor-menu.tsx'
import styles from './banner.module.scss'
import { useRef } from 'react'

interface Props {
  imageUrl: string
  altText: string
  menuRef?: React.RefObject<HTMLDivElement>
}

export const BannerMolecule = (props: Props) => {
  const menuRef = useRef(null)
  return (
    <div className={styles.banner} ref={menuRef}>
      <BannerImage imageUrl={props.imageUrl} altText={props.altText} />
      <BannerText />
      <AnchorMenu isOpen={false} menuRef={menuRef} />
    </div>
  )
}
