import { Container, Heading, Text } from '@radix-ui/themes'
import styles from './BannerText.module.scss'
import textData from '../../../data/banner.json'
import { LinkButton } from '../link-button/link-button'

interface BannerTextData {
  date: string
  event: string
  description: string
}

interface TextProps {
  color: string
}
export default function BannerText(props: TextProps) {
  const text: BannerTextData = textData

  return (
    <div className={styles.bannerText}>
      <Container>
        <Heading className={styles.bannerTextHeading}>
          <span className={styles.bannerTextHeadingDate} color={props.color}>
            {text.date}
          </span>
          <span className={styles.bannerTextHeadingEvent} color={props.color}>
            {text.event}
          </span>
        </Heading>
        <Text className={styles.bannerTextHeadingDescription} weight="regular">
          {text.description}
        </Text>
        <div className={styles.linkButtonClass}>
          <LinkButton url={'#'} />
        </div>
      </Container>
    </div>
  )
}
