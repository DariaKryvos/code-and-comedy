import { Logo } from '../../atoms/logo/logo'
import styles from './TopBarMolecule.module.scss'
import { HamburgerMenu } from '~/presentation/atoms/hamburger-menu/hamburger-menu.tsx'
import { useMediaQuery } from '@uidotdev/usehooks'
import { LinkButton } from '../../atoms/link-button/link-button'

export const TopBarMolecule = () => {
  const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)')
  return (
    <div className={styles.TopBar}>
      <Logo />
      {!isSmallDevice && (
        <div className={styles.linkButtonClass}>
          <LinkButton url={'#'} size="4" />
        </div>
      )}
      <HamburgerMenu />
    </div>
  )
}
