import { Container, Heading, Text } from '@radix-ui/themes'
import textData from '~/data/banner.json'
import { LinkButton } from '~/presentation/atoms/link-button/link-button'
import styles from './banner-text.module.scss'

interface BannerTextData {
  date: string
  event: string
  description: string
}

export default function BannerText() {
  const text: BannerTextData = textData

  return (
    <div className={styles.bannerText}>
      <Container>
        <Heading className={styles.bannerTextHeading}>
          <span className={styles.bannerTextHeadingDate}>{text.date}</span>
          <span className={styles.bannerTextHeadingEvent}>{text.event}</span>
        </Heading>
        <Text className={styles.bannerTextHeadingDescription} weight="regular">
          {text.description}
        </Text>
        <div className={styles.linkButtonClass}>
          <LinkButton
            url={'https://share-eu1.hsforms.com/1CyB_C8Q0SVOgcIHKE0OW3A4btab'}
            size="4"
          />
        </div>
      </Container>
    </div>
  )
}
