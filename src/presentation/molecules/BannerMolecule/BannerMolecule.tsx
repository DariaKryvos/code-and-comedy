import AnchorMenu from '../AnchorMenu/AnchorMenu'
import BannerImage from '../../atoms/BannerImage/BannerImage'
import './BannerMolecule.scss'
import BannerText from '../../atoms/BannerText/BannerText'
import { TopBarMolecule } from '../TopBar/TopBarMolecule'
import { useRef, useEffect, useState } from 'react'
interface Props {
  imageUrl: string
  altText: string
}

export const BannerMolecule = (props: Props) => {
  const menuRef = useRef(null)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const anchorMenu = menuRef.current

    if (!anchorMenu) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting)
      },
      { threshold: 0.2 },
    )

    observer.observe(anchorMenu)

    return () => {
      observer.unobserve(anchorMenu)
    }
  }, [])

  return (
    <>
      <TopBarMolecule />
      <div className="Banner" ref={menuRef}>
        <BannerImage imageUrl={props.imageUrl} altText={props.altText} />
        <BannerText />
        <div ref={menuRef} className={`container ${isSticky ? 'sticky' : ''}`}>
          <AnchorMenu isOpen={false} />
        </div>
      </div>
    </>
  )
}
