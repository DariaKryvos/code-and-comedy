import { Card, Flex, Heading } from '@radix-ui/themes'
import { Speaker } from '../../../../types/speaker'
import { Workshop } from '../../../../types/workshop'
import { formatDate } from '../../../../utils/intl'
import { getWorkshopDurationLabel } from '../../../../utils/workshops'
import { KpiLabel } from '../../../atoms/kpi-label/kpi-label'
import { Text } from '../../../atoms/text/text.tsx'
import styles from './detail-card.module.scss'
import { ProgramItem } from '../../../../types/program-item.ts'

type WorkshopDetailCardProps = {
  workshop: Workshop | ProgramItem
  speaker?: Speaker
}

export const WorkshopDetailCard = ({
  workshop,
  speaker,
}: WorkshopDetailCardProps) => (
  <Card className={styles.card}>
    <Flex direction="column" gap="6">
      <div className={styles.cardIntroduction}>
        <div className={styles.cardIntroductionText}>
          <Heading as="h1" size="8" weight="bold">
            {workshop.title}
          </Heading>

          <Text size="2">{workshop.description}</Text>

          <a href={workshop.url} target="_blank" className={styles.cardCta}>
            Register
          </a>
        </div>

        {/* TODO:LR - potentially add this image back */}
        {/* <img
          className={styles.cardIntroductionImage}
          src={`../${workshop.images.thumbnail}`}
          height="200"
        /> */}
        <div style={{ flex: 1 }}>
          {/* Intentially left empty, see above TODO:LR */}
        </div>
      </div>

      <Flex
        gap="2"
        direction={{
          initial: 'column',
          sm: 'row',
        }}
        justify={{ initial: 'start', sm: 'between' }}
        align={{ initial: 'start', sm: 'center' }}
      >
        <KpiLabel
          label="Starting time"
          value={formatDate(workshop.time.start, {
            hour: 'numeric',
            minute: 'numeric',
          })}
        />

        <KpiLabel
          label="Duration"
          value={getWorkshopDurationLabel(workshop.time)}
        />

        <KpiLabel label="Session" value="Workshop" />

        {speaker && <KpiLabel label="Organiser" value={speaker.name} />}
      </Flex>
    </Flex>
  </Card>
)
