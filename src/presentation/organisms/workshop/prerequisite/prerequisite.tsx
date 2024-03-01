import { Heading } from '@radix-ui/themes'
import { Text } from '~/presentation/atoms/text/text'
import styles from './prerequisite.module.scss'

type WorkshopPrerequisiteProps = {
  prerequisite: string
  index: number
}

export const WorkshopPrerequisite = ({
  prerequisite,
  index,
}: WorkshopPrerequisiteProps) => (
  <li className={styles.workshopPrerequisitesListItem}>
    <Heading
      as="h4"
      weight="regular"
      className={styles.workshopPrerequisitesListItemHeading}
    >
      Step {index.toString().padStart(2, '0')}
    </Heading>

    <Text size="3" weight="regular">
      {prerequisite}
    </Text>
  </li>
)
