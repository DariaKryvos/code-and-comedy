import LogoIcon from '../../atoms/LogoIcon/LogoIcon'
import styles from './TopBarMolecule.module.scss'
// import { HamburgerMenu } from '../../atoms/HamburgerMenu/HamburgerMenu'
// import { useMediaQuery } from '@uidotdev/usehooks'
import { LinkButton } from '../../atoms/link-button/link-button'

export const TopBarMolecule = () => {
  // const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)') // Comented for the static page
  return (
    <div className={styles.TopBar}>
      <LogoIcon />
      {/* {!isSmallDevice && ( */}
      <div className={styles.linkButtonClass}>
        <LinkButton url={'#'} />
      </div>
      {/* )} */}
      {/* <HamburgerMenu /> // Comented for the static page */}
    </div>
  )
}
