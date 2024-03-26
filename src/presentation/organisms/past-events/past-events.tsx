import { Divider } from '~/presentation/atoms/divider/divider.tsx'
import { PageHeader } from '~/presentation/atoms/page-header/page-header.tsx'
import styles from './past-events.module.scss'
import { useMediaQuery } from '@uidotdev/usehooks'
import ButtonSlider from '~/presentation/molecules/button-slider/button-slider.tsx'
import FlowSlider from '~/presentation/molecules/flow-slider/flow-slider.tsx'
import { PastEventImage } from '~/types/past-event-image.ts'

type Props = {
  images: PastEventImage[]
}

export default function PastEvents({ images }: Props) {
  const isSmallDevice = useMediaQuery('only screen and (max-width : 767px)')

  return (
    <div className={styles.pastEvents}>
      <Divider />

      <PageHeader title="Past events" />
      <div
        style={{
          width: '100%',
          height: '20rem',
        }}
      >
        {isSmallDevice ? (
          <ButtonSlider images={images} />
        ) : (
          <FlowSlider images={images} />
        )}
      </div>
    </div>
  )
}
