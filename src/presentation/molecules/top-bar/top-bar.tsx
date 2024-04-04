import { Logo } from '../../atoms/logo/logo'
import styles from './top-bar.module.scss'
import { HamburgerMenu } from '~/presentation/atoms/hamburger-menu/hamburger-menu.tsx'
import { useMediaQuery } from '@uidotdev/usehooks'
import { LinkButton } from '../../atoms/link-button/link-button'

export const TopBar = () => {
  const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)')
  return (
    <div className={styles.TopBar}>
      <Logo />
      {!isSmallDevice && (
        <div className={styles.linkButtonClass}>
          <LinkButton
            url={'https://share-eu1.hsforms.com/1CyB_C8Q0SVOgcIHKE0OW3A4btab'}
            size="4"
          />
        </div>
      )}
      <HamburgerMenu />
    </div>
  )
}
