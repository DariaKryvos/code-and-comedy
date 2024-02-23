import styles from './HostImage.module.scss'
import { Avatar } from '@radix-ui/themes'
interface Props {
  imageUrl: string
  altText: string
}

export default function HostImage(props: Props) {
  return (
    <div className={styles.container}>
      <Avatar
        size="4"
        variant="soft"
        radius="small"
        src={props.imageUrl}
        fallback="/fallback-avatar.jpg"
      />
    </div>
  )
}
