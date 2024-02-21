import styles from './ProgramOrganism.module.scss';
import ProgramElement from "../../molecules/ProgramElement/ProgramElement.tsx";
import PageHeader from "../../atoms/PageHeader/PageHeader.tsx";

const ProgramContent = [
  {
    title: 'Walk In',
    type: 'Progress',
    location: 'Place - Ground F',
    time: '12:00 - 13:00'
  },
  {
    title: 'Dealing with funny bugs in my code',
    type: 'Workshop',
    location: 'Place - Ground F',
    time: '13:00 - 14:00'

},
  {
    title: 'Coming up with funny jokes in code reviews',
    type: 'Workshop',
    location: 'Place - Ground F',
    time: '14:00 - 15:00'
  },
  {
    title: 'The funniest speech',
    type: 'Keynote',
    location: 'Place - Ground F',
    time: '15:00 - 17:00'
  },
  {
    title: 'Closing and borrel',
    type: 'Progress',
    location: 'Place - Ground F',
    time: '17:00 - 18:30'
  },
];

export default function ProgramOrganism() {

  return (
    <section className={styles.program}>
      <PageHeader subject="Program" />
      <div className={styles.elements}>
        {ProgramContent.map((item, i) => (
          <ProgramElement key={i} title={item.title} location={item.location} time={item.time} type={item.type} />
        ))}
      </div>s
    </section>
  );
}
