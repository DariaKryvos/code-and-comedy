import { Container, Heading, Text } from '@radix-ui/themes'
import styles from './BannerText.module.scss'
import textData from './BannerTextData.json'

interface BannerTextData {
  date: string
  event: string
  description: string
}

export default function BannerText() {
  const text: BannerTextData = textData

  return (
    <div className={[styles.container, styles.bannerText].join(' ')}>
      <Container>
        <Heading className={styles.bannerTextHeading}>
          <span className={styles.bannerTextHeadingDate}>{text.date}</span>
          <span className={styles.bannerTextHeadingEvent}>{text.event}</span>
        </Heading>
        <Text className={styles.bannerTextHeadingDescription} weight="regular">
          {text.description}
        </Text>
      </Container>
    </div>
  )
}
