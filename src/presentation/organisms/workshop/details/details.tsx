import { Container, Heading } from '@radix-ui/themes'
import { Workshop } from '../../../../types/workshop'
import { Text } from '../../../atoms/text/text.tsx'
import styles from './details.module.scss'

type WorkshopDetailsProps = {
  details: Workshop['description']
}

export const WorkshopDetails = ({ details }: WorkshopDetailsProps) => (
  <Container size="4" className={styles.workshopDetails}>
    <Heading
      as="h3"
      size="8"
      weight="bold"
      className={styles.workshopDetailsHeading}
    >
      Workshop details
    </Heading>

    <div className={styles.workshopDetailsText}>
      <Text size="3" weight="medium">
        {details}
      </Text>
    </div>
  </Container>
)
