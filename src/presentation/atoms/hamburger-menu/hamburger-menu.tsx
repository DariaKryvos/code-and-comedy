import { useState, useEffect, useRef } from 'react'
import { HamburgerMenuIcon, Cross1Icon } from '@radix-ui/react-icons'
import { Button } from '@radix-ui/themes'
import AnchorMenu from '~/presentation/molecules/anchor-menu/anchor-menu.tsx'
import { useMediaQuery } from '@uidotdev/usehooks'
import styles from './hamburger-menu.module.scss'
import { useNavigate } from 'react-router-dom'

export const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const openRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const linkClicked = (event.target as HTMLElement).closest('a')
      if (linkClicked) {
        const href = linkClicked.getAttribute('href')
        if (href) {
          navigate(href)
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
  }, [navigate])

  const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)')

  return (
    <>
      <div className={styles.HamburgerMenu}>
        {isSmallDevice && (
          <div
            className={`${styles.HamburgerMenuButton} ${isSmallDevice ? 'active' : ''}`}
          >
            <Button
              size="4"
              variant="soft"
              className={`${styles.HamburgerMenu} ${isOpen ? styles.open : ''}`}
              onClick={toggleMenu}
              ref={openRef}
            >
              {isOpen ? (
                <Cross1Icon width="1.25rem" height="1.25rem" />
              ) : (
                <HamburgerMenuIcon width="1.25rem" height="1.25rem" />
              )}
            </Button>
          </div>
        )}
      </div>
      {isOpen && <AnchorMenu isOpen={isOpen} />}
    </>
  )
}
