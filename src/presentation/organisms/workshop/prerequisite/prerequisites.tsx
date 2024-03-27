import { Container, Grid, Heading } from '@radix-ui/themes'
import { Workshop } from '~/types/workshop'
import { WorkshopPrerequisite } from './prerequisite'
import styles from './prerequisites.module.scss'

type WorkshopPrerequisitesProps = {
  steps: Workshop['preparationSteps']
  image?: string
}

export const WorkshopPrerequisites = ({
  steps,
  image,
}: WorkshopPrerequisitesProps) => (
  <Container size="4" className={styles.workshopPrerequisites}>
    <Heading
      as="h3"
      size="8"
      weight="bold"
      className={styles.workshopPrerequisitesHeading}
    >
      Preparation
    </Heading>

    <Grid columns={{ initial: '1', md: '2' }} gap={{ initial: '4', md: '8' }}>
      <ol className={styles.workshopPrerequisitesList}>
        {steps?.map((step, index) => (
          <WorkshopPrerequisite key={index} index={index} prerequisite={step} />
        ))}
      </ol>

      {image && (
        <img
          src={image}
          className={styles.workshopPrerequisitesImage}
          alt="Workshop prequisites image"
        />
      )}
    </Grid>
  </Container>
)
