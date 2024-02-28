import { useState, useEffect, useRef } from 'react'
import { HamburgerMenuIcon, Cross1Icon } from '@radix-ui/react-icons'
import { Button } from '@radix-ui/themes'
import AnchorMenu from '../../molecules/AnchorMenu/AnchorMenu'
import { useMediaQuery } from '@uidotdev/usehooks'
import styles from './HamburgerMenu.module.scss'

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const openRef = useRef<HTMLButtonElement>(null)

  const toggleMenu = (): void => {
    setIsOpen(!isOpen)
  }

  const closeMenu = (): void => {
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      const linkClicked = (event.target as HTMLElement).closest('a')
      if (linkClicked) {
        const href = linkClicked.getAttribute('href')
        if (href) {
          window.location.href = href
        }
      } else {
        if (
          openRef.current &&
          !openRef.current.contains(event.target as Node)
        ) {
          closeMenu()
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)')

  return (
    <>
      <div className={styles.HamburgerMenu}>
        {isSmallDevice && (
          <div
            className={`${styles.HamburgrMunuButton} ${isSmallDevice ? 'active' : ''}`}
          >
            {isOpen ? (
              <Button
                size="4"
                variant="soft"
                className={`${styles.HamburgerMenu} ${isOpen ? styles.open : ''}`}
                onClick={toggleMenu}
                ref={openRef}
              >
                <Cross1Icon width="1.25rem" height="1.25rem" />
              </Button>
            ) : (
              <Button
                size="4"
                variant="soft"
                className={styles.HamburgerMenu}
                onClick={toggleMenu}
                ref={openRef}
              >
                <HamburgerMenuIcon width="1.25rem" height="1.25rem" />
              </Button>
            )}
          </div>
        )}
      </div>
      {isOpen && <AnchorMenu isOpen={isOpen} />}
    </>
  )
}
