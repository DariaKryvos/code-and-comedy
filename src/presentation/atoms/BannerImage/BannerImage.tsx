import styles from './BannerImage.module.scss'
interface Props {
  imageUrl: string
  altText: string
}

export default function BannerImage(props: Props) {
  return (
    <div className={styles.container}>
      <img src="src/assets/img/Microphone02.jpg" alt="Banner" />
    </div>
  )
}
