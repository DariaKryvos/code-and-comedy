import styles from './ProgramOrganism.module.scss'
import ProgramElement from '../../molecules/ProgramElement/ProgramElement.tsx'
import PageHeader from '../../atoms/PageHeader/PageHeader.tsx'
import { getProgram } from '../../../utils/data.ts'

export default function ProgramOrganism() {
  const programItems = getProgram()

  return (
    <section className={styles.program}>
      <PageHeader subject="Program" />

      <div className={styles.elements}>
        {programItems.map((programItem, index) => (
          <ProgramElement key={index} {...programItem} />
        ))}
      </div>
    </section>
  )
}
