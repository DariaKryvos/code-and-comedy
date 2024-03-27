import { Responsive, Text as TextBase } from '@radix-ui/themes'
import { ComponentProps, ReactNode } from 'react'
import styles from './text.module.scss'

type TextElement = 'p' | 'label' | 'div' | 'span'

type TextProps<T extends TextElement> = {
  children: ReactNode
  as?: T
  size: Responsive<'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'>
  weight?: Responsive<'light' | 'regular' | 'medium' | 'bold'>
  color?: string
  linesToClamp?: number
} & ComponentProps<T>

export const Text = ({
  children,
  as = 'p',
  size,
  weight = 'regular',
  color = '#000',
  linesToClamp,
  ...restProps
}: TextProps<TextElement>) => {
  const { className } = { ...restProps }

  return (
    <TextBase
      as={as}
      size={size}
      weight={weight}
      className={[linesToClamp ? styles.textEllipsized : '', className].join(
        ' ',
      )}
      style={{ WebkitLineClamp: linesToClamp ?? 'none', color }}
    >
      {children}
    </TextBase>
  )
}
