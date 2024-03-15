import { Logo } from '../../atoms/logo/logo'
import styles from './TopBarMolecule.module.scss'
// import { HamburgerMenu } from '../../atoms/HamburgerMenu/HamburgerMenu'
// import { useMediaQuery } from '@uidotdev/usehooks'
// import { LinkButton } from '../../atoms/link-button/link-button'

export const TopBarMolecule = () => {
  // const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)') // Comented for the static page
  return (
    <div className={styles.TopBar}>
      <Logo />
      {/* {!isSmallDevice && ( */}
      <div className={styles.linkButtonClass}>
        {/* <LinkButton url={'#'} size="4" /> */}
      </div>
      {/* )} */}
      {/* <HamburgerMenu /> // Comented for the static page */}
    </div>
  )
}
