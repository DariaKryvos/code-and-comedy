import styles from './program-image.module.scss'

type ProgramImageProps = {
  imageUrl: string
  altText: string
}

export const ProgramImage = ({ imageUrl, altText }: ProgramImageProps) => {
  return (
    <div className={styles.container}>
      <img src={imageUrl} alt={altText} className={styles.image} />
    </div>
  )
}
