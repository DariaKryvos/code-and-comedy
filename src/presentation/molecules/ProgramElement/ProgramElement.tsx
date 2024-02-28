import { Badge } from '@radix-ui/themes'
import { useNavigate } from 'react-router-dom'
import { ProgramItem } from '../../../types/program-item.ts'
import { getSpeakerById } from '../../../utils/data.ts'
import DividerAtom from '../../atoms/Divider/DividerAtom.tsx'
import HostImage from '../../atoms/HostImage/HostImage.tsx'
import LabelAtom from '../../atoms/Label/Label'
import ProgramImage from '../../atoms/ProgramImage/ProgramImage.tsx'
import SolidTextButtonAtom from '../../atoms/SolidTextButton/SolidTextButtonAtom.tsx'
import SubLabelAtom from '../../atoms/SubLabel/SubLabel'
import { TimeBadge } from '../../atoms/time-badge/time-badge.tsx'
import styles from './ProgramElement.module.scss'

type ProgramElementProps = ProgramItem

const ProgramElement = (props: ProgramElementProps) => {
  const { title, type, location, time, image, slug, speakerId } = props
  const speaker = (speakerId && getSpeakerById(speakerId)) ?? undefined

  const navigate = useNavigate()

  const handleNavigation = () => {
    if (slug) {
      navigate('/program/' + slug, { state: { program: props } })
    }
  }

  return (
    <div className={styles.programElement}>
      <TimeBadge time={time} />

      <div className={styles.info}>
        <div>
          <Badge size="1" variant="soft" color="orange" radius="medium">
            {type}
          </Badge>
        </div>
        <div className={styles.programContainer}>
          <LabelAtom>{title}</LabelAtom>
        </div>
        <div className={styles.locationContainer}>
          <SubLabelAtom>{location}</SubLabelAtom>
        </div>

        {speaker && (
          <div className={styles.hostWrapper}>
            <DividerAtom />
            <div className={styles.hostInfo}>
              <HostImage imageUrl={speaker.image} altText={speaker.name} />
              <SubLabelAtom size="3">{speaker.name}</SubLabelAtom>
              <div className={styles.infoButtonWrapper}>
                {/* TODO:LR - convert this to a proper link instead of a button with an onClick handler */}
                <SolidTextButtonAtom onClicked={() => handleNavigation()}>
                  Read more
                </SolidTextButtonAtom>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.programImageWrapper}>
        <ProgramImage imageUrl={image.thumbnail} altText={title} />
      </div>
    </div>
  )
}

export default ProgramElement
