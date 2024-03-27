import { Responsive, Text as TextBase } from '@radix-ui/themes'
import { ComponentProps, ReactNode } from 'react'
import styles from './text.module.scss'
import parse from 'html-react-parser'

type TextElement = 'p' | 'label' | 'div' | 'span'

type TextProps<T extends TextElement> = {
  children: ReactNode
  as?: T
  size: Responsive<'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'>
  weight?: Responsive<'light' | 'regular' | 'medium' | 'bold'>
  color?: string
  charactersToClamp?: number
} & ComponentProps<T>

export const Text = ({
  children,
  as = 'p',
  size,
  weight = 'regular',
  color = '#000',
  charactersToClamp,
  ...restProps
}: TextProps<TextElement>) => {
  const { className } = { ...restProps }
  const clampedText = `${(children as string).substring(0, charactersToClamp)}${charactersToClamp && (children as string).length > charactersToClamp ? '...</span>' : '</span>'}`

  return (
    <TextBase
      as={as}
      size={size}
      weight={weight}
      className={[clampedText ? styles.textEllipsized : '', className].join(
        ' ',
      )}
      style={{ color }}
    >
      {parse(clampedText)}
    </TextBase>
  )
}
