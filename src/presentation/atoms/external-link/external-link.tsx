import { ComponentProps, MouseEvent, ReactNode } from 'react'

type ExternalLinkProps = {
  url: string
  children: ReactNode
} & ComponentProps<'span'>

export const ExternalLink = ({
  url,
  children,
  ...restProps
}: ExternalLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
    const supportedButtons = [
      0,
      1, // primary mouse button (left click)
      4, // middle mouse button (scroll wheel)
    ]

    if (!supportedButtons.includes(event.button)) return

    event.preventDefault()
    window.open(url, '_blank', 'noopener noreferrer')
  }

  return (
    <span onMouseDown={handleClick} {...restProps}>
      {children}
    </span>
  )
}
