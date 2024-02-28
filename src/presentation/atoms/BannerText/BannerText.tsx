import { Container } from '@radix-ui/themes'
import styles from './BannerText.module.scss'
import textData from './BanneTextData.json'

interface BannerTextData {
  date: string
  event: string
  description: string
}

export default function BannerText() {
  const text: BannerTextData[] = textData

  return (
    <div className={styles.container}>
      {text.map((value) => (
        <Container>
          <div className={styles.date}>{value.date}</div>
          <div className={styles.event}>{value.event}</div>
          <div className={styles.description}>{value.description}</div>
        </Container>
      ))}
    </div>
  )
}
