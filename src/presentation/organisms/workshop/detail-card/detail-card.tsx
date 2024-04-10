import { Card, Flex, Heading } from '@radix-ui/themes'
import { KpiLabel } from '~/presentation/atoms/kpi-label/kpi-label'
import { Text } from '~/presentation/atoms/text/text'
import { ProgramItem } from '~/types/program-item'
import { Speaker } from '~/types/speaker'
import { Workshop } from '~/types/workshop'
// TODO:AP - Uncomment the line below when the final timetable is available, see other TODOL:AP comment below.
// import { formatDate } from '~/utils/intl'
import { getWorkshopDurationLabel } from '~/utils/workshops'
import styles from './detail-card.module.scss'

type WorkshopDetailCardProps = {
  workshop: Workshop | ProgramItem
  speaker?: Speaker
}

export const WorkshopDetailCard = ({ workshop, speaker }: WorkshopDetailCardProps) => (
  <Card className={styles.card}>
    <Flex direction="column" gap="6">
      <div className={styles.cardIntroduction}>
        <div className={styles.cardIntroductionText}>
          <Heading as="h1" size="8" weight="bold">
            {workshop.title}
          </Heading>

          <Text size="2">{workshop.description}</Text>

          <div className={styles.linkButtonClass}>
            {/*<LinkButton*/}
            {/*  url={'https://share-eu1.hsforms.com/1CyB_C8Q0SVOgcIHKE0OW3A4btab'}*/}
            {/*  size="4"*/}
            {/*/>*/}
          </div>
        </div>

        {/* TODO:LR - potentially add this image back */}
        {/* <img
          className={styles.cardIntroductionImage}
          src={`../${workshop.images.thumbnail}`}
          height="200"
        /> */}
        <div style={{ flex: 1 }}>{/* Intentially left empty, see above TODO:LR */}</div>
      </div>

      <Flex
        gap="2"
        direction={{
          initial: 'column',
          sm: 'row',
        }}
        // TODO:AP Uncomment when KpiLabel below is uncommented
        // justify={{ initial: 'start', sm: 'between' }}
        align={{ initial: 'start', sm: 'center' }}
      >
        {/* TODO:AP - Uncomment the KpiLabel below when the final timetable is available */}
        {/* <KpiLabel
          label="Starting time"
          value={formatDate(workshop.time.start, {
            hour: 'numeric',
            minute: 'numeric',
          })}
        /> */}

        <KpiLabel label="Duration" value={getWorkshopDurationLabel(workshop.time)} />

        {/* TODO:AP - Remove className when final timetable is available */}
        <KpiLabel className={styles.sessionKpiLabel} label="Session" value="Talk" />

        {speaker && <KpiLabel label="Organiser" value={speaker.name} />}
      </Flex>
    </Flex>
  </Card>
)
