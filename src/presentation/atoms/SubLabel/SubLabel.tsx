import styles from './SubLabel.module.scss'
import { Text } from '@radix-ui/themes'

interface Props {
  children: string
  size?: string
}

function SubLabelAtom(props: Props) {
  return (
    // @ts-expect-error, accept size as a prop
    <Text
      size={props.size ?? 2}
      as="p"
      weight="light"
      className={styles.subLabel}
    >
      {props.children}
    </Text>
  )
}

export default SubLabelAtom
