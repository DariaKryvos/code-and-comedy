import styles from './LogoIcon.module.scss'

type LogoIconProps = {
  navigate?: () => void
}

function LogoIcon({ navigate }: LogoIconProps) {
  const className =
    `${styles.logoIcon} ${navigate ? styles.clickable : ''}`.trim()

  const handleClick = navigate ? () => navigate() : undefined

  return (
    <div className={className}>
      <img
        src="/SVG/LogoBlack.svg"
        onClick={handleClick}
        alt="Code and Comedy Logo"
      />
    </div>
  )
}

export default LogoIcon
