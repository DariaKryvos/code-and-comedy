import { Container, Heading } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text'
import { Workshop } from '~/types/workshop'
import styles from './details.module.scss'

type WorkshopDetailsProps = {
  heading?: string
  details: Workshop['description']
}

export const WorkshopDetails = ({
  details,
  heading = 'Details',
}: WorkshopDetailsProps) => (
  <Container size="4" className={styles.workshopDetails}>
    <Heading
      as="h3"
      size="8"
      weight="bold"
      className={styles.workshopDetailsHeading}
    >
      {heading}
    </Heading>

    <div className={styles.workshopDetailsText}>
      <Text size="3" weight="medium">
        {details}
      </Text>
    </div>
  </Container>
)
